// Build clean (overlap-free) outlines for Z and Q, spaced apart.
// node clean.mjs <font> <gap> <out.svg> <out.json>
import opentype from "opentype.js";
import pc from "polygon-clipping";
import fs from "node:fs";
const [, , fontPath, gapArg, outSvg, outJson] = process.argv;
const font = opentype.loadSync(fontPath);
const SIZE = 100, GAP = Number(gapArg ?? 8);

function rings(path) {
  const out = []; let cur = []; let x = 0, y = 0;
  for (const c of path.commands) {
    if (c.type === "M") { if (cur.length) out.push(cur); cur = [[c.x, c.y]]; x = c.x; y = c.y; }
    else if (c.type === "L") { cur.push([c.x, c.y]); x = c.x; y = c.y; }
    else if (c.type === "Q") { for (let t = 1; t <= 16; t++) { const s = t / 16, u = 1 - s; cur.push([u*u*x + 2*u*s*c.x1 + s*s*c.x, u*u*y + 2*u*s*c.y1 + s*s*c.y]); } x = c.x; y = c.y; }
    else if (c.type === "C") { for (let t = 1; t <= 16; t++) { const s = t / 16, u = 1 - s; cur.push([u*u*u*x + 3*u*u*s*c.x1 + 3*u*s*s*c.x2 + s*s*s*c.x, u*u*u*y + 3*u*u*s*c.y1 + 3*u*s*s*c.y2 + s*s*s*c.y]); } x = c.x; y = c.y; }
    else if (c.type === "Z") { if (cur.length) out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out.map((r) => { const a = r.slice(); if (a.length && (a[0][0] !== a.at(-1)[0] || a[0][1] !== a.at(-1)[1])) a.push(a[0]); return a; });
}
// signed area (shoelace)
const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;

function solid(ch, dx) {
  const g = font.charToGlyph(ch);
  const rs = rings(g.getPath(dx, 0, SIZE));
  // Outer contours vs holes by winding: largest-|area| sign = outer.
  const big = rs.reduce((a, b) => (Math.abs(area(b)) > Math.abs(area(a)) ? b : a));
  const sOuter = Math.sign(area(big));
  const outers = rs.filter((r) => Math.sign(area(r)) === sOuter);
  const holes = rs.filter((r) => Math.sign(area(r)) !== sOuter);
  let shape = pc.union(...outers.map((r) => [r]));
  if (holes.length) shape = pc.difference(shape, ...holes.map((h) => [h]));
  return { shape, adv: (g.advanceWidth / font.unitsPerEm) * SIZE };
}
const z = solid("Z", 0);
const zb = z.shape.flat(2); const zMaxX = Math.max(...zb.map((p) => p[0]));
const q0 = solid("Q", 0);
const qMinX = Math.min(...q0.shape.flat(2).map((p) => p[0]));
const q = solid("Q", zMaxX + GAP - qMinX);
const all = [...z.shape, ...q.shape].flat(2);
const x1 = Math.min(...all.map((p) => p[0])), y1 = Math.min(...all.map((p) => p[1]));
const x2 = Math.max(...all.map((p) => p[0])), y2 = Math.max(...all.map((p) => p[1]));
const f = (n) => +n.toFixed(2);
const toD = (mp) => mp.map((poly) => poly.map((r) => "M" + r.slice(0, -1).map((p) => `${f(p[0] - x1)} ${f(p[1] - y1)}`).join("L") + "Z").join("")).join("");
const zd = toD(z.shape), qd = toD(q.shape);
const w = f(x2 - x1), h = f(y2 - y1);
fs.writeFileSync(outSvg, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 10}" height="${h * 10}"><path id="Z" fill="#EDEDE8" d="${zd}"/><path id="Q" fill="#C8FF3D" d="${qd}"/></svg>`);
fs.writeFileSync(outJson, JSON.stringify({ w, h, z: zd, q: qd }));
console.log("viewBox", w, h, "Z rings", z.shape.flat().length, "Q rings", q.shape.flat().length);
