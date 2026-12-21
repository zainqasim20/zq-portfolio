// Synthesises the studio's royalty-free sound kit as 16-bit WAVs:
//   showcase-bed.wav  – a slow, warm pad (detuned sines, gentle pulse), 40 s
//   whoosh.wav        – filtered noise sweep for scene changes
// Deterministic, no downloads, no licensing questions.
import fs from "node:fs";
import path from "node:path";

const SR = 44100;
const out = path.resolve("public/studio-audio");
fs.mkdirSync(out, { recursive: true });

function wav(file, L, R) {
  const n = L.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.max(-1, Math.min(1, L[i])) * 32767, 44 + i * 4);
    buf.writeInt16LE(Math.max(-1, Math.min(1, R[i])) * 32767, 46 + i * 4);
  }
  fs.writeFileSync(path.join(out, file), buf);
}

// Seeded noise
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

// ── Pad: Am9 → Fmaj7 → Cmaj7 → G6, 4 bars of 10 s, soft attack
{
  const secs = 40, n = SR * secs;
  const L = new Float32Array(n), R = new Float32Array(n);
  const chords = [
    [110, 164.81, 196, 246.94, 261.63],
    [87.31, 130.81, 174.61, 220, 261.63],
    [65.41, 130.81, 164.81, 196, 246.94],
    [98, 146.83, 196, 246.94, 329.63],
  ];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const ci = Math.floor(t / 10) % 4;
    const local = t % 10;
    const env = Math.min(1, local / 2.5) * Math.min(1, (10 - local) / 2.5) * 0.85 + 0.15;
    const pulse = 0.82 + 0.18 * Math.sin(2 * Math.PI * t * 0.5);
    let l = 0, r = 0;
    for (const [k, f] of chords[ci].entries()) {
      const a = 0.05 / (1 + k * 0.35);
      l += a * Math.sin(2 * Math.PI * f * 0.998 * t + k);
      r += a * Math.sin(2 * Math.PI * f * 1.002 * t + k * 1.3);
    }
    // Sub on the root
    const sub = 0.06 * Math.sin(2 * Math.PI * (chords[ci][0] / 2) * t);
    const master = Math.min(1, t / 1.5) * Math.min(1, (secs - t) / 2);
    L[i] = (l + sub) * env * pulse * master;
    R[i] = (r + sub) * env * pulse * master;
  }
  wav("showcase-bed.wav", L, R);
}

// ── Whoosh: noise through a moving one-pole low-pass, 0.9 s
{
  const n = Math.round(SR * 0.9);
  const L = new Float32Array(n), R = new Float32Array(n);
  let lpL = 0, lpR = 0;
  for (let i = 0; i < n; i++) {
    const p = i / n;
    const env = Math.sin(Math.PI * Math.pow(p, 0.6)) ** 2;
    const cut = 0.02 + 0.25 * Math.sin(Math.PI * p);
    lpL += cut * (rnd() - lpL);
    lpR += cut * (rnd() - lpR);
    L[i] = lpL * env * 0.9;
    R[i] = lpR * env * 0.9;
  }
  wav("whoosh.wav", L, R);
}
console.log("Wrote", fs.readdirSync(out).join(", "));
