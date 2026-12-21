# blender -b -P render_logo.py -- <font.ttf> <out_dir> <samples>
import bpy, sys, math, os
argv = sys.argv[sys.argv.index("--") + 1:]
FONT, OUT, SAMPLES = argv[0], argv[1], int(argv[2]) if len(argv) > 2 else 96
HDRI = r"C:\Program Files\Blender Foundation\Blender 4.5\4.5\datafiles\studiolights\world\studio.exr"

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "Standard"
sc.view_settings.look = "Medium High Contrast"

font = bpy.data.fonts.load(FONT)

def mat_glossy(name, color, metallic, rough, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.05
    return m

def srgb(h):
    h = h.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)

M_Z = mat_glossy("ceramic", srgb("#DCDCD6"), 0.0, 0.32, coat=1.0)
M_Q = mat_glossy("lime", srgb("#C8FF3D"), 0.0, 0.22, coat=1.0)

def letter(ch, x, mat):
    bpy.ops.object.text_add(location=(x, 0, 0))
    o = bpy.context.object
    o.data.body = ch
    o.data.font = font
    o.data.extrude = 0.055
    o.data.bevel_depth = 0.012
    o.data.bevel_resolution = 4
    o.data.align_x = "LEFT"
    o.data.materials.append(mat)
    return o

z = letter("Z", 0, M_Z)
bpy.context.view_layer.update()
zw = z.dimensions.x
q = letter("Q", zw - 0.02, M_Q)
bpy.context.view_layer.update()

# group under an empty centred on the pair
bpy.ops.object.select_all(action="DESELECT")
for o in (z, q):
    o.select_set(True)
bpy.context.view_layer.objects.active = z
bpy.ops.object.convert(target="MESH")
for o in (z, q):
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_auto_smooth(angle=math.radians(40))
xs = [v.co.x + o.location.x for o in (z, q) for v in o.data.vertices]
ys = [v.co.y + o.location.y for o in (z, q) for v in o.data.vertices]
cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
pivot = bpy.data.objects.new("pivot", None)
sc.collection.objects.link(pivot)
pivot.location = (cx, cy, 0)
for o in (z, q):
    o.parent = pivot
    o.location.x -= cx
    o.location.y -= cy
    o.location.z -= 0
pivot.rotation_euler = (math.radians(90), 0, 0)  # stand up facing -Y
pivot.location = (0, 0, 0)

# world: HDRI for reflections only
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
nt = w.node_tree
env = nt.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(HDRI)
bg = nt.nodes["Background"]; bg.inputs["Strength"].default_value = 0.7
nt.links.new(env.outputs["Color"], bg.inputs["Color"])

def area(name, loc, energy, size, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA"); d.energy = energy; d.size = size; d.color = color
    o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = loc
    c = o.constraints.new("TRACK_TO"); c.target = pivot; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"
area("key", (-4, -3, 3.5), 110, 3)
area("rim", (4, 1, 2.5), 220, 2, (0.9, 1, 0.75))
area("fill", (2, -5, -1.5), 40, 5)

cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 120
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
c = cam.constraints.new("TRACK_TO"); c.target = pivot; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"

W = max(xs) - min(xs)
def shot(name, rot_z, rot_x, dist, res):
    dist = W * dist
    pivot.rotation_euler = (math.radians(90 + rot_x), 0, math.radians(rot_z))
    cam.location = (0, -dist, 0)
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.filepath = os.path.join(OUT, name)
    bpy.ops.render.render(write_still=True)

shot("zq-3d-hero.png", -20, 9, 4.3, (1800, 1100))
shot("zq-3d-icon.png", -10, 5, 3.9, (1200, 760))
