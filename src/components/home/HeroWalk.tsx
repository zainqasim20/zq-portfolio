"use client";

import { useEffect, useRef } from "react";
import { endHeroWalk, heroLooks, heroWalkOver, settleHeroIntro } from "@/lib/hero-intro";

/**
 * Zain walks in, watches the letters fall, then looks at the visitor. That
 * plays once per page load. After it he never stands frozen: every few seconds
 * the second half of the same video plays again (he looks across the word and
 * back) while some letters jump, so a visitor who arrives late also sees it.
 * That half starts and ends on the still photo underneath (children), so every
 * hand-over is invisible. The video has no alpha channel of its own
 * (Safari can't play one): top half is colour, bottom half is the matte, and
 * the two are joined here in WebGL. Anything goes wrong → the photo shows.
 * Made by scripts/hero-video.py.
 */
const LOOK_FROM = 3; // seconds: from here on he stands and looks around
const REST = 3000; // ms between two looks (the lamp flickers once in between)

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
    const video = document.createElement("video");
    let raf = 0;
    let rest = 0;
    let ready = false;
    let visible = true;
    let dead = false;

    /** No walk-in this time: the photo fades in instead. */
    const skip = () => {
      clearTimeout(slow);
      endHeroWalk();
      el.dataset.walk = "skip";
      settleHeroIntro(false);
    };
    // too slow to load: don't keep the visitor waiting
    const slow = setTimeout(() => !heroWalkOver() && !ready && skip(), 2500);

    const paint = nav.connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches ? null : painter(canvas, video);
    if (!paint) {
      skip();
      return;
    }
    if (heroWalkOver() || document.hidden) skip();

    // once per video frame, not once per screen refresh
    const loop = () => {
      if (dead || video.paused || video.ended) return;
      if (video.readyState >= 2) paint();
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(loop);
      else raf = requestAnimationFrame(loop);
    };
    const restThenLook = () => {
      clearTimeout(rest);
      if (visible && !document.hidden && !dead) rest = window.setTimeout(look, REST);
    };
    const look = () => {
      video.onseeked = () => {
        video.onseeked = null;
        if (dead || !visible) return;
        paint(); // the first frame is on the canvas before it is shown
        video.play().then(() => {
          el.dataset.walk = "look";
          heroLooks();
          loop();
        }, () => {});
      };
      video.currentTime = LOOK_FROM;
    };
    const walk = () => {
      video.play().then(() => {
        clearTimeout(slow);
        // wide screens: the picture is narrower than the page, so he starts
        // from the page edge and the extra distance is walked off
        const start = Math.max(0, canvas.getBoundingClientRect().left);
        if (start) canvas.animate([{ transform: `translateX(${-start}px)` }, { transform: "none" }], { duration: 1700, easing: "cubic-bezier(.3,.3,.45,1)" });
        el.dataset.walk = "on";
        settleHeroIntro(true);
        loop();
      }, skip);
    };

    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.oncanplaythrough = () => {
      if (ready) return;
      ready = true;
      if (heroWalkOver()) restThenLook();
      else walk();
    };
    video.onended = () => {
      endHeroWalk();
      cancelAnimationFrame(raf);
      el.dataset.walk = "end";
      restThenLook();
    };
    video.onerror = () => !heroWalkOver() && skip();
    video.src = "/media/hero/zain-walk.mp4";

    // Off screen or in another tab: nothing runs. Back again: he looks up again.
    const wake = () => {
      if (!ready || !heroWalkOver()) return;
      if (visible && !document.hidden) {
        if (video.paused) restThenLook();
      } else {
        clearTimeout(rest);
        if (!video.paused) {
          video.pause();
          el.dataset.walk = "end";
        }
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", wake);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      clearTimeout(slow);
      clearTimeout(rest);
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      video.oncanplaythrough = video.onended = video.onerror = video.onseeked = null;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  return (
    <div ref={root} className="hero-walk relative h-full">
      <div className="hero-still h-full">{children}</div>
      <canvas ref={canvasRef} width={1280} height={720} aria-hidden />
    </div>
  );
}
