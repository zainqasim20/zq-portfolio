# Render the 3D ZQ logo from clean, overlap-free outlines.
# blender -b -P scripts/blender/render_logo.py -- <zq-clean.svg> <out_dir> <samples> [view]
# view: hero | icon | all (default all)
import bpy, sys, math, os
argv = sys.argv[sys.argv.index("--") + 1:]
SVG, OUT = argv[0], argv[1]
SAMPLES = int(argv[2]) if len(argv) > 2 else 128
VIEW = argv[3] if len(argv) > 3 else "all"
BL = os.path.dirname(bpy.app.binary_path)
HDRI = os.path.join(BL, f"{bpy.app.version[0]}.{bpy.app.version[1]}", "datafiles", "studiolights", "world", "studio.exr")

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "Standard"
sc.view_settings.look = "Medium High Contrast"
sc.view_settings.exposure = -0.35

def srgb(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)

def mat(name, color, rough, coat=1.0, emit=0.0, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*srgb(color), 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.03
    if emit:
        b.inputs["Emission Color"].default_value = (*srgb(color), 1)
        b.inputs["Emission Strength"].default_value = emit
    return m

M_Z = mat("pearl", "#DEDED8", 0.26)
M_Q = mat("lime", "#BDF52A", 0.2, emit=0.12)

before = set(bpy.data.objects)
bpy.ops.import_curve.svg(filepath=SVG)
objs = [o for o in bpy.data.objects if o not in before and o.type == "CURVE"]
# Normalise: logo height = 1.0 unit
bpy.context.view_layer.update()
def bounds(os_):
    xs, ys = [], []
    for o in os_:
        for sp in o.data.splines:
            pts = sp.bezier_points if sp.type == "BEZIER" else sp.points
            for p in pts:
                v = o.matrix_world @ (p.co.xyz if hasattr(p.co, "xyz") else p.co)
                xs.append(v.x); ys.append(v.y)
    return min(xs), max(xs), min(ys), max(ys)
x1, x2, y1, y2 = bounds(objs)
k = 1.0 / (y2 - y1)
cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
pivot = bpy.data.objects.new("pivot", None); sc.collection.objects.link(pivot)
H = 1.0
for o in objs:
    o.data.dimensions = "2D"
    o.data.fill_mode = "BOTH"
    o.data.extrude = 0.13 * H / k      # in curve space (before object scale)
    o.data.bevel_depth = 0.028 * H / k
    o.data.bevel_resolution = 8
    o.data.resolution_u = 4
    o.data.materials.clear()
    # Q is lime (SVG fill), Z pearl
    o.parent = pivot
    o.location = (o.location.x - cx, o.location.y - cy, 0)
pivot.scale = (k, k, k)
# Material by position too (importer names can vary): right object = Q.
bpy.context.view_layer.update()
cent = sorted(objs, key=lambda o: sum((o.matrix_world @ p.co.xyz).x for sp in o.data.splines for p in (sp.bezier_points if sp.type == "BEZIER" else sp.points)) / max(1, sum(len(sp.bezier_points if sp.type == "BEZIER" else sp.points) for sp in o.data.splines)))
for i, o in enumerate(cent):
    o.data.materials.clear(); o.data.materials.append(M_Z if i == 0 else M_Q)
# Mesh + smooth-by-angle: round bevels look smooth, flat faces stay crisp.
for o in objs:
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.shade_auto_smooth(angle=math.radians(32))

W = (x2 - x1) * k
pivot.rotation_euler = (math.radians(90), 0, 0)

# World: studio HDRI, mostly for reflections
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
nt = w.node_tree
env = nt.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(HDRI)
bg = nt.nodes["Background"]; bg.inputs["Strength"].default_value = 0.55
nt.links.new(env.outputs["Color"], bg.inputs["Color"])

def area(name, loc, energy, size, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA"); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = loc
    c = o.constraints.new("TRACK_TO"); c.target = pivot; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"
key = area("key", (-2.6, -2.6, 3.0), 170, 2.2)           # front-top-left softbox: bright faces
rimL = area("rimL", (-3.0, 2.2, 1.0), 220, 1.2)          # behind-left: edge highlight
rimR = area("rimR", (3.2, 1.8, 0.6), 260, 1.2, (0.82, 1, 0.55))  # behind-right lime kiss
top = area("top", (0.5, -0.5, 3.2), 90, 3)               # top bevel glints
fill = area("fill", (2.5, -3.0, -1.2), 35, 3)            # low fill so sides stay darker

cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 100
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
c = cam.constraints.new("TRACK_TO"); c.target = pivot; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"

def shot(name, yaw, pitch, dist, res):
    pivot.rotation_euler = (math.radians(90 + pitch), 0, math.radians(yaw))
    cam.location = (0, -W * dist, 0)
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.filepath = os.path.join(OUT, name)
    bpy.ops.render.render(write_still=True)

if VIEW in ("hero", "all"):
    shot("zq-3d-hero.png", -20, 13, 4.1, (2000, 1250))
if VIEW in ("icon", "all"):
    shot("zq-3d-icon.png", -14, 8, 3.7, (1400, 800))
