# world1/tools/lib.py — 做《World One》場景圖的 Blender 共用小工具（Blender 4.5 當 Python 模組：import bpy）
# 座標：Blender X ＝ 遊戲 x（往前跑）、Blender Z ＝ 遊戲 y（上）、Blender Y ＝ －遊戲 z（鏡頭在 -Y 那一邊）
import bpy, math, os, sys, random, time, logging
logging.disable(logging.INFO)
import numpy as np
from mathutils import Vector, Matrix, Euler
ENV = os.environ.get('W1ENV', '/tmp/claude-0/s/371507992290/scratchpad/env')   # 下載的素材、暫存的圖都放這裡
PH = ENV + '/ph/'
SUN = Vector((-.60, -.46, .66)).normalized()      # 指向太陽（跟遊戲的主光一樣）

def reset(engine='CYCLES'):
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = engine
    C = S.cycles; C.device = 'CPU'; C.samples = 48; C.use_adaptive_sampling = True; C.adaptive_threshold = .02; C.use_denoising = True; C.denoiser = 'OPENIMAGEDENOISE'; C.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; C.denoising_prefilter = 'ACCURATE'
    C.max_bounces = 6; C.diffuse_bounces = 3; C.glossy_bounces = 3; C.transmission_bounces = 4; C.transparent_max_bounces = 24; C.sample_clamp_indirect = 4; C.caustics_reflective = False; C.caustics_refractive = False
    S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('TH', '2')); S.render.use_persistent_data = False
    S.view_settings.view_transform = 'Raw'; S.view_settings.look = 'None'; S.display_settings.display_device = 'sRGB'
    S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_mode = 'RGBA'; S.render.image_settings.color_depth = '16'; S.render.image_settings.exr_codec = 'ZIP'
    S.render.film_transparent = True; S.render.filter_size = 1.2
    return S

def world(hdr=None, st=1.0, rot=0.0, tint=(1, 1, 1), flat=None):
    S = bpy.context.scene; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; b = n['Background']; b.inputs[1].default_value = st
    if flat: b.inputs[0].default_value = (*flat, 1); return
    e = n.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(PH + hdr + '/' + hdr + '.hdr'); m = n.new('ShaderNodeMapping'); c = n.new('ShaderNodeTexCoord'); m.inputs['Rotation'].default_value = (0, 0, rot); l.new(c.outputs['Generated'], m.inputs[0]); l.new(m.outputs[0], e.inputs[0])
    x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; l.new(e.outputs[0], x.inputs[6]); x.inputs[7].default_value = (*tint, 1); l.new(x.outputs[2], b.inputs[0])

def grad_world(top, mid, low, st=1.0, up=(.0, .0, .0), gl=1):
    """自己的天空光：上 ／ 地平線 ／ 下面（雲海反射上來的光）；gl ＝ 金屬反光另外用明暗分明的天空（金子才像金子）"""
    S = bpy.context.scene; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; b = n['Background']; b.inputs[1].default_value = st
    g = n.new('ShaderNodeTexCoord'); s = n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Generated'], s.inputs[0]); m = n.new('ShaderNodeMath'); m.operation = 'MULTIPLY_ADD'; m.inputs[1].default_value = .5; m.inputs[2].default_value = .5; l.new(s.outputs[2], m.inputs[0])
    r = n.new('ShaderNodeValToRGB'); l.new(m.outputs[0], r.inputs[0]); e = r.color_ramp.elements; e[0].position = .30; e[0].color = (*low, 1); e[1].position = 1; e[1].color = (*top, 1); q = e.new(.5); q.color = (*mid, 1); l.new(r.outputs[0], b.inputs[0])
    if gl:
        r2 = n.new('ShaderNodeValToRGB'); l.new(m.outputs[0], r2.inputs[0]); e = r2.color_ramp.elements; e[0].position = .30; e[0].color = (.10, .085, .06, 1); e[1].position = 1; e[1].color = (.16, .26, .55, 1)
        for p, c in ((.47, (.16, .14, .09)), (.515, (2.2, 1.75, 1.15)), (.60, (1.0, .92, .86)), (.74, (.34, .46, .74))): q = e.new(p); q.color = (*c, 1)
        b2 = n.new('ShaderNodeBackground'); b2.inputs[1].default_value = 1.15; l.new(r2.outputs[0], b2.inputs[0]); lp = n.new('ShaderNodeLightPath'); x = n.new('ShaderNodeMixShader'); l.new(lp.outputs['Is Glossy Ray'], x.inputs[0]); l.new(b.outputs[0], x.inputs[1]); l.new(b2.outputs[0], x.inputs[2]); l.new(x.outputs[0], n['World Output'].inputs[0])

def sun(st=4.0, col=(1, .86, .66), ang=.012, d=None):
    L = bpy.data.lights.new('sun', 'SUN'); L.energy = st; L.color = col; L.angle = ang; o = bpy.data.objects.new('sun', L); bpy.context.scene.collection.objects.link(o); o.rotation_euler = (d or SUN).to_track_quat('Z', 'Y').to_euler(); return o

def ortho(x, y, z, w, h, pitch=0.0, px=128, yaw=0.0, dist=60):
    """平行投影的鏡頭：中心 (x,y,z)，看出去 w 公尺寬、h 公尺高；pitch ＝ 往下看幾度"""
    S = bpy.context.scene; c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(w, h); c.clip_end = 400; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); e = Euler((math.radians(90 - pitch), 0, math.radians(yaw)), 'XYZ'); o.rotation_euler = e; f = e.to_matrix() @ Vector((0, 0, -1)); o.location = Vector((x, y, z)) - f * dist; S.camera = o; S.render.resolution_x = int(round(w * px)); S.render.resolution_y = int(round(h * px)); S.render.resolution_percentage = 100; return o

def persp(p, t, fov, W, H, shift=(0, 0)):
    S = bpy.context.scene; c = bpy.data.cameras.new('c'); c.sensor_fit = 'VERTICAL'; c.angle_y = math.radians(fov) if hasattr(c, 'angle_y') else 0; c.clip_end = 2000; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); o.location = p; o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); S.camera = o; S.render.resolution_x = W; S.render.resolution_y = H; S.render.resolution_percentage = 100; c.shift_x, c.shift_y = shift; return o

def render(f, spp=None, depth=False):
    S = bpy.context.scene; t = time.time(); S.render.filepath = f
    if spp: S.cycles.samples = spp
    if depth:
        S.view_layers[0].use_pass_z = True; S.use_nodes = True; nt = S.node_tree; nt.nodes.clear(); r = nt.nodes.new('CompositorNodeRLayers'); c = nt.nodes.new('CompositorNodeComposite'); nt.links.new(r.outputs['Image'], c.inputs[0]); q = nt.nodes.new('CompositorNodeOutputFile'); q.base_path = os.path.dirname(f); q.format.file_format = 'OPEN_EXR'; q.format.color_depth = '32'; q.format.color_mode = 'RGB'; q.file_slots[0].path = os.path.basename(f).replace('.exr', '_z'); nt.links.new(r.outputs['Depth'], q.inputs[0])
    bpy.ops.render.render(write_still=True); print('render', os.path.basename(f), S.render.resolution_x, S.render.resolution_y, S.cycles.samples, 'spp', round(time.time() - t, 1), 's', flush=True)

def exr(f):
    """讀 EXR ➜ numpy（上面是第 0 列）"""
    im = bpy.data.images.load(f, check_existing=False); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1].copy(); bpy.data.images.remove(im); return a

# ---------- 素材 ----------
LIB = {}
def coll(name, parent=None):
    c = bpy.data.collections.new(name); (parent or bpy.context.scene.collection).children.link(c); return c
def imp(n, keep=True):
    """讀一個 Poly Haven 模型 ➜ [物件…]（變形都套用、放在藏起來的收藏裡，當範本用）"""
    if n in LIB: return LIB[n]
    if 'LIB' not in bpy.data.collections: c = coll('LIB'); bpy.context.view_layer.layer_collection.children['LIB'].exclude = True
    b = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=PH + n + '/' + n + '.gltf'); o = [x for x in bpy.data.objects if x not in b]; L = []
    bpy.context.view_layer.update()
    for x in o:
        if x.type != 'MESH': continue
        m = x.matrix_world.copy(); x.parent = None; x.data.transform(m); x.matrix_world = Matrix(); L.append(x)
    for x in o:
        if x.type != 'MESH': bpy.data.objects.remove(x)
    L.sort(key=lambda x: x.name)
    for x in L:
        for c in list(x.users_collection): c.objects.unlink(x)
        bpy.data.collections['LIB'].objects.link(x)
    LIB[n] = L; return L
def bb(o):
    v = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); return v.min(0), v.max(0)
def recenter(L, base=True, each=True):
    """每一個範本：原點搬到底部中間"""
    for o in L:
        a, b = bb(o); o.data.transform(Matrix.Translation((-(a[0] + b[0]) / 2, -(a[1] + b[1]) / 2, -a[2] if base else -(a[2] + b[2]) / 2)))
    return L
def put(o, c, loc=(0, 0, 0), rot=(0, 0, 0), s=1.0, mat=None):
    x = bpy.data.objects.new(o.name, o.data); x.location = loc; x.rotation_euler = rot; x.scale = (s, s, s) if not hasattr(s, '__len__') else s; c.objects.link(x)
    if mat: x.material_slots[0].link = 'OBJECT'; x.material_slots[0].material = mat
    return x
def inst(c, parent, loc=(0, 0, 0), rot=(0, 0, 0), s=1.0):
    e = bpy.data.objects.new('i_' + c.name, None); e.instance_type = 'COLLECTION'; e.instance_collection = c; e.location = loc; e.rotation_euler = rot; e.scale = (s, s, s) if not hasattr(s, '__len__') else s; parent.objects.link(e); return e

# ---------- 材質 ----------
def novc(m):
    """素材有些會再乘一層頂點顏色；拆成新物件以後沒有這一層 ➜ 改成乘 1"""
    nt = m.node_tree
    for l in list(nt.links):
        if l.from_node.type == 'VERTEX_COLOR': t = l.to_socket; nt.links.remove(l); t.default_value = (1, 1, 1, 1) if hasattr(t.default_value, '__len__') else 1.0
    return m
def bsdf(m): return next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
def regrade(m, hue=.5, sat=1.0, val=1.0, trans=0.0, tcol=None, rough=None, vary=0.0, gam=1.0, spec=None):
    """改素材的顏色；trans ＝ 葉子透光"""
    m.use_nodes = True; nt = m.node_tree; b = bsdf(m); i = b.inputs['Base Color']; h = nt.nodes.new('ShaderNodeHueSaturation'); h.inputs['Hue'].default_value = hue; h.inputs['Saturation'].default_value = sat; h.inputs['Value'].default_value = val
    if i.links: src = i.links[0].from_socket; nt.links.new(src, h.inputs['Color'])
    else: h.inputs['Color'].default_value = i.default_value
    o = h.outputs[0]
    if gam != 1.0: g = nt.nodes.new('ShaderNodeGamma'); g.inputs[1].default_value = gam; nt.links.new(o, g.inputs[0]); o = g.outputs[0]
    if vary: r = nt.nodes.new('ShaderNodeObjectInfo'); q = nt.nodes.new('ShaderNodeMapRange'); q.inputs[3].default_value = 1 - vary; q.inputs[4].default_value = 1 + vary; nt.links.new(r.outputs['Random'], q.inputs[0]); nt.links.new(q.outputs[0], h.inputs['Value']); h.inputs['Value'].default_value = val; mm = nt.nodes.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = val; nt.links.new(q.outputs[0], mm.inputs[0]); nt.links.new(mm.outputs[0], h.inputs['Value'])
    nt.links.new(o, i)
    if rough is not None:
        for l in list(b.inputs['Roughness'].links): nt.links.remove(l)
        b.inputs['Roughness'].default_value = rough
    if spec is not None: b.inputs['Specular IOR Level'].default_value = spec
    if trans > 0:
        out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL' and n.is_active_output); t = nt.nodes.new('ShaderNodeBsdfTranslucent'); 
        if tcol: x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; nt.links.new(o, x.inputs[6]); x.inputs[7].default_value = (*tcol, 1); nt.links.new(x.outputs[2], t.inputs[0])
        else: nt.links.new(o, t.inputs[0])
        mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans; ad = mx
        surf = out.inputs['Surface'].links[0].from_socket
        al = b.inputs['Alpha']
        if al.links:
            tr = nt.nodes.new('ShaderNodeBsdfTransparent'); m2 = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(al.links[0].from_socket, m2.inputs[0]); nt.links.new(tr.outputs[0], m2.inputs[1]); nt.links.new(t.outputs[0], m2.inputs[2]); ts = m2.outputs[0]
        else: ts = t.outputs[0]
        nt.links.new(surf, mx.inputs[1]); nt.links.new(ts, mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs['Surface'])
    return m

def rnd(seed): return random.Random(seed)

# ---------- 全部場景共用的光（跟遊戲主光同方向：左前上方的晨光；影子是藍紫色）----------
def light(k=1.0, s=3.8, amb=1.6, d=None, low=(.44, .42, .40)):
    grad_world((.20, .34, .70), (.80, .73, .80), low, amb * k); return sun(s * k, (1, .84, .62), .025, d)
def noise_node(nt, scale, detail=4, rough=.55, vec=None):
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough
    if vec: nt.links.new(vec, n.inputs['Vector'])
    return n
def mossy(m, amt=.5, col=(.040, .072, .016), col2=(.115, .150, .034), scale=1.6, lo=.35, tint=None, sat=1.0, val=1.0, hue=.5, name=None):
    """岩石材質 ➜ 改顏色＋朝上的面長青苔（amt 愈大愈多）"""
    m = m.copy(); m.name = name or m.name + '_moss'; nt = m.node_tree; N = nt.nodes; K = nt.links; b = bsdf(m); src = b.inputs['Base Color'].links[0].from_socket
    h = N.new('ShaderNodeHueSaturation'); h.inputs['Hue'].default_value = hue; h.inputs['Saturation'].default_value = sat; h.inputs['Value'].default_value = val; K.new(src, h.inputs['Color']); c = h.outputs[0]
    if tint: t = N.new('ShaderNodeMix'); t.data_type = 'RGBA'; t.blend_type = 'MULTIPLY'; t.inputs[0].default_value = 1; K.new(c, t.inputs[6]); t.inputs[7].default_value = (*tint, 1); c = t.outputs[2]
    g = N.new('ShaderNodeNewGeometry'); s = N.new('ShaderNodeSeparateXYZ'); K.new(g.outputs['Normal'], s.inputs[0]); w = noise_node(nt, scale, 6, .62, g.outputs['Position']); a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = 1.5; K.new(w.outputs['Fac'], a.inputs[0]); a.inputs[2].default_value = amt - 1.35; q = N.new('ShaderNodeMath'); q.operation = 'ADD'; K.new(a.outputs[0], q.inputs[0]); K.new(s.outputs[2], q.inputs[1])
    r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = lo; r.inputs[2].default_value = lo + .28; K.new(q.outputs[0], r.inputs[0])
    w2 = noise_node(nt, 9, 5, .7, g.outputs['Position']); mc = N.new('ShaderNodeMix'); mc.data_type = 'RGBA'; K.new(w2.outputs['Fac'], mc.inputs[0]); mc.inputs[6].default_value = (*col, 1); mc.inputs[7].default_value = (*col2, 1)
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; K.new(r.outputs[0], x.inputs[0]); K.new(c, x.inputs[6]); K.new(mc.outputs[2], x.inputs[7]); K.new(x.outputs[2], b.inputs['Base Color'])
    if b.inputs['Roughness'].links: rs = b.inputs['Roughness'].links[0].from_socket; y = N.new('ShaderNodeMix'); y.data_type = 'FLOAT'; K.new(r.outputs[0], y.inputs[0]); K.new(rs, y.inputs[2]); y.inputs[3].default_value = 1; K.new(y.outputs[0], b.inputs['Roughness'])
    return m
def surf_points(objs, n, seed, nz=.55, flt=None, dens=None):
    """在物件表面（世界座標）撒點：朝上的面（法線 z ＞ nz）；回傳 (點, 法線)"""
    P = []; Q = []; A = []
    for o in objs:
        me = o.data; me.calc_loop_triangles(); k = len(me.loop_triangles); t = np.empty(k * 3, np.int32); me.loop_triangles.foreach_get('vertices', t); t = t.reshape(-1, 3); v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); M = np.array(o.matrix_world); v = v @ M[:3, :3].T + M[:3, 3]; a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; m = np.cross(b - a, c - a); l = np.linalg.norm(m, axis=1) + 1e-12; m /= l[:, None]; ok = m[:, 2] > nz
        if flt is not None: ok &= flt((a + b + c) / 3, m)
        P.append(np.stack([a, b, c], 1)[ok]); Q.append(m[ok]); A.append(l[ok])
    P = np.concatenate(P); Q = np.concatenate(Q); A = np.concatenate(A)
    if len(P) == 0: return np.zeros((0, 3)), np.zeros((0, 3))
    R = np.random.default_rng(seed); i = R.choice(len(P), n, p=A / A.sum()); u = R.random((n, 2)); f = u.sum(1) > 1; u[f] = 1 - u[f]; p = P[i, 0] + (P[i, 1] - P[i, 0]) * u[:, :1] + (P[i, 2] - P[i, 0]) * u[:, 1:]; return p, Q[i]
def inst_on(protos, pts, nrm, c, seed, s=(.8, 1.2), tilt=.5, sink=0.0, up=1.0):
    """把範本（物件清單）撒在點上，稍微順著表面歪"""
    R = rnd(seed)
    for p, n in zip(pts, nrm):
        o = protos[R.randrange(len(protos))]; d = (Vector(n) * tilt + Vector((0, 0, 1)) * (1 - tilt)).normalized(); q = d.to_track_quat('Z', 'Y') @ Euler((0, 0, R.uniform(0, 6.283))).to_quaternion(); k = R.uniform(*s); x = bpy.data.objects.new(o.name, o.data); x.rotation_mode = 'QUATERNION'; x.rotation_quaternion = q; x.location = Vector(p) - d * sink * k; x.scale = (k, k, k * up); c.objects.link(x)
        for i, sl in enumerate(o.material_slots):
            if sl.link == 'OBJECT': x.material_slots[i].link = 'OBJECT'; x.material_slots[i].material = sl.material
def leaf_mesh(name, kind='ivy', w=1.0):
    """一片葉子（長 1、尖端朝 +Y、面朝 +Z）"""
    P = {'ivy': [(0, 0), (.30, .06), (.44, .34), (.26, .46), (.20, .66), (0, 1), (-.20, .66), (-.26, .46), (-.44, .34), (-.30, .06)], 'oval': [(0, 0), (.20, .18), (.29, .45), (.20, .76), (0, 1), (-.20, .76), (-.29, .45), (-.20, .18)], 'petal': [(0, 0), (.22, .22), (.40, .62), (.26, .95), (0, .86), (-.26, .95), (-.40, .62), (-.22, .22)]}[kind]
    v = [(0, .45, -.05)] + [(x * w, y, .10 * abs(x) * 2 - .10 * y * y) for x, y in P]; f = [(0, 1 + i, 1 + (i + 1) % len(P)) for i in range(len(P))]; m = bpy.data.meshes.new(name); m.from_pydata(v, [], f); m.polygons.foreach_set('use_smooth', [True] * len(f)); return m
def leaf_mat(name, cols, trans=.45, rough=.42, tcol=(1.3, 1.25, .5), vary=.35):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; K = nt.links; b = bsdf(m); a = N.new('ShaderNodeAttribute'); a.attribute_name = 'c'; r = N.new('ShaderNodeValToRGB'); K.new(a.outputs['Fac'], r.inputs[0]); e = r.color_ramp.elements; n = len(cols); e[0].color = (*cols[0], 1); e[1].color = (*cols[-1], 1)
    for i in range(1, n - 1): q = e.new(i / (n - 1)); q.color = (*cols[i], 1)
    K.new(r.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = .4
    T = N.new('ShaderNodeBsdfTranslucent'); y = N.new('ShaderNodeMix'); y.data_type = 'RGBA'; y.blend_type = 'MULTIPLY'; y.inputs[0].default_value = 1; K.new(r.outputs[0], y.inputs[6]); y.inputs[7].default_value = (*tcol, 1); K.new(y.outputs[2], T.inputs[0]); mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans; out = next(n for n in N if n.type == 'OUTPUT_MATERIAL'); K.new(b.outputs[0], mx.inputs[1]); K.new(T.outputs[0], mx.inputs[2]); K.new(mx.outputs[0], out.inputs[0]); return m
def leaves(name, items, mesh, mat, seed=0):
    """很多片葉子合成一個物件；items：[(位置, 尖端方向, 面的方向, 長度)…]"""
    k = len(mesh.vertices); V0 = np.empty(k * 3, np.float32); mesh.vertices.foreach_get('co', V0); V0 = V0.reshape(-1, 3); F0 = [tuple(p.vertices) for p in mesh.polygons]; n = len(items); P = np.array([i[0] for i in items], np.float64); Y = np.array([i[1] for i in items], np.float64); Z = np.array([i[2] for i in items], np.float64); L = np.array([i[3] for i in items], np.float64)
    Y /= np.linalg.norm(Y, axis=1, keepdims=True) + 1e-9; X = np.cross(Y, Z); X /= np.linalg.norm(X, axis=1, keepdims=True) + 1e-9; Z = np.cross(X, Y); V = P[:, None] + (X[:, None] * V0[None, :, 0:1] + Y[:, None] * V0[None, :, 1:2] + Z[:, None] * V0[None, :, 2:3]) * L[:, None, None]; F = (np.array(F0)[None] + (np.arange(n) * k)[:, None, None]).reshape(-1, len(F0[0])); m = bpy.data.meshes.new(name); m.from_pydata(V.reshape(-1, 3).tolist(), [], F.tolist()); m.materials.append(mat); m.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); R = np.random.default_rng(seed); a = m.attributes.new('c', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.repeat(R.random(n), k).astype(np.float32)); return bpy.data.objects.new(name, m)
def tube(name, paths, mat, sides=5):
    """很多條管子（莖、藤、根）：paths ＝ [[(點, 半徑)…]…]"""
    v = []; f = []
    for P in paths:
        b0 = None
        for i, (p, r) in enumerate(P):
            a = Vector(P[max(0, i - 1)][0]); c = Vector(P[min(len(P) - 1, i + 1)][0]); d = (c - a); d = d.normalized() if d.length > 1e-6 else Vector((0, 0, 1)); u = d.orthogonal().normalized(); w = d.cross(u); b = len(v)
            for j in range(sides): t = j / sides * 2 * math.pi; v.append(tuple(Vector(p) + (u * math.cos(t) + w * math.sin(t)) * r))
            if b0 is not None:
                for j in range(sides): f.append((b0 + j, b0 + (j + 1) % sides, b + (j + 1) % sides, b + j))
            b0 = b
    m = bpy.data.meshes.new(name); m.from_pydata(v, [], f); m.materials.append(mat); m.polygons.foreach_set('use_smooth', [True] * len(f)); return bpy.data.objects.new(name, m)
def ivy(starts, c, seed, length=(1.5, 3.5), leaf=(.05, .10), wander=.35, dens=26, cols=((.035, .085, .022), (.075, .15, .030), (.17, .24, .05)), frm=Vector((0, -1, 0)), off=.02, hang=.35, name='ivy', stem=.006):
    """常春藤：從每個起點沿著表面往下爬（從鏡頭那一邊打光線找表面；打不到就垂在空中）"""
    R = rnd(seed); S = bpy.context.scene; dg = bpy.context.evaluated_depsgraph_get(); I = []; T = []; st = .06
    for (x, y, z) in starts:
        L = R.uniform(*length); a = R.uniform(-.5, .5); P = []; py = y; t = 0; vx = 0
        while t < L:
            hit, loc, nor, *_ = S.ray_cast(dg, Vector((x, py, z)) + frm * 1.2, -frm, distance=2.6)
            if hit: ny = loc.y + (off if frm.y > 0 else -off); py = py + (ny - py) * .7 if P else ny; n = nor if nor.dot(frm) > 0 else -nor
            else: n = frm; py += (0) 
            P.append(((x, py, z), stem * (1 - .7 * t / L)))
            for _ in range(int(dens * st + R.random())):
                s = R.uniform(*leaf) * (1 - .45 * t / L); d = Vector((R.uniform(-1, 1), R.uniform(-.25, .05), R.uniform(-1.1, .25))).normalized(); f = (n * .8 + frm * .5 + Vector((R.uniform(-.5, .5), R.uniform(-.3, .1), R.uniform(0, .7)))).normalized(); I.append((Vector((x, py, z)) + d * s * .35 + n * R.uniform(.0, .05), d, f, s))
            vx = vx * .86 + R.uniform(-1, 1) * wander * .35; x += (vx + a * .12) * st; z -= st * R.uniform(.8, 1.05); t += st
        T.append(P)
    m = leaf_mat(name + '_m', cols); o = leaves(name, I, leaf_mesh(name + 'L', 'ivy'), m, seed); c.objects.link(o); c.objects.link(tube(name + '_s', T, simple_mat('stem', (.09, .07, .045)))); return o
def simple_mat(name, col, rough=.75):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; b = bsdf(m); b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; return m
def save(f, z=False):
    """EXR ➜ npy；z ＝ 連深度和鏡頭一起存（做立體的「浮雕」用）"""
    import json
    np.save(f + '.npy', exr(f + '.exr').astype(np.float16))
    if z:
        d = exr(f + '_z0001.exr')[..., 0]; np.save(f + '_z.npy', d.astype(np.float32)); o = bpy.context.scene.camera; m = o.matrix_world.to_3x3(); S = bpy.context.scene; r = S.render; sc = o.data.ortho_scale; L = max(r.resolution_x, r.resolution_y); json.dump(dict(p=list(o.location), r=list(m.col[0]), u=list(m.col[1]), f=list(-m.col[2]), w=sc * r.resolution_x / L, h=sc * r.resolution_y / L), open(f + '_c.json', 'w'))
