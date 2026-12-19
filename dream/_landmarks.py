#!/usr/bin/env python3
"""dream/_landmarks.py — 26 個國家的地標真實照片（創作工作室「打卡合影背景」用）
每個國家 1 張白天的著名地標，一張一張看過才選。
來源：Wikimedia Commons（只收 Public domain／CC0／CC BY／CC BY-SA，授權和作者在執行時從檔案頁讀出來，不合格就停）
      Commons 找不到合格的 ➜ Pexels（Pexels License，免費使用）。
存 dream/lm/lm_<key>_w.jpg（960×720，quality 84）、lm_<key>_s.jpg（720×720）；出處 ➜ dream/lm/credits.json。
⚠ Wikimedia 一定要帶 User-Agent，而且抓太快會 429：這支腳本每抓一次停幾秒，被擋會自己等再試。
⚠ commons 的 api.php 在雲端容器常常整個被 429 ➜ 這裡不用 API，改讀檔案頁的原始文字（index.php?action=raw）＋upload.wikimedia.org 的縮圖。
⚠ images.pexels.com 要有 User-Agent（沒有 ＝ 403）。
用法：python3 -I dream/_landmarks.py            （全部重抓）
      python3 -I dream/_landmarks.py japan korea （只抓這幾個；credits.json 其他國家保留）
      LM_CACHE=/某個資料夾 ➜ 原圖先存那裡，重跑不用再下載（調裁切位置時用）"""
import json, os, io, re, sys, time, hashlib, urllib.request, urllib.parse
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, 'lm'); CACHE = os.environ.get('LM_CACHE', '')
UA = {'User-Agent': 'curl/8.5.0'}
OKLIC = re.compile(r'^(Public domain|PD|CC0|CC BY( |-SA |$)|CC BY-SA)', re.I)
# 一行一個國家：P(key, 國家, 地標英文, 地標中文, 來源, 檔名或 Pexels 號碼, w=橫圖裁切 (ax, ay), s=方圖裁切 (ax, ay), zoom=放大倍數)
# 來源 'c' ＝ Wikimedia Commons 的檔名（File:…）、'p' ＝ Pexels 照片號碼。
# ax／ay ＝ 0～1：裁掉多出來的部分時，視窗靠左／上（0）還是靠右／下（1）；0.5 ＝ 置中。zoom ＝ 先放大再裁（1 ＝ 不放大）。
PICK = {}
def P(key, country, en, zh, src, ref, w=(.5, .5), s=(.5, .5), zoom=1): PICK[key] = (country, en, zh, src, ref, w, s, zoom)
P('america', 'America', 'Statue of Liberty', '自由女神像', 'c', 'File:Statue of Liberty, New York City, 20231001 1037 0857.jpg')
P('japan', 'Japan', 'Mount Fuji', '富士山', 'c', 'File:Lake Kawaguchiko Sakura Mount Fuji 4.JPG')
P('england', 'England', 'Big Ben', '大笨鐘', 'p', 20112276)
P('france', 'France', 'Eiffel Tower', '艾菲爾鐵塔', 'p', 532826, w=(.5,1), s=(.5,1), zoom=1.25)
P('canada', 'Canada', 'Niagara Falls', '尼加拉瀑布', 'c', 'File:Horseshoe Falls (Niagara Falls).jpg')
P('taiwan', 'Taiwan', 'Taipei 101', '台北 101', 'c', 'File:Taipei, November 25, 2024 - 007.jpg')
P('korea', 'Korea', 'Gyeongbokgung', '景福宮', 'c', 'File:Front view of the Eastern side of the Imperial Throne Hall Geunjeongjeon at Gyeongbokgung Palace in Seoul.jpg')
P('thailand', 'Thailand', 'Wat Arun', '鄭王廟', 'p', 7060071)
P('singapore', 'Singapore', 'Merlion', '魚尾獅', 'p', 1561863, w=(.5,.18), s=(.1,.18,1.4), zoom=1.05)
P('vietnam', 'Vietnam', 'Ha Long Bay', '下龍灣', 'c', 'File:Halong Bay in Vietnam.jpg', s=(.25,.5))
P('malaysia', 'Malaysia', 'Petronas Towers', '雙子星塔', 'p', 433942)
P('australia', 'Australia', 'Sydney Opera House', '雪梨歌劇院', 'c', 'File:Sydney opera house side view.jpg', w=(1,.5), s=(.45,.5))
P('italy', 'Italy', 'Colosseum', '羅馬競技場', 'p', 27575551, s=(0,.5))
P('germany', 'Germany', 'Neuschwanstein Castle', '新天鵝堡', 'c', 'File:Neuschwanstein Castle from Marienbrücke, 2011 May.jpg')
P('spain', 'Spain', 'Sagrada Família', '聖家堂', 'c', 'File:Sagrada Familia Barcelona 2.jpg')
P('switzerland', 'Switzerland', 'Matterhorn', '馬特洪峰', 'c', 'File:Riffelsee a Matterhorn - panoramio.jpg')
P('china', 'China', 'Great Wall', '萬里長城', 'c', 'File:20090529 Great Wall 8216.jpg')
P('philippines', 'the Philippines', 'Chocolate Hills', '巧克力山', 'p', 32171654)
P('indonesia', 'Indonesia', 'Borobudur', '婆羅浮屠', 'c', 'File:Borobudur, Java, Indonesia, 20220817 1013 8739.jpg')
P('newzealand', 'New Zealand', 'Milford Sound', '米佛峽灣', 'c', 'File:Milford Sound in Fiordland National Park 04.jpg')
P('egypt', 'Egypt', 'Pyramids of Giza', '吉薩金字塔', 'c', 'File:Gran Esfinge de Giza, Giza, Egipto, 2011-09-25, DD 01.JPG')
P('india', 'India', 'Taj Mahal', '泰姬瑪哈陵', 'c', 'File:Taj Mahal (Edited).jpeg')
P('brazil', 'Brazil', 'Christ the Redeemer', '救世基督像', 'c', 'File:Rio de Janeiro - Cristo Redentor 01.jpg')
P('greece', 'Greece', 'Parthenon', '帕德嫩神廟', 'c', 'File:Le Parthénon - vue de face 2.jpg')
P('netherlands', 'the Netherlands', 'Kinderdijk windmills', '小孩堤防風車', 'c', 'File:The windmills of Kinderdijk.JPG')
P('turkey', 'Turkey', 'Cappadocia hot air balloons', '卡帕多奇亞熱氣球', 'c', 'File:Hot air balloon in Cappadocia 02.jpg')
def get(u, tries=6):
    err = None
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=90).read()
        except Exception as e: err = e; time.sleep(8 + 12 * i)
    raise err
def cached(name, fn):
    if CACHE:
        p = os.path.join(CACHE, name)
        if os.path.exists(p): return open(p, 'rb').read()
    b = fn()
    if CACHE: os.makedirs(CACHE, exist_ok=True); open(os.path.join(CACHE, name), 'wb').write(b)
    time.sleep(5); return b
LICS = [(r'cc-zero|cc0', 'CC0'), (r'cc-by-sa-(\d\.\d)', 'CC BY-SA %s'), (r'cc-by-(\d\.\d)', 'CC BY %s'), (r'cc-by-sa-all', 'CC BY-SA 3.0'), (r'\{\{\s*PD-[^|}]*', 'Public domain')]
def commons(key, title):
    """讀檔案頁的原始文字（action=raw）➜ 授權、作者；圖 ＝ upload.wikimedia.org 寬 1920 的縮圖（原圖不到 1920 ＝ 原圖）"""
    name = title.split(':', 1)[1].replace(' ', '_'); q = urllib.parse.quote(name)
    page = 'https://commons.wikimedia.org/wiki/File:' + q
    t = cached(key + '.txt', lambda: get('https://commons.wikimedia.org/w/index.php?title=File:' + q + '&action=raw')).decode('utf8', 'ignore')
    if t.lstrip().startswith('<!DOCTYPE'): raise SystemExit('✖ %s 檔案頁讀不到（被擋），等一下再跑' % key)
    lic = ''
    for rx, nm in LICS:
        m = re.search(rx, t, re.I)
        if m: lic = nm % m.group(1) if '%s' in nm else nm; break
    if not OKLIC.match(lic): raise SystemExit('✖ %s 授權不合格：%r（%s）' % (key, lic, page))
    a = re.search(r'\|\s*author\s*=\s*(.*)', t, re.I); by = a.group(1) if a else ''
    by = re.sub(r'\[\[[^\]|]*\|([^\]]*)\]\]', r'\1', by); by = re.sub(r'\[https?://\S+\s+([^\]]*)\]', r'\1', by); by = re.sub(r'\[\[(?:User:)?([^\]]*)\]\]', r'\1', by)
    by = re.sub(r'\{\{\s*(?:Creator:|U\||User\|)([^}|]*)[^}]*\}\}', r'\1', by)
    by = re.sub(r'\{\{[^}]*\}\}|<[^>]+>', '', by).strip(' |')[:80] or 'Wikimedia Commons'
    h = hashlib.md5(name.encode('utf8')).hexdigest(); base = 'https://upload.wikimedia.org/wikipedia/commons/'
    def img():
        for u in ('thumb/%s/%s/%s/1920px-%s' % (h[0], h[:2], q, q), 'thumb/%s/%s/%s/1280px-%s' % (h[0], h[:2], q, q), '%s/%s/%s' % (h[0], h[:2], q)):
            try: return get(base + u, 4)
            except Exception as e: err = e
        raise err
    return cached(key + '.jpg', img), by, lic, page
def pexels(key, n):
    b = cached(key + '.jpg', lambda: get('https://images.pexels.com/photos/%d/pexels-photo-%d.jpeg?auto=compress&w=1920' % (n, n)))
    return b, 'Pexels', 'Pexels License（免費 使用）', 'https://www.pexels.com/photo/%d/' % n
def crop(im, W, H, ax, ay, zoom):
    r = max(W / im.width, H / im.height) * zoom; im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = round((im.width - W) * ax), round((im.height - H) * ay); return im.crop((x, y, x + W, y + H))
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); cj = os.path.join(OUT, 'credits.json')
    C = json.load(open(cj, encoding='utf8')) if os.path.exists(cj) else {}
    for k in (sys.argv[1:] or list(PICK)):
        country, en, zh, src, ref, w, s, zoom = PICK[k]
        b, by, lic, url = commons(k, ref) if src == 'c' else pexels(k, ref)
        im = Image.open(io.BytesIO(b)).convert('RGB')
        crop(im, 960, 720, w[0], w[1], zoom).save(os.path.join(OUT, 'lm_%s_w.jpg' % k), quality=84)
        crop(im, 720, 720, s[0], s[1], s[2] if len(s) > 2 else zoom).save(os.path.join(OUT, 'lm_%s_s.jpg' % k), quality=84)
        C[k] = {'country': country, 'landmark_en': en, 'landmark_zh': zh, 'by': by, 'lic': lic, 'url': url}; print(k, im.size, lic, '|', by, flush=True)
    json.dump({k: C[k] for k in PICK if k in C}, open(cj, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
