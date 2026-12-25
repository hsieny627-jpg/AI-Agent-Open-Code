# world1/tools/far.py 名字 [px每公尺] [spp]：遠方的浮空島（懸崖、樹、遺跡），去背
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from ruins import *
name = sys.argv[1]; PX = float(sys.argv[2]) if len(sys.argv) > 2 else 20; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 16
S = reset(); S.cycles.transparent_max_bounces = 32; light(amb=1.6); A = coll('A'); G = coll('G'); D = math.radians; M = marble(moss=.2); GD = gold(); R = rnd(3); C0 = (1.02, .98, .95)
def rk(n, x, y, z, s=1.0, rz=0, rx=0, ry=0, mirr=False, amt=.62, sat=.42, val=1.5):
    """掃描的岩石；(x,y,z) ＝ 中心"""
    L = imp(n); lo = np.min([bb(o)[0] for o in L], 0); hi = np.max([bb(o)[1] for o in L], 0); c = Vector(((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2)); sc = (s, s, s) if not hasattr(s, '__len__') else s; X = Matrix.Translation((x, y, z)) @ Euler((D(rx), D(ry), D(rz))).to_matrix().to_4x4() @ Matrix.Diagonal((-sc[0] if mirr else sc[0], sc[1], sc[2], 1)) @ Matrix.Translation(-c)
    for o in L:
        q = put(o, A); q.matrix_world = X
        for i in range(len(q.material_slots)):
            k = o.data.materials[i].name + '_far'
            if k not in bpy.data.materials: mossy(o.data.materials[i], amt, sat=sat, val=val, tint=C0, scale=.7, name=k)
            q.material_slots[i].link = 'OBJECT'; q.material_slots[i].material = bpy.data.materials[k]
        q['rock'] = 1
def top(w, d, seed, h=1.6, z=0):
    """島的上面：長滿草的小山坡"""
    bm = bmesh.new(); nx, ny = 90, 40; V = []; o = Vector((seed * 3.7, 0, 0))
    for j in range(ny + 1):
        for i in range(nx + 1):
            u = i / nx * 2 - 1; v = j / ny * 2 - 1; e = 1 - min(1, (u * u + v * v) ** .5); q = MN.noise(Vector((u * 2.2, v * 1.4, seed))) ; V.append(bm.verts.new((u * w / 2, v * d / 2, z + h * (min(1, e * 2.2) ** .6) * (.55 + .5 * q + .5 * (v * .5 + .5)) - 1.2 * (1 - min(1, e * 6)))))
    for j in range(ny):
        for i in range(nx): bm.faces.new((V[j * (nx + 1) + i], V[j * (nx + 1) + i + 1], V[(j + 1) * (nx + 1) + i + 1], V[(j + 1) * (nx + 1) + i]))
    m = bpy.data.materials.get('turf')
    if not m:
        m = bpy.data.materials.new('turf'); m.use_nodes = True; nt = m.node_tree; b = bsdf(m); g = nt.nodes.new('ShaderNodeNewGeometry'); n = noise_node(nt, .8, 8, .7, g.outputs['Position']); r = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(n.outputs['Fac'], r.inputs[0]); e = r.color_ramp.elements; e[0].position = .3; e[0].color = (.045, .085, .022, 1); e[1].position = .75; e[1].color = (.24, .27, .065, 1); nt.links.new(r.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 1; n2 = noise_node(nt, 6, 8, .8, g.outputs['Position']); u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = 1; u.inputs['Distance'].default_value = .4; nt.links.new(n2.outputs['Fac'], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
    o = fin(bm, 'top', m, ang=180); A.objects.link(o); return o
TR = {}
def tree(x, y, z, h, kind='g', rz=0):
    """遠方的樹：掃描的樹（葉子調成綠或粉紅）"""
    if kind not in TR:
        src, col = {'g': ('jacaranda_tree', None), 'p': ('jacaranda_tree', (1.0, .50, .72)), 'i': ('island_tree_01', None)}[kind]; o = imp(src)[0]; c = coll('T' + kind); bpy.context.view_layer.layer_collection.children['T' + kind].exclude = True; a, b = bb(o); q = bpy.data.objects.new('t', o.data); q.location = (-(a[0] + b[0]) / 2, -(a[1] + b[1]) / 2, -a[2]); c.objects.link(q)
        for i in range(len(q.material_slots)):
            s = o.data.materials[i]; m = s.copy(); lf = 'leaves' in s.name
            if lf and col:
                regrade(m, sat=.0, val=9.0, trans=.5, tcol=(1.1, .8, .9)); n = m.node_tree.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = 'MULTIPLY'; n.inputs[0].default_value = 1; b_ = bsdf(m); sr = b_.inputs['Base Color'].links[0].from_socket; m.node_tree.links.new(sr, n.inputs[6]); n.inputs[7].default_value = (*col, 1); m.node_tree.links.new(n.outputs[2], b_.inputs['Base Color'])
            else: regrade(m, sat=.85 if lf else .7, val=3.0 if lf else 1.6, trans=.45 if lf else 0, tcol=(1.3, 1.25, .5))
            q.material_slots[i].link = 'OBJECT'; q.material_slots[i].material = m
        TR[kind] = (c, b[2] - a[2])
    c, hh = TR[kind]; inst(c, G, (x, y, z), (0, 0, rz), h / hh)
def zat(o, x, y):
    ok, loc, *_ = o.ray_cast(Vector((x, y, 50)), Vector((0, 0, -1))); return loc.z if ok else 0
def tower(x, y, z, H=13, W=4.6, seed=1):
    """鐘塔：方塔＋大鐘面＋破掉的塔頂＋外露的齒輪"""
    q = rnd(seed); zz = z; i = 0
    while zz < z + H:
        h = q.uniform(.55, .85); f = 1.06 if i < 2 else 1.0; n = 4; w = W * f / n
        for s, (dx, dy) in enumerate(((0, -1), (0, 1), (-1, 0), (1, 0))):
            for k in range(n):
                if zz > z + H * .78 and q.random() < (zz - z - H * .78) / (H * .22) * (1.3 if k > 1 or s == 3 else .5): continue
                e = -W * f / 2 + w * (k + .5); o = block(w - .02, .5, h - .02, M, seed * 50 + i * 16 + s * 4 + k, .03, 1 if q.random() < .3 else 0, .3); o.location = (x + (e if dx == 0 else dx * (W * f / 2 - .25)), y + (e if dy == 0 else dy * (W * f / 2 - .25)), zz + h / 2); o.rotation_euler = (0, 0, 0 if dx == 0 else math.pi / 2); A.objects.link(o)
        zz += h; i += 1
    for zr in (z + H * .30, z + H * .74):
        for s in range(4): o = block(W * 1.16, .5, .32, M, seed + s + 900, .05, 1, .3); a = s * math.pi / 2; o.location = (x + math.sin(a) * W * .52, y - math.cos(a) * W * .52, zr); o.rotation_euler = (0, 0, a); A.objects.link(o)
    zc = z + H * .52; rr = W * .43; clock(x, y - W / 2 - .02, zc, rr); inner = block(W * .86, W * .86, H * .8, simple_mat('dark', (.02, .02, .03)), 5, .05, 0); inner.location = (x, y, z + H * .4); A.objects.link(inner)
def clock(x, y, z, r, hands=True):
    group([lathe([(r * .98, 0), (r * .98, .06), (.02, .07)], 96, marble('dial', moss=-.6, dirt=.35), 'dl')], A, (x, y, z), (D(90), 0, 0)); o = ring(r, [(-.10 * r, 0), (-.10 * r, .10 * r), (-.02 * r, .16 * r), (.08 * r, .12 * r), (.12 * r, 0)], GD, 128); o.location = (x, y, z); A.objects.link(o); o = ring(r * .62, [(-.02 * r, 0), (-.02 * r, .08 * r), (.02 * r, .08 * r), (.02 * r, 0)], GD, 96); o.location = (x, y, z); A.objects.link(o)
    for i in range(12): a = i * math.pi / 6; o = block(.05 * r * (1.6 if i % 3 == 0 else 1), .06, .20 * r, GD, 1, .006, 0); o.location = (x + math.sin(a) * r * .77, y - .09, z + math.cos(a) * r * .77); o.rotation_euler = (0, a, 0); A.objects.link(o)
    if hands:
        for a, l, w in ((1.0, .74, .055), (-.95, .5, .075)): o = block(w * r, .05, l * r, GD, 1, .01, 0); o.location = (x + math.sin(a) * l * r * .42, y - .16, z + math.cos(a) * l * r * .42); o.rotation_euler = (0, a, 0); A.objects.link(o)
def archway(x, y, z, r=2.0, H=4.2, d=1.2, w=1.0, seed=0, n=13, skip=()):
    for s in (-1, 1):
        k = 0
        while k * .62 < H: o = block(w, d, .60, M, seed + k * 2 + s, .03, 1 if rnd(seed + k + s).random() < .4 else 0, .25); o.location = (x + s * (r + w / 2 - .12), y, z + k * .62 + .3); A.objects.link(o); k += 1
    voussoirs(A, x, z + H, r - .05, r + .8, d * .95, n, 0, math.pi, y, seed, skip)
def columns(L, seed=0, s=1.0):
    for i, (x, y, z, h, b) in enumerate(L): group(column(h, .40, seed + i * 7, b, gd=False), A, (x, y, z), (0, 0, i), s)
SC = {}
def isl_main():
    global W_, H_, CY
    W_, H_, CY = 46, 42, -4; t = top(38, 16, 1.3, 3.2)
    rk('namaqualand_cliff_02', -7.5, -5.2, -3.4, (1.0, .9, 1.05)); rk('namaqualand_cliff_02', 9.0, -4.8, -3.6, (.92, .9, 1.05), mirr=True); rk('namaqualand_cliff_01', -15.5, -2.5, -2.6, (1.0, .9, 1.05), 24); rk('namaqualand_cliff_01', 16.8, -2.2, -2.8, (.9, .9, 1.0), -20, mirr=True)
    rk('namaqualand_cliff_01', -7.8, -3.6, -8.6, (1.25, 1, 1.15)); rk('namaqualand_cliff_01', 2.6, -3.9, -9.2, (1.3, 1, 1.3), mirr=True); rk('namaqualand_cliff_01', 11.0, -3.0, -8.4, (1.0, .9, 1.0)); rk('boulder_01', -11.6, -2, -12.0, (4.2, 3.4, 5.0), 30, 20); rk('boulder_01', -3.6, -2.6, -15.0, (4.6, 3.4, 6.5), 120, 40); rk('boulder_01', 5.2, -2.2, -16.0, (4.4, 3.4, 7.0), 210, 70); rk('boulder_01', 10.8, -1.6, -12.8, (3.6, 3, 5.0), 80, 100); rk('namaqualand_boulder_03', 1.0, -1.8, -20.0, (1.9, 1.7, 3.0), 40, 150); rk('boulder_01', -15.6, -.6, -7.2, (3.2, 3, 3.8), 200, 10); rk('boulder_01', 17.2, -.6, -7.4, (3.0, 3, 3.6), 10, 60)
    tower(3.2, 1.5, 1.6, 14.5, 5.0, 3); archway(-5.2, -1.6, 1.0, 1.9, 3.6, 1.3, 1.0, 40); archway(-10.0, -1.4, .8, 1.9, 3.6, 1.3, 1.0, 60, skip=(0, 1, 2, 3)); columns([(9.2, -3.2, .9, 5.2, None), (11.6, -3.0, .9, 5.2, None), (14.0, -2.6, .7, 5.2, 2.8), (-15.0, -2.0, .4, 5, 3.1)], 5)
    o = block(4.2, 1.0, .6, M, 77, .04, 2, .4); o.location = (10.4, -3.1, 6.35); A.objects.link(o); group(gear(2.3, 30, .5, GD, 7), A, (7.0, -2.6, 3.0), (D(-6), D(10), D(-12)))
    for (x, y, h, k, rz) in ((-13.2, .5, 7.2, 'p', 0), (-1.6, 3.4, 7.0, 'g', 1), (12.6, 1.8, 7.4, 'p', 2.2), (17.0, -.6, 4.6, 'g', 3), (-17.2, -.4, 4.6, 'g', 4), (-7.4, 3.6, 7.8, 'g', 5), (8.0, 4.0, 8.2, 'g', .6)): tree(x, y, zat(t, x, y) - .15, h, k, rz)
    return [(-3.6, -4.6, .5), (7.2, -5.0, .4), (15.2, -3.4, .2)]
def isl_ring():
    """有大鐘環的島"""
    global W_, H_, CY
    W_, H_, CY = 32, 32, -1; t = top(24, 12, 4.1, 2.4)
    rk('namaqualand_cliff_02', 0, -3.4, -3.2, (1.0, .9, 1.0), mirr=True); rk('namaqualand_cliff_01', -8.6, -1.6, -2.6, (.9, .9, 1.0), 20); rk('namaqualand_cliff_01', -2.4, -2.0, -7.8, (1.2, 1, 1.2)); rk('boulder_01', 5.0, -1.6, -7.8, (3.8, 3, 4.6), 30, 20); rk('boulder_01', -5.6, -1.2, -10.4, (3.4, 3, 5.0), 130, 60); rk('boulder_01', .8, -1.4, -12.6, (3.6, 3, 5.6), 220, 80); rk('boulder_01', 9.2, -.6, -5.4, (2.6, 2.6, 3.4), 60, 100); rk('boulder_01', -10.6, 0, -5.8, (2.4, 2.4, 3.0), 300, 10)
    z = 6.6; r = 5.0; o = ring(r, [(-.5, -.5), (-.5, .42), (-.30, .55), (.36, .55), (.52, .42), (.52, -.5)], M, 160, 'mr', D(-128), D(196)); o.location = (0, .6, z); A.objects.link(o)
    for rr in (r - .36, r + .38): o = ring(rr, [(-.05, .5), (-.05, .66), (.05, .66), (.05, .5)], GD, 160, 'g', D(-126), D(194)); o.location = (0, .6, z); A.objects.link(o)
    for i in range(12):
        a = i * math.pi / 6
        if i == 5: continue
        o = block(.18 if i % 3 else .30, .20, .62, GD, 1, .02, 0); o.location = (math.sin(a) * r, .6 - .62, z + math.cos(a) * r); o.rotation_euler = (0, a, 0); A.objects.link(o)
    columns([(-5.6, -1.6, .7, 4.4, None), (5.8, -1.4, .7, 4.4, 2.6), (-8.0, -1.2, .5, 4.4, 1.6)], 60); rk('rock_moss_set_01', 3.2, -2.6, 1.0, .8)
    for (x, y, h, k, rz) in ((8.0, .2, 5.4, 'p', 1), (-9.0, .8, 4.6, 'g', 2), (3.6, 2.6, 4.6, 'g', 3)): tree(x, y, zat(t, x, y) - .15, h, k, rz)
def isl_small():
    global W_, H_, CY
    W_, H_, CY = 20, 20, -1.5; t = top(14, 8, 7.7, 1.6)
    rk('namaqualand_cliff_02', .2, -2.0, -2.2, (.66, .7, .72)); rk('namaqualand_cliff_01', -1.6, -1.2, -5.0, (.86, .8, .9), mirr=True); rk('boulder_01', 2.6, -1.0, -5.4, (2.6, 2.2, 3.4), 40, 30); rk('boulder_01', -1.0, -.9, -7.8, (2.4, 2.1, 3.8), 150, 70); rk('boulder_01', 5.0, -.4, -3.6, (1.7, 1.7, 2.2), 260, 20)
    archway(-1.4, -.6, .7, 1.5, 2.7, 1.1, .8, 90, 11, (0, 1, 2)); columns([(2.8, -.9, .7, 3.6, 2.2)], 80); tree(4.2, .4, zat(t, 4.2, .4) - .1, 4.6, 'p', 1.4); tree(-4.6, .4, zat(t, -4.6, .4) - .1, 3.8, 'g', .4)
{'main': isl_main, 'ring': isl_ring, 'small': isl_small}[name]()
bpy.context.view_layer.update(); OB = [o for o in A.objects if o.get('rock') or o.name.startswith('top')]
tu = tufts(1, (.25, .5), 4, n=14, R=.16, W=(.03, .05)) + tufts(2, (.4, .8), 3, n=14, R=.2, W=(.04, .06)); P, Q = surf_points(OB, 7000 if name == 'main' else 4000, 1, .55, lambda c, m: c[:, 2] > -9); inst_on(tu, P, Q, G, 1, (.7, 1.5), .3, .03)
bu = [green(o, trans=.35, val=1.6) for o in recenter(imp('shrub_04'))] ; P, Q = surf_points(OB, 160, 2, .7, lambda c, m: (c[:, 2] > -1.0)); inst_on(bu, P, Q, G, 2, (2.5, 5.0), .2, .05)
Rr = rnd(8); ivy([(Rr.uniform(-W_ * .36, W_ * .36), -8, Rr.uniform(-1.2, .2)) for _ in range(34)], G, 5, (2.5, 7), (.22, .42), .5, 9, off=.1, stem=.02)
f = ENV + '/r/fa_' + name; ortho(0, 0, CY, W_, H_, pitch=4, yaw=5, px=PX); render(f + '.exr', SPP); save(f)
