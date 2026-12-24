"""
Zain's 3D mascot, built in Blender from his A-pose mascot picture.

  blender -b -P scripts/blender/mascot3d_build.py -- <cut.png> <landmarks.json> <out.glb> [preview_dir]

How it works (no AI service, all local):
1. Shape: the cut-out outline is "inflated" into a rounded body. Every point
   gets a depth from the biggest circle that fits inside the outline around
   it, so arms/legs come out round and the torso/head get real volume.
2. Look: the picture is the texture (front); the back uses the same picture
   darkened (material "back"), it's never shown straight on.
3. Rig: a humanoid skeleton placed on the joint positions in landmarks.json,
   weighted per body part (head / arms / torso / legs) with smooth blends at
   the joints. The website animates the bones (idle, walk, wave, talk) and
   stretches the arm bones to reach links.
"""
import json
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
CUT, LMK, OUT = argv[0], argv[1], argv[2]
PREV = argv[3] if len(argv) > 3 else None
STEP = 4  # grid step in picture pixels

bpy.ops.wm.read_factory_settings(use_empty=True)

# ---------- picture → mask ----------
img = bpy.data.images.load(os.path.abspath(CUT))
W, H = img.size
px = np.empty(W * H * 4, dtype=np.float32)
img.pixels.foreach_get(px)
px = px.reshape(H, W, 4)[::-1]  # top row first
alpha = px[:, :, 3]

# colour bleed outward so the rim never samples the old grey backdrop
rgb = px[:, :, :3].copy()
known = alpha > 0.5
for _ in range(10):
    acc = np.zeros_like(rgb)
    cnt = np.zeros((H, W, 1), dtype=np.float32)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        sh_k = np.roll(known, (dy, dx), axis=(0, 1))
        sh_c = np.roll(rgb, (dy, dx), axis=(0, 1))
        acc += sh_c * sh_k[..., None]
        cnt += sh_k[..., None]
    grow = (~known) & (cnt[..., 0] > 0)
    rgb[grow] = acc[grow] / cnt[grow]
    known = known | grow
tex = bpy.data.images.new("mascot_tex", W, H, alpha=False)
out = np.concatenate([rgb, np.ones((H, W, 1), np.float32)], axis=2)[::-1].ravel()
tex.pixels.foreach_set(out)
tex.file_format = "JPEG"

gh, gw = H // STEP, W // STEP
ys = np.arange(gh) * STEP + STEP // 2
xs = np.arange(gw) * STEP + STEP // 2
M = alpha[np.ix_(ys, xs)] > 0.5

# ---------- inflate ----------
def shift(a, dy, dx, fill):
    o = np.full_like(a, fill)
    sy0, sy1 = max(dy, 0), gh + min(dy, 0)
    sx0, sx1 = max(dx, 0), gw + min(dx, 0)
    o[sy0:sy1, sx0:sx1] = a[sy0 - dy:sy1 - dy, sx0 - dx:sx1 - dx]
    return o

# distance to the outline (grid units), by repeated erosion
d = np.zeros((gh, gw), np.float32)
cur = M.copy()
k = 0
while cur.any():
    k += 1
    d[cur] = k
    e = cur.copy()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        e &= shift(cur, dy, dx, False)
    cur = e
# radius of the biggest inscribed circle covering each point
R = np.zeros_like(d)
for r in range(1, int(d.max()) + 1):
    core = d >= r
    dil = core.copy()
    for _ in range(r):
        n = dil.copy()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n |= shift(dil, dy, dx, False)
        dil = n
    R[dil & M] = r
R = np.maximum(R, d)
z = np.sqrt(np.clip(d * (2 * R - d), 0, None))

# picture → metres: figure height = 1.8 m
rows = np.where(M.any(axis=1))[0]
top, bot = ys[rows[0]], ys[rows[-1]]
S = 1.8 / (bot - top)
CX = 504.0
L = json.load(open(LMK))
neck_y = L["neck"][1]

def world(xp, yp):
    return ((xp - CX) * S, (bot - yp) * S)

# flatten the torso a bit (bodies are oval), keep head/limbs round
ygrid = ys[:, None].repeat(gw, 1)
torso_f = np.clip((R - 14) / 14, 0, 1)  # 0 = thin limb, 1 = wide torso
flat = 1.0 - 0.38 * torso_f
flat = np.where(ygrid < neck_y, 0.95, flat)
depth = z * STEP * S * flat

# ---------- mesh ----------
idx_f = -np.ones((gh, gw), np.int64)
idx_b = -np.ones((gh, gw), np.int64)
verts, uvs_v, pix = [], [], []
for i in range(gh):
    for j in range(gw):
        if not M[i, j]:
            continue
        X, Z = world(xs[j], ys[i])
        edge = d[i, j] <= 1
        dz = 0.0 if edge else depth[i, j]
        idx_f[i, j] = len(verts)
        verts.append((X, -dz, Z)); pix.append((xs[j], ys[i]))
        if edge:
            idx_b[i, j] = idx_f[i, j]
        else:
            idx_b[i, j] = len(verts)
            verts.append((X, dz * 0.9, Z)); pix.append((xs[j], ys[i]))
# body-part class per grid vertex, so arms/legs are cut free from the torso
L = json.load(open(LMK))
TORSO_X = (356, 652)
def part(x, y):
    side = "R" if x < CX else "L"
    if (x < TORSO_X[0] or x > TORSO_X[1]) and L[f"shoulder{side}"][1] - 30 < y < L[f"hand{side}"][1] + 50:
        return "arm" + side
    if y > L["hipR"][1] + 40:
        return "leg" + side
    return "core"
cls = [part(x, y) for (x, y) in pix]
def cut(ids):
    c = {cls[k] for k in ids}
    if len(c) == 1:
        return False
    ys_ = [pix[k][1] for k in ids]
    if any(v.startswith("arm") for v in c) and min(ys_) > L["shoulderR"][1] + 70:
        return True  # arm vs torso below the armpit
    if {"legR", "legL"} <= c:
        return True  # between the legs
    return False

faces, fmat = [], []
for i in range(gh - 1):
    for j in range(gw - 1):
        a, b, c, e = idx_f[i, j], idx_f[i, j + 1], idx_f[i + 1, j + 1], idx_f[i + 1, j]
        if min(a, b, c, e) < 0 or cut((a, b, c, e)):
            continue
        faces.append((a, e, c, b)); fmat.append(0)
        a, b, c, e = idx_b[i, j], idx_b[i, j + 1], idx_b[i + 1, j + 1], idx_b[i + 1, j]
        if len({a, b, c, e}) == 4 and not cut((a, b, c, e)):
            faces.append((a, b, c, e)); fmat.append(1)

me = bpy.data.meshes.new("Mascot")
me.from_pydata(verts, [], faces)
me.update()
uvl = me.uv_layers.new(name="UVMap")
for poly in me.polygons:
    poly.material_index = fmat[poly.index]
    for li in poly.loop_indices:
        vi = me.loops[li].vertex_index
        x, y = pix[vi]
        uvl.data[li].uv = (x / W, 1 - y / H)
obj = bpy.data.objects.new("Mascot", me)
bpy.context.scene.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=1e-5)
bpy.ops.mesh.vertices_smooth(factor=0.6, repeat=6)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")
bpy.ops.object.shade_smooth()

for name, dark in (("front", False), ("back", True)):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    t = mat.node_tree.nodes.new("ShaderNodeTexImage")
    t.image = tex
    mat.node_tree.links.new(t.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.62
    obj.data.materials.append(mat)

# ---------- skeleton ----------
def P(key, y=0.0):
    X, Z = world(*L[key])
    return Vector((X, y, Z))

arm = bpy.data.armatures.new("Rig")
rig = bpy.data.objects.new("Rig", arm)
bpy.context.scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")
eb = arm.edit_bones
def bone(name, a, b, parent=None, connect=False):
    bn = eb.new(name)
    bn.head, bn.tail = a, b
    if parent:
        bn.parent = eb[parent]
        bn.use_connect = connect
    return bn
bone("Hips", P("hips"), P("spine"))
bone("Spine", P("spine"), P("chest"), "Hips", True)
bone("Chest", P("chest"), P("neck"), "Spine", True)
bone("Neck", P("neck"), P("chin") + Vector((0, 0, 0.02)), "Chest", True)
bone("Head", P("chin") + Vector((0, 0, 0.02)), P("headTop"), "Neck", True)
for s in ("R", "L"):
    bone(f"Shoulder.{s}", P("chest") + Vector((0, 0, 0.12)), P(f"shoulder{s}"), "Chest")
    bone(f"UpperArm.{s}", P(f"shoulder{s}"), P(f"elbow{s}"), f"Shoulder.{s}", True)
    bone(f"ForeArm.{s}", P(f"elbow{s}"), P(f"wrist{s}"), f"UpperArm.{s}", True)
    bone(f"Hand.{s}", P(f"wrist{s}"), P(f"hand{s}"), f"ForeArm.{s}", True)
    bone(f"Thigh.{s}", P(f"hip{s}"), P(f"knee{s}"), "Hips")
    bone(f"Shin.{s}", P(f"knee{s}"), P(f"ankle{s}"), f"Thigh.{s}", True)
    bone(f"Foot.{s}", P(f"ankle{s}"), P(f"toe{s}") + Vector((0, -0.08, 0)), f"Shin.{s}", True)
bpy.ops.object.mode_set(mode="OBJECT")

# ---------- weights (per body part, smooth blends at joints) ----------
groups = {b.name: obj.vertex_groups.new(name=b.name) for b in arm.bones}
def lp(v, a, b):
    return max(0.0, min(1.0, (v - a) / (b - a)))
def chain(p, pts, names, blend=36.0):
    """weights along a polyline of joints (picture px)."""
    best, bt, bi = 1e9, 0, 0
    for k in range(len(pts) - 1):
        a, b = np.array(pts[k], float), np.array(pts[k + 1], float)
        ab = b - a
        t = max(0.0, min(1.0, float(np.dot(p - a, ab) / np.dot(ab, ab))))
        dd = np.linalg.norm(p - (a + t * ab))
        if dd < best:
            best, bt, bi = dd, t, k
    seglen = np.linalg.norm(np.array(pts[bi + 1]) - np.array(pts[bi]))
    w = {names[bi]: 1.0}
    along = bt * seglen
    if bi > 0 and along < blend:  # blend with the previous bone near the joint
        f = 0.5 + 0.5 * along / blend
        w = {names[bi]: f, names[bi - 1]: 1 - f}
    elif bi < len(names) - 1 and seglen - along < blend:
        f = 0.5 + 0.5 * (seglen - along) / blend
        w = {names[bi]: f, names[bi + 1]: 1 - f}
    return w

TORSO_X = (356, 652)
for vi, (x, y) in enumerate(pix):
    p = np.array((x, y), float)
    w = {}
    side = "R" if x < CX else "L"
    if y < L["neck"][1] - 18:
        w = {"Head": 1.0}
    elif y < L["neck"][1] + 22:
        f = lp(y, L["neck"][1] - 18, L["neck"][1] + 22)
        w = {"Head": 1 - f, "Neck": f} if abs(x - CX) < 120 else {"Neck": 1 - f, "Chest": f}
    elif (x < TORSO_X[0] or x > TORSO_X[1]) and L[f"shoulder{side}"][1] - 30 < y < L[f"hand{side}"][1] + 50:
        pts = [L[f"shoulder{side}"], L[f"elbow{side}"], L[f"wrist{side}"], L[f"hand{side}"]]
        w = chain(p, pts, [f"UpperArm.{side}", f"ForeArm.{side}", f"Hand.{side}"])
        # shoulder cap near the torso edge
        edge = TORSO_X[0] if side == "R" else TORSO_X[1]
        if abs(x - edge) < 40 and y < L["chest"][1] + 60:
            f = abs(x - edge) / 40
            w = {k: v * (0.5 + 0.5 * f) for k, v in w.items()}
            w[f"Shoulder.{side}"] = w.get(f"Shoulder.{side}", 0) + 0.5 * (1 - f)
    elif y > L["hipR"][1] + 10:
        pts = [L[f"hip{side}"], L[f"knee{side}"], L[f"ankle{side}"], L[f"toe{side}"]]
        w = chain(p, pts, [f"Thigh.{side}", f"Shin.{side}", f"Foot.{side}"], blend=50)
        if y < L["hipR"][1] + 70:
            f = lp(y, L["hipR"][1] + 10, L["hipR"][1] + 70)
            w = {k: v * (0.4 + 0.6 * f) for k, v in w.items()}
            w["Hips"] = w.get("Hips", 0) + 0.6 * (1 - f)
    else:
        sy, cy = L["spine"][1], L["chest"][1]
        if y > sy:
            f = lp(y, sy, L["hips"][1])
            w = {"Spine": 1 - f, "Hips": f}
        else:
            f = lp(y, cy, sy)
            w = {"Chest": 1 - f, "Spine": f}
        # upper torso near the armpits follows the shoulders a little
        dx = min(abs(x - TORSO_X[0]), abs(x - TORSO_X[1]))
        if y < cy + 120 and dx < 60:
            f = (1 - dx / 60) * 0.45 * (1 - lp(y, cy, cy + 120))
            w = {k: v * (1 - f) for k, v in w.items()}
            w[f"Shoulder.{side}"] = f
    tot = sum(w.values())
    for k, v in w.items():
        groups[k].add([vi], v / tot, "REPLACE")

obj.parent = rig
mod = obj.modifiers.new("Armature", "ARMATURE")
mod.object = rig

# ---------- export ----------
for o in bpy.context.scene.objects:
    o.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=os.path.abspath(OUT),
    export_format="GLB",
    export_skins=True,
    export_animations=False,
    export_image_format="JPEG",
    export_jpeg_quality=88,
    export_yup=True,
)
print("WROTE", OUT, "verts", len(me.vertices), "faces", len(me.polygons))

# ---------- previews: rest, wave, walk ----------
if PREV:
    os.makedirs(PREV, exist_ok=True)
    sc = bpy.context.scene
    sc.render.engine = "BLENDER_WORKBENCH"
    sc.display.shading.light = "STUDIO"
    sc.display.shading.color_type = "TEXTURE"
    sc.render.resolution_x, sc.render.resolution_y = 600, 900
    sc.render.film_transparent = False
    world_ = bpy.data.worlds.new("w"); sc.world = world_
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    sc.collection.objects.link(cam); sc.camera = cam
    pb = rig.pose.bones
    def shot(name, yaw):
        r = 4.2
        cam.location = (r * math.sin(math.radians(yaw)), -r * math.cos(math.radians(yaw)), 0.95)
        cam.rotation_euler = (math.radians(90), 0, math.radians(yaw))
        cam.data.lens = 50
        sc.render.filepath = os.path.join(PREV, name + ".png")
        bpy.ops.render.render(write_still=True)
    shot("rest_front", 0)
    shot("rest_30", 30)
    shot("rest_side", 80)
    # wave: right arm up
    for b in pb:
        b.rotation_mode = "XYZ"
    pb["UpperArm.R"].rotation_euler = (0, 0, math.radians(-100))
    pb["ForeArm.R"].rotation_euler = (0, 0, math.radians(-40))
    shot("pose_arm", 0)
    for b in pb:
        b.rotation_euler = (0, 0, 0)
    pb["Thigh.R"].rotation_euler = (math.radians(25), 0, 0)
    pb["Shin.R"].rotation_euler = (math.radians(-30), 0, 0)
    shot("pose_leg", 30)
    for b in pb:
        b.rotation_euler = (0, 0, 0)
    pb["Head"].rotation_euler = (0, 0, math.radians(12))
    pb["Spine"].rotation_euler = (math.radians(8), 0, 0)
    shot("pose_head", 0)
    print("previews in", PREV)
