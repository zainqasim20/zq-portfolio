"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Zain's 3D cartoon mascot (Blender: scripts/blender/mascot.py → GLB).
 * - Shows the high-quality render instantly, then swaps in the live 3D model.
 * - Head ("head_pivot") turns toward the mouse; body floats and sways.
 * - Drag to spin him around; he eases back to facing you.
 * - Outfit follows the theme: mascot-dark.glb / mascot-light.glb.
 */
export default function Mascot3D({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1.05;
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y";

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.35; // keep the black blazer black
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(-2, 3, 4);
      const rim = new THREE.DirectionalLight(0xc8ff3d, 2.4);
      rim.position.set(3, 2, -2.5);
      scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.25));

      const camera = new THREE.PerspectiveCamera(21, 1, 0.1, 50); // a little tighter than the Blender camera
      camera.position.set(0, 1.3, 6.2);
      camera.lookAt(0, 1.02, 0);

      const loader = new GLTFLoader();
      const models: Record<string, import("three").Object3D> = {};
      let current: import("three").Object3D | null = null;
      let head: import("three").Object3D | null = null;
      const load = (theme: string) =>
        new Promise<import("three").Object3D>((res, rej) => {
          if (models[theme]) return res(models[theme]);
          loader.load(`/media/profile/mascot-${theme}.glb`, (g) => res((models[theme] = g.scene)), undefined, rej);
        });
      const show = async (theme: string) => {
        const m = await load(theme).catch(() => null);
        if (!m || disposed) return;
        if (current) scene.remove(current);
        current = m;
        // matte cloth: more roughness on fabric so studio reflections don't grey it out
        m.traverse((o) => {
          const mesh = o as import("three").Mesh;
          const mat = mesh.material as import("three").MeshPhysicalMaterial | undefined;
          if (!mat) return;
          if ("sheen" in mat) mat.sheen = 0; // glTF sheen renders as a grey haze in three.js
          if (/blazer|shirt|hair|beard|brow/.test(mat.name)) mat.roughness = Math.max(mat.roughness, 0.75);
        });
        head = m.getObjectByName("head_pivot") ?? null;
        scene.add(m);
        setReady(true);
      };
      const themeNow = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
      await show(themeNow());
      const onTheme = () => show(themeNow());
      addEventListener("zq-theme", onTheme);

      // pointer: look-at + drag-to-spin
      let mx = 0, my = 0, spin = 0, spinV = 0, dragging = false, lastX = 0;
      const onMove = (e: PointerEvent) => {
        mx = (e.clientX / innerWidth) * 2 - 1;
        my = (e.clientY / innerHeight) * 2 - 1;
        if (dragging) {
          spinV = (e.clientX - lastX) * 0.012;
          spin += spinV;
          lastX = e.clientX;
        }
      };
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        renderer.domElement.setPointerCapture(e.pointerId);
      };
      const onUp = () => (dragging = false);
      addEventListener("pointermove", onMove, { passive: true });
      renderer.domElement.addEventListener("pointerdown", onDown);
      addEventListener("pointerup", onUp);

      const resize = () => {
        const r = el.getBoundingClientRect();
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / Math.max(1, r.height);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || !current) return;
        const t = clock.getElapsedTime();
        if (!dragging) {
          spinV *= 0.94;
          spin += spinV;
          spin += (0 - spin) * 0.03; // ease back to facing the visitor
        }
        current.rotation.y = -0.25 + spin + Math.sin(t * 0.6) * 0.06;
        current.position.y = Math.sin(t * 1.3) * 0.04;
        if (head) {
          head.rotation.y += (mx * 0.5 - head.rotation.y) * 0.08;
          head.rotation.x += (my * 0.25 - head.rotation.x) * 0.08;
          head.rotation.z = Math.sin(t * 0.9) * 0.03;
        }
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        removeEventListener("zq-theme", onTheme);
        removeEventListener("pointermove", onMove);
        removeEventListener("pointerup", onUp);
        renderer.dispose();
        pmrem.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className={`relative cursor-grab active:cursor-grabbing ${className}`} role="img" aria-label="3D cartoon of Zain Qasim">
      {/* instant render until the 3D model is ready */}
      <picture className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/profile/mascot-dark.png" alt="" className="theme-dark-only h-full w-full object-contain" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/profile/mascot-light.png" alt="" className="theme-light-only h-full w-full object-contain" />
      </picture>
    </div>
  );
}
