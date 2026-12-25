# WORLD ONE 立體金色標題（Blender）：python logo.py 字型 輸出.png 寬 取樣數
import bpy, sys, math, mathutils
FONT, OUT, WPX, SPP = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection
font = None
def mat(name, base, metal, rough, emit=None, coat=0, es=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*base, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .05
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = es
    return m
gold = mat('gold', (1.0, .56, .13), 1, .20); gold2 = mat('gold2', (.95, .46, .10), 1, .30); dark = mat('dark', (.30, .13, .03), 1, .38)
blue = mat('blue', (.012, .07, .42), .15, .16, (.03, .22, .95), 1, .34)
# 藍色的臉：上面亮、下面深
nt = blue.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); rp = nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].color = (.003, .016, .16, 1); rp.color_ramp.elements[1].color = (.03, .30, .95, 1); mp = nt.nodes.new('ShaderNodeMapRange'); mp.inputs['From Min'].default_value = 0; mp.inputs['From Max'].default_value = 1.0; g = nt.nodes.new('ShaderNodeNewGeometry'); nt.links.new(g.outputs['Position'], sp.inputs[0]); nt.links.new(sp.outputs['Z'], mp.inputs[0]); nt.links.new(mp.outputs[0], rp.inputs[0]); b = nt.nodes['Principled BSDF']; nt.links.new(rp.outputs[0], b.inputs['Base Color']); nt.links.new(rp.outputs[0], b.inputs['Emission Color'])
def letter(ch, off, ext, bev, m, y):
    c = bpy.data.curves.new('t' + ch, 'FONT'); c.body = ch; c.font = font; c.size = 1 / .40645; c.extrude = ext; c.bevel_depth = bev; c.bevel_resolution = 4; c.offset = off; c.resolution_u = 16; o = bpy.data.objects.new('t' + ch, c); o.data.materials.append(m); col.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.location.y = y; bpy.context.view_layer.update(); return o
def shape(loops, ext, bev, m, x, z, y):
    c = bpy.data.curves.new('s', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = ext; c.bevel_depth = bev; c.bevel_resolution = 3
    for L in loops:
        s = c.splines.new('POLY'); s.points.add(len(L) - 1); s.use_cyclic_u = True
        for p, q in zip(s.points, L): p.co = (q[0], q[1], 0, 1)
    o = bpy.data.objects.new('s', c); o.data.materials.append(m); col.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (x, y, z); return o
def gear(n, r0, r1):
    P = []; w = 2 * math.pi / n
    for i in range(n):
        for f, r in ((.05, r0), (.17, r1), (.43, r1), (.55, r0)): a = (i + f) * w + math.pi / 2 - .24 * w; P.append((math.cos(a) * r, math.sin(a) * r))
    return P
circ = lambda r, n=72: [(math.cos(i / n * 2 * math.pi) * r, math.sin(i / n * 2 * math.pi) * r) for i in range(n)]
def rect(cx, cy, w, h, a):
    c, s = math.cos(a), math.sin(a); return [(c * x - s * y, s * x + c * y) for x, y in ((cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2))]
CAP = .0
def O(x, kind):
    R = CAP / 2 * 1.16; z = CAP / 2
    shape([gear(18, R * .92, R * 1.04), circ(R * .72)], .20, .035, gold, x + R, z, 0); shape([circ(R * .80), circ(R * .64)], .235, .030, gold2, x + R, z, 0); shape([circ(R * .70)], .04, 0, blue, x + R, z, -.10)
    for i in range(12): a = i * math.pi / 6; shape([rect(0, R * .57, R * (.085 if i % 3 == 0 else .045), R * (.15 if i % 3 == 0 else .10), a)], .020, .006, gold, x + R, z, -.155)
    if kind == 0:
        for L, w, a in ((R * .36, R * .10, math.radians(52)), (R * .50, R * .075, math.radians(-58))): c_, s_ = math.cos(a), math.sin(a); P = [(-w / 2, -R * .08), (w / 2, -R * .08), (w * .55, L * .55), (0, L), (-w * .55, L * .55)]; shape([[(c_ * p - s_ * q, s_ * p + c_ * q) for p, q in P]], .022, .010, gold, x + R, z, -.20)
        shape([circ(R * .09, 32)], .035, .012, gold, x + R, z, -.215)
    else:
        P = [];
        for i in range(10): a = i * math.pi / 5 + math.pi / 2; r = R * (.46 if i % 2 == 0 else .20); P.append((math.cos(a) * r, math.sin(a) * r))
        shape([P], .035, .035, gold, x + R, z, -.17)
    return R * 2
import json, os; GL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'glyph.json'))); x = 0; CAP = 1.0
GAP = .15
for word in (('W', 'O0', 'R', 'L', 'D'), ('O1', 'N', 'E')):
    for ch in word:
        if ch[0] == 'O': x += O(x, int(ch[1])) + GAP; continue
        shape(GL[ch]['g'], .17, .040, gold, x, 0, 0); shape(GL[ch]['b'], .014, .014, blue, x, 0, -.212); x += GL[ch]['w'] + GAP
    x += .46
W = x - .46 - GAP
# 燈：上面冷白、左邊暖、下面深（金屬才有層次）
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; tx = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); rp = nt.nodes.new('ShaderNodeValToRGB'); e = rp.color_ramp.elements; e[0].position = 0; e[0].color = (.10, .05, .03, 1); e[1].position = 1; e[1].color = (.85, .95, 1.1, 1)
for pos, c in ((.40, (.35, .16, .06, 1)), (.49, (.05, .03, .03, 1)), (.53, (1.5, 1.15, .75, 1)), (.72, (.45, .60, .85, 1))): q = e.new(pos); q.color = c
mp = nt.nodes.new('ShaderNodeMapRange'); mp.inputs['From Min'].default_value = -1; nt.links.new(tx.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs['Z'], mp.inputs[0]); nt.links.new(mp.outputs[0], rp.inputs[0]); nt.links.new(rp.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .9
def area(loc, size, pw, c):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = pw; l.size = size; l.color = c; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (mathutils.Vector((W / 2, 0, .35)) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); col.objects.link(o)
area((W * .15, -7, 7), 5, 900, (1, .93, .8)); area((W * .9, -6, 5), 3, 420, (.75, .88, 1)); area((W * .5, -9, -3.6), 5, 120, (1, .7, .4))
cam = bpy.data.cameras.new('c'); cam.type = 'PERSP'; cam.lens = 85; co = bpy.data.objects.new('c', cam); col.objects.link(co); sc.camera = co; asp = 5.4; D = (W * 1.07) / (36 / 85); co.location = (W / 2, -D, CAP / 2 - D * .055); co.rotation_euler = (mathutils.Vector((W / 2, 0, CAP / 2 - .005)) - co.location).to_track_quat('-Z', 'Y').to_euler()
r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; r.film_transparent = True; r.resolution_x = WPX; r.resolution_y = int(WPX / asp); r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'Standard'; r.threads_mode = 'FIXED'; r.threads = 2; r.filepath = OUT; bpy.ops.render.render(write_still=True); print('寬', W, '高', CAP)
