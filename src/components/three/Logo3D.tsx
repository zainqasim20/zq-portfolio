"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { ZQ_COLORS, ZQ_Q, ZQ_VIEWBOX, ZQ_Z } from "@/components/brand/zq-paths";

const SCALE = 0.028; // SVG units → world units (logo ≈ 4.9 wide)
const DEPTH = 0.55;

function useLetter(d: string) {
  return useMemo(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${d}"/></svg>`;
    const data = new SVGLoader().parse(svg);
    const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
    const g = new THREE.ExtrudeGeometry(shapes, {
      depth: DEPTH / SCALE,
      bevelEnabled: true,
      bevelThickness: 2.2,
      bevelSize: 1.6,
      bevelSegments: 6,
      curveSegments: 24,
    });
    // SVG y points down: flip, scale and centre on the whole logo.
    g.scale(SCALE, -SCALE, SCALE);
    g.translate((-ZQ_VIEWBOX.w / 2) * SCALE, (ZQ_VIEWBOX.h / 2) * SCALE, -DEPTH / 2);
    g.computeVertexNormals();
    return g;
  }, [d]);
}

const pointer = { x: 0, y: 0 };

function Logo({ onReady }: { onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const z = useLetter(ZQ_Z);
  const q = useLetter(ZQ_Q);
  const t0 = useRef<number | null>(null);
  const ready = useRef(false);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    if (t0.current === null) t0.current = t;
    // Entrance: spin in from the side over ~1.4s.
    const k = Math.min(1, (t - t0.current) / 1.4);
    const ease = 1 - Math.pow(1 - k, 4);
    const targetY = -0.32 + pointer.x * 0.35 + Math.sin(t * 0.5) * 0.06;
    const targetX = 0.1 + pointer.y * 0.22 + Math.sin(t * 0.7) * 0.03;
    const damp = 1 - Math.pow(0.002, dt);
    g.rotation.y += (targetY - (1 - ease) * 2.2 - g.rotation.y) * damp;
    g.rotation.x += (targetX - g.rotation.x) * damp;
    g.position.y = Math.sin(t * 0.9) * 0.08;
    g.scale.setScalar(0.6 + 0.4 * ease);
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={z}>
        <meshPhysicalMaterial color="#f0f0ea" roughness={0.3} clearcoat={1} clearcoatRoughness={0.06} />
      </mesh>
      <mesh geometry={q}>
        <meshPhysicalMaterial color={ZQ_COLORS.q} roughness={0.25} clearcoat={1} clearcoatRoughness={0.04} emissive={ZQ_COLORS.q} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

/** Live, mouse-reactive 3D ZQ logo. Rendered only while on screen. */
export default function Logo3D({ onReady }: { onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={dpr}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 7.6], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[-2, 3, 8]} intensity={2.6} />
        <directionalLight position={[5, -2, 3]} intensity={0.5} color="#d9ff8a" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.6} position={[-4, 3, 4]} scale={[5, 2, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[5, 1, 2]} scale={[1.5, 6, 1]} color="#e8ffb0" />
          <Lightformer form="ring" intensity={0.5} position={[0, -4, 3]} scale={3} />
          <Lightformer form="rect" intensity={0.15} position={[0, 0, -6]} scale={[12, 6, 1]} />
        </Environment>
        <Logo onReady={onReady} />
      </Canvas>
    </div>
  );
}
