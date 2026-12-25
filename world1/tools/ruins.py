# world1/tools/ruins.py — 大理石遺跡的零件（柱子、石塊、拱門、齒輪、鐘面），全部自己做
from plants import *
import bmesh
from mathutils import noise as MN
def tex(nt, f, vec, scale=1.0, cs=True):
    N = nt.nodes; K = nt.links; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale,) * 3; K.new(vec, mp.inputs[0]); i = N.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(PH + f, check_existing=True); i.projection = 'BOX'; i.projection_blend = .25; K.new(mp.outputs[0], i.inputs[0])
    if not cs: i.image.colorspace_settings.name = 'Non-Color'
    return i.outputs[0]
def marble(name='marble', tint=(1.0, .965, .90), moss=.35, dirt=.75, sc=.42):
    """白色大理石：掃描的石頭紋路＋縫裡的髒污＋青苔"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; K = nt.links; b = bsdf(m); g = N.new('ShaderNodeNewGeometry'); P = g.outputs['Position']
    a = tex(nt, 'marble_rock_02/Diffuse.jpg', P, sc); h = N.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = .38; h.inputs['Value'].default_value = 1.75; K.new(a, h.inputs['Color']); t = N.new('ShaderNodeMix'); t.data_type = 'RGBA'; t.blend_type = 'MULTIPLY'; t.inputs[0].default_value = 1; K.new(h.outputs[0], t.inputs[6]); t.inputs[7].default_value = (*tint, 1)
    w = noise_node(nt, .9, 6, .6, P); ve = N.new('ShaderNodeMath'); ve.operation = 'SUBTRACT'; K.new(w.outputs['Fac'], ve.inputs[0]); ve.inputs[1].default_value = .5; va = N.new('ShaderNodeMath'); va.operation = 'ABSOLUTE'; K.new(ve.outputs[0], va.inputs[0]); vr = N.new('ShaderNodeMapRange'); vr.inputs[1].default_value = 0; vr.inputs[2].default_value = .035; vr.inputs[3].default_value = .72; vr.inputs[4].default_value = 1; K.new(va.outputs[0], vr.inputs[0]); t2 = N.new('ShaderNodeMix'); t2.data_type = 'RGBA'; t2.blend_type = 'MULTIPLY'; t2.inputs[0].default_value = .8; K.new(t.outputs[2], t2.inputs[6]); K.new(vr.outputs[0], t2.inputs[7])
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 6; ao.inputs['Distance'].default_value = .30; ar = N.new('ShaderNodeMapRange'); ar.inputs[1].default_value = .35; ar.inputs[2].default_value = .92; ar.inputs[3].default_value = 1; ar.inputs[4].default_value = 0; K.new(ao.outputs['AO'], ar.inputs[0]); w3 = noise_node(nt, 3.1, 6, .7, P); am = N.new('ShaderNodeMath'); am.operation = 'MULTIPLY'; K.new(ar.outputs[0], am.inputs[0]); aw = N.new('ShaderNodeMapRange'); aw.inputs[1].default_value = .3; aw.inputs[2].default_value = .62; aw.inputs[3].default_value = .25 * dirt; aw.inputs[4].default_value = 1.1 * dirt; K.new(w3.outputs['Fac'], aw.inputs[0]); K.new(aw.outputs[0], am.inputs[1])
    d = N.new('ShaderNodeMix'); d.data_type = 'RGBA'; K.new(am.outputs[0], d.inputs[0]); K.new(t2.outputs[2], d.inputs[6]); d.inputs[7].default_value = (.12, .11, .075, 1); K.new(d.outputs[2], b.inputs['Base Color'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .03; dd = tex(nt, 'marble_rock_02/Displacement.jpg' if os.path.exists(PH + 'marble_rock_02/Displacement.jpg') else 'marble_rock_02/Diffuse.jpg', P, sc, False); K.new(dd, bp.inputs['Height']); K.new(bp.outputs[0], b.inputs['Normal']); b.inputs['Roughness'].default_value = .62; b.inputs['Specular IOR Level'].default_value = .4
    q = mossy(m, moss, name=name + '_t'); bpy.data.materials.remove(m); q.name = name; return q
def gold(name='gold', col=(.98, .66, .24), rough=.30, pat=.55):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; K = nt.links; b = bsdf(m); g = N.new('ShaderNodeNewGeometry'); w = noise_node(nt, 2.6, 7, .65, g.outputs['Position']); ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 4; ao.inputs['Distance'].default_value = .22; q = N.new('ShaderNodeMath'); q.operation = 'MULTIPLY_ADD'; K.new(ao.outputs['AO'], q.inputs[0]); q.inputs[1].default_value = -.55; q.inputs[2].default_value = .55 + pat - .5; s = N.new('ShaderNodeMath'); s.operation = 'ADD'; K.new(w.outputs['Fac'], s.inputs[0]); K.new(q.outputs[0], s.inputs[1]); r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = .56; r.inputs[2].default_value = .80; K.new(s.outputs[0], r.inputs[0])
    c = N.new('ShaderNodeMix'); c.data_type = 'RGBA'; K.new(r.outputs[0], c.inputs[0]); c.inputs[6].default_value = (*col, 1); c.inputs[7].default_value = (.17, .16, .085, 1); K.new(c.outputs[2], b.inputs['Base Color']); t = N.new('ShaderNodeMapRange'); t.inputs[3].default_value = 1; t.inputs[4].default_value = .25; K.new(r.outputs[0], t.inputs[0]); K.new(t.outputs[0], b.inputs['Metallic']); u = N.new('ShaderNodeMapRange'); u.inputs[3].default_value = rough; u.inputs[4].default_value = .8; K.new(r.outputs[0], u.inputs[0]); K.new(u.outputs[0], b.inputs['Roughness']); return m
def fin(bm, name, mat, smooth=False, ang=35):
    m = bpy.data.meshes.new(name); bm.to_mesh(m); bm.free(); m.materials.append(mat)
    m.polygons.foreach_set('use_smooth', [True] * len(m.polygons)) 
    try: m.set_sharp_from_angle(angle=math.radians(ang))
    except Exception: pass
    return bpy.data.objects.new(name, m)
def rough_up(bm, a=.012, f=2.2, seed=0):
    o = Vector((seed * 7.3, seed * 3.1, seed * 1.7))
    for v in bm.verts: v.co += Vector(MN.noise_vector(v.co * f + o)) * a + Vector(MN.noise_vector(v.co * f * 3.7 + o)) * a * .4
def chip(bm, R, n, size, box):
    """敲掉幾個角"""
    for _ in range(n):
        c = Vector([box[i] * .5 * R.choice((-1, 1)) for i in range(3)]); d = Vector([math.copysign(R.uniform(.4, 1), c[i]) for i in range(3)]).normalized(); p = c - d * R.uniform(.35, 1.0) * size; g = bm.verts[:] + bm.edges[:] + bm.faces[:]; r = bmesh.ops.bisect_plane(bm, geom=g, plane_co=p, plane_no=d, clear_outer=True); e = [x for x in r['geom_cut'] if isinstance(x, bmesh.types.BMEdge)]
        if e: bmesh.ops.contextual_create(bm, geom=e)
def block(w, d, h, mat, seed=0, bev=.03, chips=1, cs=.22, a=.012, cut=None):
    """一塊石頭（中心在原點）"""
    R = rnd(seed + 5); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, verts=bm.verts, vec=(w, d, h)); chip(bm, R, chips, cs, (w, d, h)); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bev, segments=2, affect='EDGES', clamp_overlap=True); L = max(w, d, h); n = max(1, min(4, int(L / .35))); bmesh.ops.triangulate(bm, faces=bm.faces[:])
    for _ in range(n): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > max(.16, L / 9)], cuts=1, use_grid_fill=True); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
    rough_up(bm, a, 1.6, seed); return fin(bm, 'block', mat)
def lathe(prof, seg, mat, name='lathe', flute=None, a=.0, seed=0, brk=None):
    """旋轉出來的形狀；prof ＝ [(半徑, 高)…]；flute ＝ (幾條溝, 深, 從哪, 到哪)；brk ＝ 斷掉的高度（斜斜的斷面）"""
    bm = bmesh.new(); rows = []
    for (r, z) in prof:
        ro = []
        for i in range(seg):
            t = i / seg * 2 * math.pi; q = r
            if flute and flute[2] <= z <= flute[3]: q = r * (1 - flute[1] * abs(math.sin(t * flute[0] / 2)) ** .55 * min(1, (z - flute[2]) / .12, (flute[3] - z) / .12))
            ro.append(bm.verts.new((math.cos(t) * q, math.sin(t) * q, z)))
        rows.append(ro)
    for a0, b0 in zip(rows, rows[1:]):
        for i in range(seg): bm.faces.new((a0[i], a0[(i + 1) % seg], b0[(i + 1) % seg], b0[i]))
    bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1])
    if brk is not None:
        R = rnd(seed)
        for _ in range(3):
            d = Vector((R.uniform(-.7, .7), R.uniform(-.7, .3), 1)).normalized(); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(R.uniform(-.1, .1), R.uniform(-.1, .1), brk + R.uniform(0, .25)), plane_no=d, clear_outer=True); e = [x for x in r['geom_cut'] if isinstance(x, bmesh.types.BMEdge)]
            if e: bmesh.ops.contextual_create(bm, geom=e)
    if a: rough_up(bm, a, 1.8, seed)
    return fin(bm, name, mat, ang=40)
def column(H=5, R=.42, seed=0, brk=None, cap=True, gd=True):
    """一根柱子：底座、溝槽柱身、柱頭、金環 ➜ [物件…]"""
    M = marble(); G = gold(); O = []; b = block(R * 2.9, R * 2.9, .26, M, seed, .03, 1, .16); b.location = (0, 0, .13); O.append(b); O.append(lathe([(R * 1.40, .26), (R * 1.44, .30), (R * 1.44, .38), (R * 1.36, .44), (R * 1.18, .47), (R * 1.16, .52), (R * 1.26, .56), (R * 1.26, .62), (R * 1.12, .67), (R * 1.03, .72)], 48, M, 'cb', a=.004, seed=seed)); top = H - .62; n = 14; pr = [(R * (1.0 - .13 * (i / n) ** 1.5), .70 + (top - .70) * i / n) for i in range(n + 1)]; O.append(lathe(pr, 160, M, 'shaft', (20, .085, .74, top - .04 if brk is None else 99), .004, seed, brk))
    if gd: O.append(lathe([(R * 1.03, .80), (R * 1.09, .82), (R * 1.09, .92), (R * 1.03, .94)], 48, G, 'gr'))
    if brk is None and cap:
        r = R * .87; O.append(lathe([(r, top), (r * 1.10, top + .03), (r * 1.10, top + .09), (r * 1.02, top + .12), (r * 1.06, top + .20), (r * 1.28, top + .34), (r * 1.52, top + .42), (r * 1.52, top + .45)], 48, M, 'cap', a=.004, seed=seed)); O.append(lathe([(r * 1.08, top + .02), (r * 1.15, top + .04), (r * 1.15, top + .085), (r * 1.08, top + .10)], 48, G, 'gr2')); q = block(r * 3.3, r * 3.3, .17, M, seed + 3, .02, 1, .14); q.location = (0, 0, top + .535); O.append(q)
    return O
def group(O, c, loc=(0, 0, 0), rot=(0, 0, 0), s=1.0):
    M = Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Scale(s, 4)
    for o in O: o.matrix_world = M @ (Matrix.Translation(o.location) @ o.rotation_euler.to_matrix().to_4x4()); c.objects.link(o)
    return O
def voussoirs(c, x, z, r0, r1, d, n, a0, a1, y=0, seed=0, skip=(), mat=None):
    """拱：一塊一塊的楔形石頭"""
    M = mat or marble(); O = []; R = rnd(seed)
    for i in range(n):
        if i in skip: continue
        t0 = a0 + (a1 - a0) * i / n; t1 = a0 + (a1 - a0) * (i + 1) / n; g = .010; bm = bmesh.new(); k = 5; V = []; q = R.uniform(-.02, .02); dd = d * R.uniform(.98, 1.03)
        for yy in (-dd / 2 + q, dd / 2 + q):
            for rr in (r0, r1):
                for j in range(k + 1): t = t0 + g + (t1 - t0 - 2 * g) * j / k; V.append(bm.verts.new((x + math.cos(t) * rr, y + yy, z + math.sin(t) * rr)))
        m = k + 1; F = lambda *a: bm.faces.new([V[s] for s in a])
        for j in range(k): F(j, j + 1, m + j + 1, m + j); F(2 * m + j, 3 * m + j, 3 * m + j + 1, 2 * m + j + 1); F(j, 2 * m + j, 2 * m + j + 1, j + 1); F(m + j, m + j + 1, 3 * m + j + 1, 3 * m + j)
        F(0, m, 3 * m, 2 * m); F(k, 2 * m + k, 3 * m + k, m + k); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > .6], offset=.022, segments=2, affect='EDGES', clamp_overlap=True); bmesh.ops.triangulate(bm, faces=bm.faces[:])
        for _ in range(2): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .2], cuts=1); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
        rough_up(bm, .010, 1.7, seed + i); o = fin(bm, 'vs', M); c.objects.link(o); O.append(o)
    return O
def ring(R, prof, mat, seg=128, name='ring', a0=0, a1=2 * math.pi, axis='y'):
    """圓環（鐘框、拱的金邊）：prof ＝ 斷面 [(往外, 往前)…]"""
    bm = bmesh.new(); full = abs(a1 - a0 - 2 * math.pi) < 1e-4; n = seg if full else seg + 1; rows = []
    for i in range(n): t = a0 + (a1 - a0) * i / seg; rows.append([bm.verts.new((math.cos(t) * (R + u), -v, math.sin(t) * (R + u))) for u, v in prof])
    k = len(prof)
    for i in range(seg if full else n - 1):
        for j in range(k): a, b = rows[i], rows[(i + 1) % n]; bm.faces.new((a[j], b[j], b[(j + 1) % k], a[(j + 1) % k]))
    if not full: bm.faces.new(rows[0]); bm.faces.new(rows[-1][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return fin(bm, name, mat, ang=30)
def gear(R=1.6, teeth=28, d=.28, mat=None, spokes=6, hub=.26, th=.17, seed=0, name='gear', rim=.24):
    """齒輪（面朝 -Y）：齒、外圈、彎彎的輻條、軸"""
    mat = mat or gold(); O = []; bm = bmesh.new(); pts = []; r0 = R * (1 - th * .55); 
    for i in range(teeth):
        a = 2 * math.pi / teeth
        for t, r in ((-.27, r0), (-.20, r0 + (R - r0) * .5), (-.13, R), (.13, R), (.20, r0 + (R - r0) * .5), (.27, r0)): pts.append((r, (i + t) * a))
    ri = r0 * (1 - rim); n = len(pts); f = [bm.verts.new((math.cos(t) * r, -d / 2, math.sin(t) * r)) for r, t in pts]; b = [bm.verts.new((math.cos(t) * r, d / 2, math.sin(t) * r)) for r, t in pts]; fi = [bm.verts.new((math.cos(t) * ri, -d / 2, math.sin(t) * ri)) for r, t in pts]; bi = [bm.verts.new((math.cos(t) * ri, d / 2, math.sin(t) * ri)) for r, t in pts]
    for i in range(n): j = (i + 1) % n; bm.faces.new((f[i], f[j], fi[j], fi[i])); bm.faces.new((b[j], b[i], bi[i], bi[j])); bm.faces.new((f[j], f[i], b[i], b[j])); bm.faces.new((fi[i], fi[j], bi[j], bi[i]))
    bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > .8], offset=.016 * R, segments=2, affect='EDGES', clamp_overlap=True); O.append(fin(bm, name, mat, ang=30))
    for rr in (ri + (r0 - ri) * .22, ri + (r0 - ri) * .80): O.append(ring(rr, [(-.018 * R, d / 2), (-.012 * R, d / 2 + .022 * R), (.012 * R, d / 2 + .022 * R), (.018 * R, d / 2)], mat, 96, 'rr'))
    for i in range(spokes):
        a = i / spokes * 2 * math.pi; bm = bmesh.new(); L = []; m = 12
        for j in range(m + 1): s = j / m; r = hub * R * .8 + (ri * 1.02 - hub * R * .8) * s; t = a + .62 * s * s; w = R * (.085 - .045 * math.sin(s * math.pi) ** .8 + .03 * s ** 4); c = Vector((math.cos(t) * r, 0, math.sin(t) * r)); q = Vector((-math.sin(t + .3 * s), 0, math.cos(t + .3 * s))); L.append([bm.verts.new(c - q * w + Vector((0, -d * .32, 0))), bm.verts.new(c + Vector((0, -d * .44, 0))), bm.verts.new(c + q * w + Vector((0, -d * .32, 0))), bm.verts.new(c + q * w + Vector((0, d * .3, 0))), bm.verts.new(c - q * w + Vector((0, d * .3, 0)))])
        for A, B in zip(L, L[1:]):
            for j in range(5): bm.faces.new((A[j], A[(j + 1) % 5], B[(j + 1) % 5], B[j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); O.append(fin(bm, 'sp', mat, ang=50))
    h = lathe([(R * hub, -d * .55), (R * hub * 1.0, d * .30), (R * hub * .92, d * .48), (R * hub * .60, d * .50), (R * hub * .56, d * .74), (R * hub * .34, d * .82), (R * hub * .10, d * .95)], 64, mat, 'hub'); h.rotation_euler = (math.radians(90), 0, 0); O.append(h); return O
