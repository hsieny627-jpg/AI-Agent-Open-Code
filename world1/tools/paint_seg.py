# world1/tools/paint_seg.py — 把一張「畫」切開的小工具：圈東西（SAM2）、柔邊（ViTMatte）、補背後（LaMa）。座標一律用「原圖的像素」（1x）；圖用放大 4 倍的那一張
# 模型（只是工具，不放進網站）：onnx-community/sam2.1-hiera-base-plus-ONNX、Xenova/vitmatte-small-composition-1k、Carve/LaMa-ONNX（都是 Apache-2.0）➜ $W1ENV/m/
import os, numpy as np, cv2, onnxruntime as ort
ENV = os.environ.get('W1ENV', '/tmp/w1env'); TH = int(os.environ.get('TH', '2'))
def sess(f):
    o = ort.SessionOptions(); o.intra_op_num_threads = TH; o.inter_op_num_threads = 1; o.log_severity_level = 3; o.enable_cpu_mem_arena = f[:3] == 'vit'; return ort.InferenceSession(ENV + '/m/' + f, o, providers=['CPUExecutionProvider'])
S = {}
def M(k):
    if k not in S: S[k] = sess({'enc': 'sam/enc.onnx', 'dec': 'sam/dec.onnx', 'vit': 'vit/model.onnx', 'lama': 'lama/lama_fp32.onnx'}[k])
    return S[k]
MEAN = np.array([.485, .456, .406], np.float32); STD = np.array([.229, .224, .225], np.float32)
class Pic:
    """一張畫：a ＝ 放大 k 倍的 RGB（0～1）"""
    def __init__(s, f, k=4):
        a = cv2.imread(f, cv2.IMREAD_COLOR)[..., ::-1]; s.a = a; s.k = k; s.h, s.w = a.shape[0] // k, a.shape[1] // k; s.E = {}
    def crop(s, x0, y0, x1, y1, n):
        k = s.k; X0, Y0, X1, Y1 = [int(round(v * k)) for v in (x0, y0, x1, y1)]; H, W = s.a.shape[:2]; p = np.zeros((Y1 - Y0, X1 - X0, 3), np.uint8); a0, b0, a1, b1 = max(0, X0), max(0, Y0), min(W, X1), min(H, Y1); p[b0 - Y0:b1 - Y0, a0 - X0:a1 - X0] = s.a[b0:b1, a0:a1]; return cv2.resize(p, n if isinstance(n, tuple) else (n, n), interpolation=cv2.INTER_AREA)
    def sam(s, box, pos=(), neg=(), rect=None, pick=None, logit=False):
        """box ＝ 看哪一塊（正方形最好）；pos／neg ＝ 要／不要的點；rect ＝ 東西的方框 ➜ 回傳（box 大小 256×256 的 logit, 分數）"""
        if box not in s.E:
            x = (s.crop(*box, 1024).astype(np.float32) / 255 - MEAN) / STD; s.E[box] = M('enc').run(None, {'pixel_values': x.transpose(2, 0, 1)[None]})
        E = s.E[box]; sx, sy = 1024 / (box[2] - box[0]), 1024 / (box[3] - box[1]); f = lambda p: [(p[0] - box[0]) * sx, (p[1] - box[1]) * sy]
        P = [f(p) for p in pos] + [f(p) for p in neg]; L = [1] * len(pos) + [0] * len(neg)
        if not P: P = [[0, 0]]; L = [-1]
        b = np.zeros((1, 0, 4), np.float32) if rect is None else np.array([[f(rect[:2]) + f(rect[2:])]], np.float32)
        o = M('dec').run(None, {'input_points': np.array([[P]], np.float32), 'input_labels': np.array([[L]], np.int64), 'input_boxes': b, 'image_embeddings.0': E[0], 'image_embeddings.1': E[1], 'image_embeddings.2': E[2]})
        q = o[0][0, 0]; i = int(np.argmax(q)) if pick is None else pick; return o[1][0, 0, i], q
def lama(img, mask, pad=0):
    """img 0～1 的 RGB、mask 1 ＝ 要補；任何大小（縮到 512 補，再放大貼回去；大的洞分塊交給 fill）"""
    h, w = mask.shape; a = cv2.resize(img.astype(np.float32), (512, 512), interpolation=cv2.INTER_AREA); m = (cv2.resize(mask.astype(np.float32), (512, 512), interpolation=cv2.INTER_LINEAR) > .01).astype(np.float32); o = M('lama').run(None, {'image': a.transpose(2, 0, 1)[None], 'mask': m[None, None]})[0][0].transpose(1, 2, 0)
    if o.max() > 2: o = o / 255
    return cv2.resize(np.clip(o, 0, 1), (w, h), interpolation=cv2.INTER_CUBIC)
def matte(img, tri):
    """img 0～1 RGB、tri 0／.5／1 ➜ 柔邊 alpha（一塊一塊算，邊邊疊起來）"""
    H, W = tri.shape; n, ov = 768, 96; out = np.zeros((H, W), np.float32); wt = np.zeros((H, W), np.float32); r = lambda L: [0] if L <= n else sorted(set(list(range(0, L - n, n - ov)) + [L - n]))
    for y in r(H):
        for x in r(W):
            t = tri[y:y + n, x:x + n]; h, w = t.shape
            if not ((t > .1) & (t < .9)).any(): o = t
            else:
                p = np.zeros((1, 4, (h + 31) // 32 * 32, (w + 31) // 32 * 32), np.float32); p[0, :3, :h, :w] = ((img[y:y + h, x:x + w] - .5) / .5).transpose(2, 0, 1); p[0, 3, :h, :w] = t; o = M('vit').run(None, {'pixel_values': p})[0][0, 0, :h, :w]
            g = np.minimum(np.minimum(np.arange(h) + 1, h - np.arange(h))[:, None], np.minimum(np.arange(w) + 1, w - np.arange(w))[None]).astype(np.float32); g = np.clip(g / ov, .02, 1); out[y:y + h, x:x + w] += o * g; wt[y:y + h, x:x + w] += g
    a = out / wt; a[tri > .9] = 1; a[tri < .1] = 0; return np.clip(a, 0, 1)
