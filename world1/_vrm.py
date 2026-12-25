# 讀 VRM（glTF）：網格、骨頭、貼圖
import json, struct, io, numpy as np
from PIL import Image
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)
class VRM:
    def __init__(s, f):
        b = open(f, 'rb').read(); cl, ct = struct.unpack('<I4s', b[12:20]); s.J = json.loads(b[20:20 + cl]); s.B = b[20 + cl + 8:]; J = s.J
        s.nm = [n.get('name', '') for n in J['nodes']]; s.par = [-1] * len(s.nm)
        for i, n in enumerate(J['nodes']):
            for c in n.get('children', []): s.par[c] = i
        s.wp = [s.world(i) for i in range(len(s.nm))]; s.id = {n: i for i, n in enumerate(s.nm)}
    def acc(s, i):
        a = s.J['accessors'][i]; n = NC[a['type']]; v = s.J['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); d = np.dtype(CT[a['componentType']]); st = v.get('byteStride') or d.itemsize * n
        if st == d.itemsize * n: r = np.frombuffer(s.B, d, a['count'] * n, o)
        else: r = np.lib.stride_tricks.as_strided(np.frombuffer(s.B, np.uint8, st * a['count'], o), (a['count'], d.itemsize * n), (st, 1)).copy().view(d)
        return r.reshape(-1, n) if n > 1 else r
    def world(s, i):
        p = np.zeros(3)
        while i >= 0: p = p + np.array(s.J['nodes'][i].get('translation', [0, 0, 0]), float); i = s.par[i]
        return p
    def img(s, i):
        v = s.J['bufferViews'][s.J['images'][i]['bufferView']]; o = v.get('byteOffset', 0); return Image.open(io.BytesIO(s.B[o:o + v['byteLength']]))
    def mesh(s, name):
        for ni, n in enumerate(s.J['nodes']):
            if 'mesh' in n and s.J['meshes'][n['mesh']]['name'].startswith(name):
                m = s.J['meshes'][n['mesh']]; sk = s.J['skins'][n['skin']]['joints'] if 'skin' in n else None; R = []
                for p in m['primitives']:
                    a = p['attributes']; q = dict(mat=s.J['materials'][p['material']]['name'], f=s.acc(p['indices']).astype(np.int64).reshape(-1, 3), P=s.acc(a['POSITION']).astype(float), N=s.acc(a['NORMAL']).astype(float), U=s.acc(a['TEXCOORD_0']).astype(float), acc=a['POSITION']); q['T'] = [t for t in p.get('targets', [])]
                    if sk: q['J'] = np.array(sk)[s.acc(a['JOINTS_0']).astype(int)]; q['W'] = s.acc(a['WEIGHTS_0']).astype(float)
                    R.append(q)
                return R
