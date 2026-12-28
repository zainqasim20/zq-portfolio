"use client";

import { useEffect, useRef } from "react";
import { endHeroWalk, heroWalkOver, settleHeroIntro } from "@/lib/hero-intro";

/**
 * Zain walks in, watches the letters fall, then looks at the visitor. Plays
 * once per page load; the last frame is the still photo underneath (children),
 * so the hand-over is invisible. The video has no alpha channel of its own
 * (Safari can't play one): top half is colour, bottom half is the matte, and
 * the two are joined here in WebGL. Anything goes wrong → the photo shows.
 * Made by scripts/hero-video.py.
 */
const VERT = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}";
const FRAG =
  "precision mediump float;varying vec2 v;uniform sampler2D t;void main(){" +
  "float y=clamp(v.y,.001,.999)*.5;float a=texture2D(t,vec2(v.x,y+.5)).r;a=smoothstep(.03,.97,a);" +
  "gl_FragColor=vec4(min(texture2D(t,vec2(v.x,y)).rgb,vec3(a)),a);}";

function painter(canvas: HTMLCanvasElement, video: HTMLVideoElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.bindAttribLocation(prog, 0, "p");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
    gl.texParameteri(gl.TEXTURE_2D, k, val);
  return () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

export default function HeroWalk({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!;
    const canvas = canvasRef.current!;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    let raf = 0;
    let started = false;
    const video = document.createElement("video");

    const still = () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      endHeroWalk();
      el.dataset.walk = "skip";
      settleHeroIntro(false);
      video.removeAttribute("src");
      video.load();
    };
    // too slow to load: don't keep the visitor waiting
    const timer = setTimeout(() => !started && still(), 2500);

    if (heroWalkOver() || document.hidden || nav.connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      still();
      return;
    }
    const paint = painter(canvas, video);
    if (!paint) {
      still();
      return;
    }

    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = "/media/hero/zain-walk.mp4";
    // once per video frame (24 a second), not once per screen refresh
    const loop = () => {
      if (video.readyState >= 2) paint();
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(loop);
      else raf = requestAnimationFrame(loop);
    };
    video.oncanplaythrough = () => {
      if (started || heroWalkOver()) return;
      started = true;
      video.play().then(() => {
        clearTimeout(timer);
        // wide screens: the picture is narrower than the page, so he starts
        // from the page edge and the extra distance is walked off
        const start = Math.max(0, canvas.getBoundingClientRect().left);
        if (start) canvas.animate([{ transform: `translateX(${-start}px)` }, { transform: "none" }], { duration: 1700, easing: "cubic-bezier(.3,.3,.45,1)" });
        el.dataset.walk = "on";
        settleHeroIntro(true);
        loop();
      }, still);
    };
    video.onended = () => {
      endHeroWalk();
      cancelAnimationFrame(raf);
      el.dataset.walk = "end";
    };
    video.onerror = still;

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      video.oncanplaythrough = video.onended = video.onerror = null;
      video.pause();
    };
  }, []);

  return (
    <div ref={root} className="hero-walk relative h-full">
      <div className="hero-still h-full">{children}</div>
      <canvas ref={canvasRef} width={1280} height={720} aria-hidden />
    </div>
  );
}
