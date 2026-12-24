/*
 * The 3D mascot stage (plain three.js, loaded only in the browser).
 *
 * One transparent canvas covers the whole window (pointer-events: none). The
 * character stands on whatever box Mascot.tsx gives it (the hero slot or the
 * corner dock) and WALKS between boxes. Bones are animated procedurally:
 * idle breathing, wave, talk, listen, walk, and reach — the arm turns toward
 * a screen point and its bones STRETCH until the finger touches it.
 *
 * Model: public/media/mascot3d/zain.glb (scripts/blender/mascot3d_build.py).
 * Units: an orthographic camera in CSS pixels, so screen points map 1:1.
 */
import type * as THREE_NS from "three";

export type Act = "idle" | "wave" | "talk" | "listen";
type T = typeof THREE_NS;

const HEIGHT = 1.8; // model height (m) in the GLB

export type Stage = {
  setBox: (el: HTMLElement | null) => void;
  setAct: (a: Act) => void;
  reach: (target: DOMRect, onTap: () => void) => Promise<void>;
  dispose: () => void;
};

export async function createStage(url: string): Promise<Stage> {
  const THREE: T = await import("three");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");

  const canvas = document.createElement("canvas");
  canvas.className = "mascot3d-canvas";
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(0, 1, 0, -1, -5000, 5000);
  scene.add(new THREE.AmbientLight(0xffffff, 1.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(-0.6, 1, 1.2);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc8ff3d, 0.9);
  rim.position.set(1, 0.6, -1);
  scene.add(rim);

  const gltf = await new GLTFLoader().loadAsync(url);
  const model = gltf.scene;
  const group = new THREE.Group();
  group.add(model);
  scene.add(group);
  model.traverse((o) => {
    const m = o as THREE_NS.Mesh;
    if (m.isMesh) {
      m.frustumCulled = false;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      for (const mat of mats as THREE_NS.MeshStandardMaterial[]) {
        mat.metalness = 0;
        mat.roughness = 0.62;
        if (mat.name === "back") mat.color.setScalar(0.45);
      }
    }
  });

  // bones + rest data (model root frame)
  const bones: Record<string, THREE_NS.Bone> = {};
  model.traverse((o) => {
    if ((o as THREE_NS.Bone).isBone) bones[o.name.replace(/[._]/g, "")] = o as THREE_NS.Bone;
  });
  const B = (n: string) => bones[n.replace(/[._]/g, "")];
  model.updateMatrixWorld(true);
  const rest = new Map<THREE_NS.Bone, { q: THREE_NS.Quaternion; wq: THREE_NS.Quaternion; wp: THREE_NS.Vector3 }>();
  for (const b of Object.values(bones)) {
    rest.set(b, { q: b.quaternion.clone(), wq: b.getWorldQuaternion(new THREE.Quaternion()), wp: b.getWorldPosition(new THREE.Vector3()) });
  }
  const tipOf = (side: "R" | "L") => {
    // fingertip ≈ hand head + (hand head - wrist parent) direction * hand length
    const hand = B(`Hand.${side}`), fore = B(`ForeArm.${side}`);
    const wh = rest.get(hand)!.wp, we = rest.get(fore)!.wp;
    return wh.clone().add(wh.clone().sub(we).normalize().multiplyScalar(0.13));
  };

  // ---- pose helpers: deltas expressed in the model's world frame ----
  const deltas = new Map<THREE_NS.Bone, THREE_NS.Quaternion>();
  const tmpQ = new THREE.Quaternion();
  const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
  const rot = (name: string, axis: THREE_NS.Vector3, deg: number) => {
    const b = B(name);
    if (!b || !deg) return;
    const q = tmpQ.setFromAxisAngle(axis, (deg * Math.PI) / 180).clone();
    const cur = deltas.get(b);
    deltas.set(b, cur ? q.multiply(cur) : q);
  };
  const applyPose = () => {
    for (const [b, r] of rest) {
      const d = deltas.get(b);
      if (!d) b.quaternion.copy(r.q);
      else {
        const local = r.wq.clone().invert().multiply(d).multiply(r.wq);
        b.quaternion.copy(r.q).multiply(local);
      }
      b.scale.set(1, 1, 1);
    }
  };

  // ---- placement + walking between boxes ----
  let box: HTMLElement | null = null;
  const pos = { x: -9999, y: 0, h: 0 }; // current screen foot point + height (px)
  let yaw = 0, walkPhase = 0, walking = 0;
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const onMove = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  addEventListener("pointermove", onMove, { passive: true });

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    cam.left = 0;
    cam.right = innerWidth;
    cam.top = 0;
    cam.bottom = -innerHeight;
    cam.updateProjectionMatrix();
  };
  resize();
  addEventListener("resize", resize);

  let act: Act = "wave";
  let actT = 0;
  let reachState: null | { t0: number; side: "R" | "L"; target: THREE_NS.Vector3; tapped: boolean; onTap: () => void; done: () => void } = null;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let last = performance.now();
  let raf = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    actT += dt;
    const t = now / 1000;

    // target placement from the box
    if (box && box.isConnected) {
      const r = box.getBoundingClientRect();
      const tx = r.left + r.width / 2, ty = r.bottom, th = r.height;
      if (pos.x < -9000 || reduced) Object.assign(pos, { x: tx, y: ty, h: th });
      const dx = tx - pos.x, dy = ty - pos.y;
      const dist = Math.hypot(dx, dy);
      // scroll moves the box instantly; only walk when the box really changed spot
      if (dist > 4) {
        const speed = Math.max(500, dist * 2.2) * dt;
        const k = Math.min(1, speed / dist);
        pos.x += dx * k;
        pos.y += dy * k;
        walking = Math.min(1, walking + dt * 5);
        yaw += ((Math.abs(dx) > 8 ? Math.sign(dx) * 0.9 : 0) - yaw) * Math.min(1, dt * 6);
      } else {
        walking = Math.max(0, walking - dt * 4);
      }
      pos.h += (th - pos.h) * Math.min(1, dt * 4);
      canvas.style.opacity = "1";
    } else canvas.style.opacity = "0";

    // face the mouse a little when standing
    const facing = Math.max(-0.35, Math.min(0.35, (mouse.x - pos.x) / innerWidth));
    const targetYaw = reachState ? 0 : walking > 0.3 ? yaw : facing;
    yaw += (targetYaw - yaw) * Math.min(1, dt * 5);

    const s = pos.h / HEIGHT;
    group.scale.setScalar(s);
    group.position.set(pos.x, -pos.y, 0);
    group.rotation.y = yaw;

    // ---------- bones ----------
    deltas.clear();
    const breathe = Math.sin(t * 1.9);
    rot("Spine", X, breathe * 1.2);
    rot("Head", Z, Math.sin(t * 0.7) * 2.5);
    rot("Head", X, Math.sin(t * 0.9) * 1.5 - (mouse.y - pos.y + pos.h * 0.9) / innerHeight * 6);
    // arms relaxed from the A-pose
    let armR = 22, armL = -22;

    if (walking > 0.01) {
      walkPhase += dt * 9;
      const w = walking, sw = Math.sin(walkPhase);
      rot("Thigh.R", X, -sw * 28 * w);
      rot("Thigh.L", X, sw * 28 * w);
      rot("Shin.R", X, Math.max(0, sw) * 38 * w);
      rot("Shin.L", X, Math.max(0, -sw) * 38 * w);
      rot("UpperArm.R", X, sw * 16 * w);
      rot("UpperArm.L", X, -sw * 16 * w);
      rot("Hips", Y, sw * 5 * w);
      group.position.y += Math.abs(Math.cos(walkPhase)) * 0.025 * pos.h * w;
    }

    if (!reachState && walking < 0.5) {
      if (act === "wave") {
        armR = -118;
        rot("ForeArm.R", Z, -25 + Math.sin(actT * 9) * 22);
        rot("Head", Z, 4);
      } else if (act === "talk") {
        armR = 14;
        rot("UpperArm.R", X, -22);
        rot("ForeArm.R", X, -60 + Math.sin(actT * 5) * 14);
        rot("ForeArm.R", Z, 20);
        rot("Head", X, Math.sin(actT * 7) * 4);
        rot("Head", Z, Math.sin(actT * 2.3) * 4);
      } else if (act === "listen") {
        armR = -150;
        rot("ForeArm.R", Z, 125);
        rot("Head", Z, 10);
        rot("Chest", Z, 3);
      }
    }
    rot("UpperArm.R", Z, armR);
    rot("UpperArm.L", Z, armL);

    // reach: aim the arm at the target and stretch it
    let stretch = 1;
    let stretchBone: THREE_NS.Bone | null = null;
    if (reachState) {
      const R = reachState;
      const el = (now - R.t0) / 1000;
      const OUT = 0.75, HOLD = 0.28, BACK = 0.42;
      let p: number;
      if (el < OUT) {
        const u = el / OUT;
        p = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); // ease out back
      } else if (el < OUT + HOLD) {
        p = 1 - Math.sin(((el - OUT) / HOLD) * Math.PI) * 0.03;
        if (!R.tapped) {
          R.tapped = true;
          R.onTap();
        }
      } else if (el < OUT + HOLD + BACK) {
        const u = (el - OUT - HOLD) / BACK;
        p = 1 - u * u * u;
      } else {
        p = 0;
        reachState = null;
        R.done();
      }
      const side = R.side;
      const sh = rest.get(B(`UpperArm.${side}`))!.wp;
      const restDir = rest.get(B(`ForeArm.${side}`))!.wp.clone().sub(sh).normalize();
      // shoulder + target in model space (group: translate + uniform scale, yaw≈0)
      const shScreen = sh.clone().multiplyScalar(s).add(group.position);
      const want = R.target.clone().sub(shScreen);
      want.z = 0;
      const wantLen = want.length() / s;
      const dir = want.normalize();
      const aim = new THREE.Quaternion().setFromUnitVectors(restDir, dir);
      const relax = new THREE.Quaternion().setFromAxisAngle(Z, (((side === "R" ? armR : armL) * Math.PI) / 180));
      const q = relax.clone().slerp(aim, Math.max(0, Math.min(1, p)));
      const b = B(`UpperArm.${side}`);
      deltas.set(b, q);
      const armLen = tipOf(side).distanceTo(sh);
      stretch = 1 + Math.max(0, wantLen / armLen - 1) * Math.max(0, p);
      stretchBone = b;
      rot("Head", Z, (side === "R" ? 1 : -1) * 6 * p);
    }

    applyPose();
    if (stretchBone) stretchBone.scale.set(1, stretch, 1);
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(frame);

  return {
    setBox: (el) => {
      box = el;
    },
    setAct: (a) => {
      act = a;
      actT = 0;
    },
    reach: (target, onTap) =>
      new Promise<void>((done) => {
        const tx = target.left + target.width / 2, ty = target.top + target.height / 2;
        reachState = { t0: performance.now(), side: tx < pos.x + 20 ? "R" : "L", target: new THREE.Vector3(tx, -ty, 0), tapped: false, onTap, done };
      }),
    dispose: () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      renderer.dispose();
      canvas.remove();
    },
  };
}
