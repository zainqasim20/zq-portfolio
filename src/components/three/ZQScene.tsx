"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { sceneStore } from "./sceneStore";

/* ───────────────────────── Monogram geometry ─────────────────────────
   Same drawing as brand/Monogram.tsx (SVG units 0..100, centred on 51.5,53.5). */
const S = 0.05;
const to3 = (x: number, y: number) => new THREE.Vector2((x - 51.5) * S, -(y - 53.5) * S);
const STROKE = 11 * S;
const RING = { c: to3(60, 50), r: 27 * S };
const DEPTH = 0.34;

function bar(a: THREE.Vector2, b: THREE.Vector2, ext = STROKE / 2) {
  const d = b.clone().sub(a);
  const len = d.length() + ext * 2;
  const mid = a.clone().add(b).multiplyScalar(0.5);
  return { len, x: mid.x, y: mid.y, angle: Math.atan2(d.y, d.x) };
}

const Z_PARTS = [
  bar(to3(12, 26), to3(44, 26)),
  bar(to3(44, 26), to3(14, 74), STROKE * 0.15),
  bar(to3(14, 74), to3(48, 74)),
];
const TAIL = bar(to3(79, 69), to3(91, 81));

function useRingGeometry() {
  return useMemo(() => {
    const ro = RING.r + STROKE / 2;
    const ri = RING.r - STROKE / 2;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, ro, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, ri, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
      curveSegments: 72,
    });
    g.translate(0, 0, -DEPTH / 2);
    return g;
  }, []);
}

/* ───────────────────────── State targets ───────────────────────── */
type T = { p: THREE.Vector3; r: THREE.Euler; s: THREE.Vector3 };
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const e = (x = 0, y = 0, z = 0) => new THREE.Euler(x, y, z);

function rand(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function buildTargets(n: number): T[][] {
  const states: T[][] = [[], [], [], [], [], []];
  const fib = (i: number) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * 2.399963;
    return v(Math.cos(th) * r, y, Math.sin(th) * r);
  };
  const design = new THREE.Euler(-0.42, 0.62, 0.08);
  const dq = new THREE.Quaternion().setFromEuler(design);
  for (let i = 0; i < n; i++) {
    // 0 / 5 — collapsed inside the monogram
    const hidden: T = { p: v((rand(i) - 0.5) * 0.4, (rand(i + 9) - 0.5) * 0.4, 0), r: e(0, 0, rand(i) * 3), s: v(0.001, 0.001, 0.001) };
    states[0].push(hidden);
    states[5].push({ ...hidden, p: hidden.p.clone() });

    // 1 — exploded interface layers (one screen per layer, cards on top)
    const layer = i % 4;
    const j = Math.floor(i / 4);
    const isScreen = j === 0;
    const local = isScreen
      ? v(0, 0, layer * 0.5 - 0.75)
      : v(((j - 1) % 3) * 0.78 - 0.78, 0.48 - Math.floor((j - 1) / 3) * 0.46, layer * 0.5 - 0.75 + 0.03);
    states[1].push({
      p: local.applyQuaternion(dq),
      r: design,
      s: isScreen ? v(2.5, 1.56, 0.6) : v(0.64, 0.34, 1),
    });

    // 2 — structured code: indented lines of different lengths
    const indent = [0, 1, 1, 2, 2, 3, 2, 1, 0, 1, 2, 2, 1, 0][i % 14];
    const len = 0.35 + rand(i * 3) * 1.6;
    states[2].push({
      p: v(-1.35 + indent * 0.28 + len / 2, 1.65 - i * (3.3 / n), 0).applyEuler(e(0, -0.45, 0)),
      r: e(0, -0.45, 0),
      s: v(len, 0.085, 0.9),
    });

    // 3 — AI nodes on a sphere
    const f = fib(i).multiplyScalar(1.75);
    states[3].push({ p: f, r: e(rand(i) * 3, rand(i + 2) * 3, 0), s: v(0.15, 0.24, 6) });

    // 4 — film frames on a slow carousel (angle filled in per frame)
    states[4].push({ p: v(0, 0, 0), r: e(0, 0, 0), s: v(0.92, 0.56, 1) });
  }
  return states;
}

/* Pairs of nearest nodes for the AI state lines. */
function buildEdges(nodes: T[]) {
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const d = nodes
      .map((b, j) => ({ j, d: a.p.distanceTo(b.p) }))
      .filter((x) => x.j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3);
    d.forEach(({ j }) => {
      if (!edges.some(([p, q]) => (p === j && q === i) || (p === i && q === j))) edges.push([i, j]);
    });
  });
  return edges;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/* ───────────────────────── Sculpture ───────────────────────── */
function Sculpture({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const zGroup = useRef<THREE.Group>(null!);
  const tail = useRef<THREE.Mesh>(null!);
  const mono = useRef<THREE.Group>(null!);
  const plates = useRef<THREE.InstancedMesh>(null!);
  const lines = useRef<THREE.LineSegments>(null!);
  const key = useRef<THREE.DirectionalLight>(null!);
  const ringGeo = useRingGeometry();
  const { viewport, size } = useThree();

  const targets = useMemo(() => buildTargets(count), [count]);
  const edges = useMemo(() => buildEdges(targets[3]), [targets]);
  const current = useMemo(
    () => targets[0].map((t) => ({ p: t.p.clone(), q: new THREE.Quaternion().setFromEuler(t.r), s: t.s.clone() })),
    [targets],
  );
  const linePositions = useMemo(() => new Float32Array(edges.length * 6), [edges]);
  const tmp = useMemo(
    () => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion(), qa: new THREE.Quaternion(), qb: new THREE.Quaternion(), p: v(), s: v(), pa: v(), pb: v() }),
    [],
  );

  // Colour a few plates with the accents.
  useEffect(() => {
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const k = rand(i * 7);
      c.set(k > 0.9 ? "#ff7a59" : k > 0.8 ? "#5b7cff" : k > 0.7 ? "#a46bff" : i % 4 === 0 ? "#2b2b36" : "#1d1d26");
      plates.current.setColorAt(i, c);
    }
    plates.current.instanceColor!.needsUpdate = true;
  }, [count]);

  const t0 = useRef<number | null>(null);
  const smoothP = useRef(0);
  const anchorX = useRef(1.6);

  useFrame((state, dt) => {
    const d = Math.min(dt, 1 / 20);
    const now = state.clock.elapsedTime;
    if (t0.current === null) t0.current = now;
    const intro = Math.min(1, (now - t0.current) / 1.8);
    const introE = 1 - Math.pow(1 - intro, 3);

    // Scroll state with inertia.
    smoothP.current = THREE.MathUtils.damp(smoothP.current, sceneStore.p, 4.2, d);
    const P = THREE.MathUtils.clamp(smoothP.current, 0, 5);
    const i0 = Math.min(4, Math.floor(P));
    const f = smooth(THREE.MathUtils.clamp(P - i0, 0, 1));
    const w = (k: number) => Math.max(0, 1 - Math.abs(P - k)); // weight of state k

    // Anchor: right of the text on desktop, centred on mobile.
    const mobile = size.width < 768;
    const wantX = mobile ? 0 : sceneStore.side * Math.min(viewport.width * 0.25, 3.5);
    anchorX.current = THREE.MathUtils.damp(anchorX.current, wantX, 3, d);
    // Hero: tucked top-right so it never sits on the copy. Later states: right column.
    const hero = Math.max(0, 1 - P);
    const heroFit = mobile ? Math.min(0.78, viewport.width / 5.2) : Math.min(0.9, viewport.height / 7.6);
    const fit = THREE.MathUtils.lerp(Math.min(1.2, viewport.height / 5.6), heroFit, Math.max(hero, w(5)));
    const yOff = mobile ? viewport.height * 0.2 : viewport.height * 0.14 * hero;
    group.current.position.set(anchorX.current + (mobile ? viewport.width * 0.22 : 0), yOff, 0);
    group.current.scale.setScalar(fit);

    // Pointer tilt.
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, sceneStore.px * 0.35, 3, d);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -sceneStore.py * 0.22, 3, d);

    // Light reveal.
    key.current.intensity = 3.2 * introE;

    // Monogram: present at 0 and 5, separates during 0→1, hidden in between.
    const monoW = Math.max(w(0), w(5));
    const sep = THREE.MathUtils.clamp(P, 0, 1) * (1 - THREE.MathUtils.clamp(P - 4, 0, 1));
    const ms = THREE.MathUtils.lerp(0.0001, 1, smooth(Math.min(1, monoW * 1.4)));
    mono.current.scale.setScalar(ms * (0.86 + 0.14 * introE));
    mono.current.rotation.y = -0.9 * (1 - introE) + Math.sin(now * 0.35) * 0.12 + sep * 0.6;
    mono.current.rotation.x = Math.sin(now * 0.27) * 0.06;
    mono.current.position.y = Math.sin(now * 0.6) * 0.05;
    ring.current.position.z = -0.06 - sep * 0.9;
    zGroup.current.position.z = 0.12 + sep * 0.35;
    tail.current.position.set(TAIL.x + sep * 0.25, TAIL.y - sep * 0.25, 0.1 + sep * 0.9);

    // Plates.
    const A = targets[i0];
    const B = targets[Math.min(5, i0 + 1)];
    const carousel = (i: number, out: T) => {
      const a = (i / count) * Math.PI * 2 + now * 0.12;
      const r = 2.25;
      out.p.set(Math.sin(a) * r, Math.sin(i * 1.7) * 0.22, Math.cos(a) * r - 0.6);
      out.r.set(0, a, 0);
      return out;
    };
    const scratch: T = { p: v(), r: e(), s: v() };
    for (let i = 0; i < count; i++) {
      let a = A[i];
      let b = B[i];
      if (i0 === 4) a = carousel(i, { p: v(), r: e(), s: A[i].s });
      if (i0 + 1 === 4) b = carousel(i, scratch);
      tmp.pa.copy(a.p).lerp(b.p, f);
      tmp.qa.setFromEuler(a.r);
      tmp.qb.setFromEuler(b.r);
      tmp.q.slerpQuaternions(tmp.qa, tmp.qb, f);
      tmp.s.copy(a.s).lerp(b.s, f);
      // AI: gentle breathing
      if (w(3) > 0) tmp.pa.multiplyScalar(1 + Math.sin(now * 1.3 + i) * 0.02 * w(3));
      const c = current[i];
      const k = 1 - Math.exp(-7 * d);
      c.p.lerp(tmp.pa, k);
      c.q.slerp(tmp.q, k);
      c.s.lerp(tmp.s, k);
      tmp.m.compose(c.p, c.q, c.s);
      plates.current.setMatrixAt(i, tmp.m);
    }
    plates.current.instanceMatrix.needsUpdate = true;

    // AI lines follow the node positions.
    const lw = w(3);
    (lines.current.material as THREE.LineBasicMaterial).opacity = lw * 0.55;
    lines.current.visible = lw > 0.01;
    if (lines.current.visible) {
      edges.forEach(([p, q], k) => {
        const a = current[p].p, b = current[q].p;
        linePositions.set([a.x, a.y, a.z, b.x, b.y, b.z], k * 6);
      });
      lines.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      <directionalLight ref={key} position={[3, 4, 5]} intensity={0} color="#ffffff" />
      <pointLight position={[-4, -1, 2]} intensity={18} color="#5b7cff" distance={12} />
      <pointLight position={[2, -3, -2]} intensity={12} color="#a46bff" distance={10} />
      <pointLight position={[3, 2, 2]} intensity={8} color="#ff7a59" distance={9} />
      <ambientLight intensity={0.15} />
      <group ref={group}>
        <group ref={mono}>
          <mesh ref={ring} geometry={ringGeo} position={[RING.c.x, RING.c.y, -0.06]}>
            <meshStandardMaterial color="#7a72ff" metalness={0.9} roughness={0.2} emissive="#3b2bbd" emissiveIntensity={0.25} />
          </mesh>
          <group ref={zGroup}>
            {Z_PARTS.map((b, i) => (
              <RoundedBox key={i} args={[b.len, STROKE, DEPTH * 0.9]} radius={0.035} smoothness={2} position={[b.x, b.y, 0]} rotation={[0, 0, b.angle]}>
                <meshStandardMaterial color="#f4f1ea" metalness={0.15} roughness={0.28} />
              </RoundedBox>
            ))}
          </group>
          <RoundedBox ref={tail} args={[TAIL.len, STROKE, DEPTH * 1.25]} radius={0.035} smoothness={2} position={[TAIL.x, TAIL.y, 0]} rotation={[0, 0, TAIL.angle]}>
            <meshStandardMaterial color="#ff7a59" metalness={0.6} roughness={0.25} emissive="#ff5a2e" emissiveIntensity={0.3} />
          </RoundedBox>
        </group>

        <instancedMesh ref={plates} args={[undefined, undefined, count]} frustumCulled={false}>
          <boxGeometry args={[1, 1, 0.025]} />
          <meshStandardMaterial metalness={0.75} roughness={0.32} />
        </instancedMesh>

        <lineSegments ref={lines} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#8299ff" transparent opacity={0} depthWrite={false} />
        </lineSegments>
      </group>
    </>
  );
}

/* Render only while visible and the tab is active. */
function Driver({ wrap }: { wrap: React.RefObject<HTMLDivElement | null> }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let raf = 0;
    let shown = 1;
    const loop = () => {
      shown += (sceneStore.visible - shown) * 0.16;
      if (shown < 0.02 && sceneStore.visible === 0) shown = 0;
      if (wrap.current) wrap.current.style.opacity = shown.toFixed(3);
      // Nothing to draw when hidden or the tab is in the background.
      if (shown > 0 && !document.hidden) invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [invalidate, wrap]);
  return null;
}

export default function ZQScene({ wrap, onReady }: { wrap: React.RefObject<HTMLDivElement | null>; onReady: () => void }) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const count = mobile ? 20 : 36;
  const maxDpr = mobile ? 1.5 : 1.75;
  const [dpr, setDpr] = useState(Math.min(maxDpr, typeof window !== "undefined" ? window.devicePixelRatio : 1));
  return (
    <Canvas
      frameloop="demand"
      dpr={dpr}
      gl={{ antialias: dpr < 1.5, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 7.2], fov: 34 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        onReady();
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      {/* Weak GPU: step resolution down instead of dropping frames. */}
      <PerformanceMonitor onChange={({ factor }) => setDpr(Math.max(0.75, Math.round((0.75 + (maxDpr - 0.75) * factor) * 4) / 4))} flipflops={3} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#9fb4ff" />
        <Lightformer form="rect" intensity={1.6} position={[5, -1, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2.5} position={[2, 2, -4]} scale={2.5} color="#a46bff" />
      </Environment>
      <Sculpture count={count} />
      <Driver wrap={wrap} />
    </Canvas>
  );
}
