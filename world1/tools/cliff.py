# world1/tools/cliff.py 名字 [px每公尺] [spp]：浮空島的岩壁（一塊一塊、去背、帶深度；頂 ＝ z 0）
# 掃描的岩石（Poly Haven CC0）＋青苔、草、蕨、藤、垂下來的根
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from plants import *
name = sys.argv[1]; PX = float(sys.argv[2]) if len(sys.argv) > 2 else 48; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 16
S = reset(); light(); A = coll('A'); G = coll('G'); D = math.radians
TINT = (1.02, .98, .95)
def rock(n, amt=.5, sat=.42, val=1.55, hue=.5, tint=TINT, k=''):
    L = imp(n); m = {}
    for o in L:
        for i, s in enumerate(o.data.materials):
            q = s.name + '_moss' + k
            if q not in bpy.data.materials: mossy(s, amt, sat=sat, val=val, hue=hue, tint=tint, name=q)
            m[s.name] = bpy.data.materials[q]
    return L, m
def place(n, x, y, z, rz=0, s=1.0, rx=0, ry=0, amt=.5, part=None, **k):
    """把整組素材放好：(x,y,z) ＝ 底部中心"""
    L, m = rock(n, amt, **k); L = [o for i, o in enumerate(L) if part is None or i == part]; lo = np.min([bb(o)[0] for o in L], 0); hi = np.max([bb(o)[1] for o in L], 0); c = Vector(((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2)); M = Matrix.Translation((x, y, z)) @ Euler((D(rx), D(ry), D(rz))).to_matrix().to_4x4() @ Matrix.Diagonal((*((s, s, s) if not hasattr(s, '__len__') else s), 1)) @ Matrix.Translation(-c); O = []
    for o in L:
        q = put(o, A); q.matrix_world = M
        for i in range(len(q.material_slots)): q.material_slots[i].link = 'OBJECT'; q.material_slots[i].material = m[o.data.materials[i].name]
        O.append(q)
    return O
def mir(o):
    for x in o: x.matrix_world = Matrix.Diagonal((-1, 1, 1, 1)) @ x.matrix_world
    return o
def shift(o, x):
    for q in o: q.matrix_world = Matrix.Translation((x, 0, 0)) @ q.matrix_world
    return o
SC = {
  # a：大塊的花崗岩
  'a': dict(w=12.5, h=8.4, yaw=9, f=lambda: (place('namaqualand_cliff_01', -2.7, 1.6, -2.55, 0, 1.0), shift(mir(place('namaqualand_cliff_01', 0, 2.0, -2.45, 0, (.92, 1, 1.0))), 3.4), place('boulder_01', -3.0, 1.5, -5.0, 40, 2.3, 20), place('namaqualand_boulder_03', 3.2, 1.7, -5.0, 80, 1.15, 160), place('boulder_01', .4, 1.0, -5.5, 200, 2.0, 100), place('boulder_01', -.9, 1.4, -6.4, 100, 1.2, 80))),
  'b': dict(w=13.5, h=8.4, yaw=9, f=lambda: (place('namaqualand_cliff_02', 0, 2.0, -3.1, 0, (.64, .7, .86)), place('boulder_01', -2.2, 1.7, -6.0, 120, 1.9, 60), place('namaqualand_boulder_03', 1.8, 2.0, -5.9, 20, 1.1, 170), place('boulder_01', 0, 1.6, -6.9, 60, 1.1, 90))),
  'c': dict(w=13, h=8.4, yaw=9, f=lambda: (place('rock_face_01', -2.6, 1.9, -2.6, 0, (1.05, 1, 1.05), sat=.35, val=1.35), shift(mir(place('rock_face_02', 0, 1.7, -2.5, 0, (1.25, 1.1, 1.05), sat=.35, val=1.35)), 3.0), place('boulder_01', -3.0, 1.6, -5.4, 80, 2.3, 50), place('boulder_01', 2.6, 1.7, -5.3, 160, 2.2, 100), place('namaqualand_boulder_03', -.2, 1.6, -5.4, 0, 1.0, 20))),
  # 左邊的盡頭（從右邊看過去看得到側面 ➜ 鏡頭轉 30 度）、右邊的盡頭
  'l': dict(w=10, h=8.4, yaw=30, f=lambda: (place('namaqualand_cliff_01', 2.3, .6, -2.5, 0, 1.0), place('namaqualand_cliff_01', -1.6, 3.4, -2.6, -62, (.95, 1, 1.0)), place('boulder_01', -2.2, 1.4, -4.9, 60, 2.2, 30), place('boulder_01', 1.4, 1.0, -5.3, 170, 2.3, 80), place('namaqualand_boulder_03', 3.6, 1.4, -5.0, 30, 1.1, 150), place('boulder_01', .2, 1.6, -6.7, 90, 1.3, 100))),
  'r': dict(w=10, h=8.4, yaw=-16, f=lambda: (mir(place('namaqualand_cliff_01', 2.3, .6, -2.5, 0, 1.0)), mir(place('rock_face_01', -1.5, 3.2, -2.7, -58, (.95, 1, 1.0), sat=.35, val=1.35)), place('boulder_01', 2.2, 1.4, -4.9, 100, 2.2, 60), place('boulder_01', -1.4, 1.0, -5.3, 10, 2.3, 120), place('namaqualand_boulder_03', -3.6, 1.4, -5.0, 200, 1.1, 20), place('boulder_01', -.2, 1.6, -6.7, 260, 1.3, 40))),
  # 會飄的小平台（寬 3.2）
  'p': dict(w=4.6, h=4.2, yaw=9, t=.8, f=lambda: (place('rock_moss_set_01', 0, .2, -.62, 0, (.74, .60, .62), part=1), place('boulder_01', -.35, .3, -1.35, 30, (1.35, 1.0, 1.2), 30), place('boulder_01', .6, .3, -1.15, 130, (1.0, .9, 1.1), 80), place('boulder_01', .05, .3, -2.15, 220, (.85, .8, 1.2), 100))),
}
q = SC[name]; q['f'](); bpy.context.view_layer.update()
RK = list(A.objects); W_ = q['w'] / 2
def rim(c, m): return (c[:, 2] > -.9) & (c[:, 1] < 3.2)
def ledge(c, m): return (c[:, 2] < -.6) & (c[:, 2] > -5.5)
tu = tufts(1, (.10, .22)) + tufts(2, (.18, .34), 3, W=(.006, .010)); P, Q = surf_points(RK, 2600, 1, .55, rim); inst_on(tu, P, Q, G, 1, (.8, 1.5), .4, .02)
P, Q = surf_points(RK, 1100, 2, .62, ledge); inst_on(tu, P, Q, G, 2, (.6, 1.2), .5, .02)
fe = [green(o, trans=.35, val=1.5, tcol=(1.3, 1.2, .5)) for o in recenter(imp('fern_02'))]; P, Q = surf_points(RK, 26, 3, .5, lambda c, m: (c[:, 2] < -.3) & (c[:, 2] > -4.6)); inst_on(fe, P, Q, G, 3, (.55, .95), .6, .02)
R = rnd(9); bpy.context.view_layer.update(); ivy([(R.uniform(-W_ * .8, W_ * .8), .5, R.uniform(-.5, .3)) for _ in range(9)], G, 4, (1.2, 3.8), (.06, .13))
f = ENV + '/r/cl_' + name; ortho(0, 0, -q['h'] / 2 + q.get('t', .9), q['w'], q['h'], pitch=q.get('pitch', 14), yaw=q['yaw'], px=PX); render(f + '.exr', SPP, depth=True); save(f, True)
