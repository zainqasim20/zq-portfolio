# Zain mascot: a stylised 3D "designer toy" character built procedurally in Blender.
#   blender -b -P scripts/blender/mascot.py -- <out_dir> <outfit dark|light> [samples] [--glb]
# Produces: <out_dir>/mascot-<outfit>.png (render, transparent) and, with --glb,
# <out_dir>/mascot.glb (rigged model for the website: head / arms can rotate).
import bpy, bmesh, sys, math, os
from mathutils import Vector, Euler

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
OUTFIT = argv[1] if len(argv) > 1 else "dark"
SAMPLES = int(argv[2]) if len(argv) > 2 and argv[2].isdigit() else 96
GLB = "--glb" in argv
VIEW = next((a.split("=")[1] for a in argv if a.startswith("--view=")), "front")
BL = os.path.dirname(bpy.app.binary_path)
HDRI = os.path.join(BL, f"{bpy.app.version[0]}.{bpy.app.version[1]}", "datafiles", "studiolights", "world", "studio.exr")

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"

def srgb(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)

def mat(name, color, rough=0.5, sss=0.0, coat=0.0, metal=0.0, sheen=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*srgb(color), 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Sheen Weight"].default_value = sheen
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Radius"].default_value = (1.0, 0.35, 0.2)
        b.inputs["Subsurface Scale"].default_value = 0.04
    return m

DARK = OUTFIT == "dark"
M = {
    "skin": mat("skin", "#C98E6B", 0.45, sss=0.35),
    "hair": mat("hair", "#0b0908", 0.42),
    "beard": mat("beard", "#100c0a", 0.6),
    "eye_w": mat("eye_white", "#F4F1EC", 0.15, coat=1),
    "iris": mat("iris", "#3A2416", 0.2, coat=1),
    "pupil": mat("pupil", "#050505", 0.1, coat=1),
    "brow": mat("brow", "#0b0908", 0.9),
    "lip": mat("lip", "#9C5A48", 0.4, sss=0.2),
    "teeth": mat("teeth", "#F2EEE6", 0.3),
    "blazer": mat("blazer", "#0d0d10" if DARK else "#bdbdb5", 0.55, sheen=0.15),
    "blazer_lapel": mat("blazer_lapel", "#16161a" if DARK else "#a9a9a1", 0.35, sheen=0.2),
    "shirt": mat("shirt", "#232327" if DARK else "#F4F4F0", 0.5),
    "lime": mat("lime", "#C8FF3D", 0.35, coat=0.6),
    "button": mat("button", "#2A2A2E" if DARK else "#8C8C86", 0.3, coat=1),
}

parts = []

def finish(o, m, smooth=True, sub=2):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:
            p.use_smooth = True
    if sub:
        s = o.modifiers.new("sub", "SUBSURF"); s.levels = sub; s.render_levels = sub
    parts.append(o)
    return o

def sphere(name, loc, scale, m, rot=(0, 0, 0), seg=32, sub=1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = scale
    return finish(o, m, sub=sub)

def capsule(name, a, b, r, m, sub=1):
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=d.length, location=(a + b) / 2)
    o = bpy.context.object; o.name = name
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")
    finish(o, m, sub=0)
    for end in (a, b):
        sphere(name + "_cap", end, (r, r, r), m)
    return o

# ── Proportions (toy style): head ~ 1.0 tall, body ~ 1.1 ──────────────
HEAD_C = Vector((0, 0, 1.55))

# Head: slightly tall egg, wider jaw for the beard to sit on
head = sphere("head", HEAD_C, (0.46, 0.44, 0.55), M["skin"], seg=48, sub=2)

# Ears
for s in (-1, 1):
    sphere("ear", HEAD_C + Vector((0.45 * s, 0.02, -0.02)), (0.07, 0.11, 0.14), M["skin"])

# Nose: soft rounded wedge
sphere("nose", HEAD_C + Vector((0, -0.425, -0.05)), (0.065, 0.075, 0.085), M["skin"])

# Eyes (big, friendly) with iris + pupil + catchlight handled by coat
for s in (-1, 1):
    e = HEAD_C + Vector((0.17 * s, -0.355, 0.07))
    sphere("eye", e, (0.1, 0.06, 0.11), M["eye_w"], sub=1)
    sphere("iris", e + Vector((0, -0.05, -0.005)), (0.062, 0.02, 0.068), M["iris"], sub=1)
    sphere("pupil", e + Vector((0, -0.066, -0.005)), (0.032, 0.01, 0.036), M["pupil"], sub=1)
    # thick expressive brows, slightly arched
    bpy.ops.mesh.primitive_cube_add(location=e + Vector((0.01 * s, -0.02, 0.15)), rotation=(0.15, 0, -0.18 * s))
    b = bpy.context.object; b.name = "brow"; b.scale = (0.12, 0.035, 0.032)
    bv = b.modifiers.new("bev", "BEVEL"); bv.width = 0.03; bv.segments = 4
    finish(b, M["brow"], sub=2)

# Beard: soft sculpted blobs along the jaw, cheeks and chin (metaballs → smooth mesh)
bmb = bpy.data.metaballs.new("beard"); bmb.resolution = 0.025; bmb.threshold = 0.6
beard = bpy.data.objects.new("beard", bmb); sc.collection.objects.link(beard)
for (x, y, z), r in [
    ((0.0, -0.28, -0.38), 0.26),   # chin
    ((0.16, -0.26, -0.34), 0.24),
    ((-0.16, -0.26, -0.34), 0.24),
    ((0.3, -0.14, -0.24), 0.24),   # jaw
    ((-0.3, -0.14, -0.24), 0.24),
    ((0.38, -0.02, -0.08), 0.2),   # cheeks
    ((-0.38, -0.02, -0.08), 0.2),
    ((0.4, 0.06, 0.06), 0.15),     # sideburns to the ears
    ((-0.4, 0.06, 0.06), 0.15),
    ((0.0, -0.12, -0.4), 0.26),    # under chin
    ((0.26, -0.28, -0.14), 0.15),  # cheek fronts
    ((-0.26, -0.28, -0.14), 0.15),
    ((0.0, 0.05, -0.3), 0.24),     # neck-line fill
]:
    e = bmb.elements.new(); e.co = (x, y, z); e.radius = r; e.stiffness = 2
beard.location = HEAD_C
bpy.context.view_layer.objects.active = beard; beard.select_set(True)
bpy.ops.object.convert(target="MESH"); beard = bpy.context.object
# keep the mouth clear
bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, location=HEAD_C + Vector((0, -0.45, -0.24)))
mc = bpy.context.object; mc.scale = (0.12, 0.12, 0.06)
bo = beard.modifiers.new("mouth", "BOOLEAN"); bo.object = mc; bo.operation = "DIFFERENCE"
bpy.context.view_layer.objects.active = beard; bpy.ops.object.modifier_apply(modifier="mouth"); bpy.data.objects.remove(mc)
finish(beard, M["beard"], sub=1)
# Moustache
for s in (-1, 1):
    sphere("moustache", HEAD_C + Vector((0.065 * s, -0.43, -0.17)), (0.09, 0.045, 0.035), M["beard"], rot=(0, 0.25 * s, 0.2 * s))

# Smile: lips + teeth band
bpy.ops.mesh.primitive_torus_add(major_radius=0.095, minor_radius=0.022, location=HEAD_C + Vector((0, -0.405, -0.245)), rotation=(math.pi / 2 - 0.15, 0, 0))
lip = bpy.context.object; lip.name = "smile"; lip.scale = (1.15, 0.6, 1)
finish(lip, M["lip"], sub=1)
sphere("teeth", HEAD_C + Vector((0, -0.4, -0.225)), (0.085, 0.03, 0.028), M["teeth"], sub=1)

# Hair: swept-up quiff built from overlapping blobs (metaballs → mesh)
mb = bpy.data.metaballs.new("hair"); mb.resolution = 0.03; mb.threshold = 0.6
hair = bpy.data.objects.new("hair", mb); sc.collection.objects.link(hair)
blobs = [
    ((0, -0.05, 0.42), 0.42),
    ((0.0, -0.22, 0.48), 0.3),   # quiff front
    ((-0.15, -0.18, 0.47), 0.24),
    ((0.16, -0.16, 0.45), 0.24),
    ((0.28, 0.0, 0.3), 0.24),    # sides, short
    ((-0.28, 0.0, 0.3), 0.24),
    ((0, 0.2, 0.36), 0.34),      # back
]
for (x, y, z), r in blobs:
    e = mb.elements.new(); e.co = (x, y, z); e.radius = r; e.stiffness = 2
hair.location = HEAD_C
bpy.context.view_layer.objects.active = hair; hair.select_set(True)
bpy.ops.object.convert(target="MESH")
hair = bpy.context.object
finish(hair, M["hair"], sub=1)

# Neck
capsule("neck", (0, 0, 0.98), (0, 0, 1.15), 0.14, M["skin"])

# Torso: rounded bust (squashed sphere, flat bottom) = blazer
bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, location=(0, 0, 0.6))
torso = bpy.context.object; torso.name = "blazer"; torso.scale = (0.6, 0.38, 0.55)
bpy.ops.mesh.primitive_cube_add(location=(0, 0, -0.2))
cb = bpy.context.object; cb.scale = (2, 2, 0.5)
bo = torso.modifiers.new("cut", "BOOLEAN"); bo.object = cb; bo.operation = "DIFFERENCE"
bpy.context.view_layer.objects.active = torso; bpy.ops.object.modifier_apply(modifier="cut"); bpy.data.objects.remove(cb)
finish(torso, M["blazer"], sub=1)
# Shirt: a V inset on the chest, plus a collar band around the neck
bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=0.17, depth=0.04, location=(0, -0.335, 0.9), rotation=(math.pi / 2, 0, math.pi))
v = bpy.context.object; v.name = "shirt"; v.scale = (1, 2.0, 1)
finish(v, M["shirt"], sub=0)
bpy.ops.mesh.primitive_torus_add(major_radius=0.15, minor_radius=0.035, location=(0, -0.02, 1.0), rotation=(0.15, 0, 0))
cl = bpy.context.object; cl.name = "collar"
finish(cl, M["shirt"], sub=1)
# Pocket square: lime, peeking out of the breast pocket
bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.1, depth=0.03, location=(-0.3, -0.33, 0.86), rotation=(math.pi / 2 - 0.25, 0, 0.25))
p = bpy.context.object; p.name = "pocket_square"; p.scale = (1.5, 1.3, 1.2)
finish(p, M["lime"], sub=1)
# Buttons


# Arms crossed in front of the chest (upper arms down, forearms across)
for s in (-1, 1):
    capsule("upper_arm", (0.5 * s, -0.02, 0.88), (0.48 * s, -0.14, 0.52), 0.13, M["blazer"])
    capsule("forearm", (0.46 * s, -0.24, 0.5), (-0.16 * s, -0.42, 0.58 + 0.04 * s), 0.11, M["blazer"])
    sphere("hand", (-0.22 * s, -0.43, 0.6 + 0.04 * s), (0.085, 0.075, 0.075), M["skin"])
    sphere("cuff", (-0.13 * s, -0.425, 0.585 + 0.04 * s), (0.06, 0.1, 0.1), M["shirt"])

# ── Hierarchy: "mascot" > "body" (torso, arms) and "head" (pivot at the neck).
# The website rotates/animates these groups (three.js finds them by name).
root = bpy.data.objects.new("mascot", None); sc.collection.objects.link(root)
body_g = bpy.data.objects.new("body", None); sc.collection.objects.link(body_g); body_g.parent = root
head_g = bpy.data.objects.new("head_pivot", None); sc.collection.objects.link(head_g); head_g.parent = root
head_g.location = (0, 0, 1.05)
HEAD_PARTS = {"head", "ear", "nose", "eye", "iris", "pupil", "brow", "beard", "moustache", "smile", "teeth", "hair"}
bpy.context.view_layer.update()
for o in parts:
    base = o.name.split(".")[0]
    g = head_g if base in HEAD_PARTS else body_g
    mw = o.matrix_world.copy()
    o.parent = g
    o.matrix_world = mw

# ── Lights, world, camera ──────────────────────────────────────────────
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
env = w.node_tree.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(HDRI)
bgn = w.node_tree.nodes["Background"]; bgn.inputs["Strength"].default_value = 0.6
w.node_tree.links.new(env.outputs["Color"], bgn.inputs["Color"])
target = bpy.data.objects.new("target", None); sc.collection.objects.link(target); target.location = (0, 0, 1.0)

def area(name, loc, energy, size, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA"); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = loc
    c = o.constraints.new("TRACK_TO"); c.target = target; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"
area("key", (-2.2, -3.0, 2.8), 520, 2.5)
area("fill", (2.6, -2.6, 1.2), 160, 3)
area("rim", (2.4, 2.0, 2.4), 420, 1.5, (0.82, 1.0, 0.5))  # lime rim
area("top", (0, 0.5, 4), 120, 2)

cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 70
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
c = cam.constraints.new("TRACK_TO"); c.target = target; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"
yaw = {"front": -18, "side": -60, "back": 180}.get(VIEW, -18)
dist = 6.2
cam.location = (dist * math.sin(math.radians(yaw)), -dist * math.cos(math.radians(yaw)), 1.35)

sc.render.resolution_x, sc.render.resolution_y = 1400, 1400
sc.render.filepath = os.path.join(OUT, f"mascot-{OUTFIT}{'' if VIEW == 'front' else '-' + VIEW}.png")
bpy.ops.render.render(write_still=True)

if GLB:
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f"mascot-{OUTFIT}.glb"), export_format="GLB", export_apply=True, use_selection=False, export_cameras=False, export_lights=False)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f"mascot-{OUTFIT}.blend"))
