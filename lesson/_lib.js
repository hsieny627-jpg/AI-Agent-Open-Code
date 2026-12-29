/* lesson/_lib.js — 句型 秒懂 動畫＋25 題 闖關 的 共用 產生器（2026-12-02 第六十七次；g3l34、g4l3 都 用）
 *   一課 的 _build.js：const L = require('../lesson/_lib.js')(GL, HL)；L.row('Are {you} tired?', {q:'嗎'}) …；L.out({...})
 *   GL ＝ 逐字 中文（小寫 字 ➜ 中文）；HL ＝ 主詞 顏色（小寫 字／片語 ➜ gold pink blue mag green）
 *   每 個 英文 字 ＝ 字母（子音 藍、母音 紅、不 發音 灰、唸 名字 的 母音 黃底）＋正下方 雙語 注音（lesson/_zy.js）＋正下方 中文；查不到 ＝ build 失敗 */
const fs = require('fs'), path = require('path');
const { zy } = require('./_zy.js');
const J = x => JSON.stringify(x);
module.exports = function (GL, HL) {
  const SAY = new Set(), WORDS = new Set();
  const say = (t, v) => { SAY.add((v === 'm' ? 'm:' : '') + t.replace(/’/g, "'")); return t; };
  /* 一句 英文 ➜ 字（token）：{e 顯示, z 中文, g 字母＋注音, h 主詞 顏色, k 唸 單字 的 鑰匙, p 標點}
     {you} ＝ 主詞 上色（顏色 看 HL）；o.q ＝ ? 下面 寫 的 中文（Are you tired? ➜ 嗎）；o.z ＝ {字: 中文} 這一句 特別 的 中文 */
  function row(en, o) {
    o = o || {}; const out = []; let hl = null;
    const s = en.replace(/’/g, "'");
    const PH = Object.keys(GL).filter(k => / /.test(k)).sort((a, b) => b.length - a.length);
    const re = PH.length ? new RegExp(PH.map(k => k.replace(/ /g, ' ')).join('|') + '|' + /\{|\}|[A-Za-z]+(?:'(?:m|re|s|t))?|'(?:m|re|s)\b|[.?!,]/.source, 'gi') : /\{|\}|[A-Za-z]+(?:'(?:m|re|s|t))?|'(?:m|re|s)\b|[.?!,]/g; let m, prev = '';
    while ((m = re.exec(s))) {
      const w = m[0];
      if (w === '{') { const end = s.indexOf('}', m.index); const ph = s.slice(m.index + 1, end).toLowerCase(); hl = HL[ph] || HL[ph.split(' ').pop()]; if (!hl) throw new Error('沒有 主詞 顏色：' + ph); continue; }
      if (w === '}') { hl = null; continue; }
      if (/^[.?!,]$/.test(w)) { out.push({ p: w, z: w === '?' && o.q ? o.q : '' }); continue; }
      if (/ /.test(w)) { const g = []; w.split(' ').forEach((x, i) => { if (i) g.push({ l: ' ', k: 'gsp', t: [] }); const z = zy(x); if (!z) throw new Error('沒有 雙語 注音：' + x); g.push(...z); });
        out.push({ e: w, z: GL[w.toLowerCase()], g, h: hl || '', k: w.toLowerCase() }); WORDS.add(w); continue; }
      const c = /^([A-Za-z]+)'(m|re|s)$/.exec(w) || (/^'/.test(w) ? [w, prev, w.slice(1)] : null);
      const parts = c ? (c[0] === w && /^'/.test(w) ? [w] : [c[1], "'" + c[2]]) : [w]; prev = /^'/.test(w) ? prev : w.replace(/'.*$/, '');
      const tailOnly = /^'/.test(w);
      parts.forEach((pt, i) => {
        const lo = pt.toLowerCase(), zz = (o.z && o.z[lo]) || GL[lo] || (/^[A-Z]/.test(pt) && GL[lo] === undefined ? null : null);
        if (!zz && GL[lo] !== '') throw new Error('沒有 中文：' + pt + '（' + en + '）');   /* 第一百零七次：GL 寫 '' ＝ 老師 指定 這 個 字 下方 不放 中文（夢想 want to 的 to）*/
        const g = zy(pt, c && /^'/.test(pt) && /^what$/i.test(c[1]) ? 's' : '');
        if (!g) throw new Error('沒有 雙語 注音：' + pt + '（' + en + '）');
        const tk = { e: pt.replace(/'/g, '’'), z: zz || '', g, h: hl || '' };
        if (!/^'/.test(pt)) { tk.k = lo; WORDS.add(pt); }
        out.push(tk);
      });
    }
    return out;
  }
  /* 一列：{sp 誰 說, v 聲音, en 英文, t 字} */
  const R = (en, o) => { o = o || {}; say(en.replace(/[{}]/g, ''), o.v); return { sp: o.sp || '', v: o.v || '', en: en.replace(/[{}]/g, '').replace(/'/g, '’'), t: row(en, o) }; };
  function out(o) {
    /* 單字 也 做 語音（點 一個 字 ＝ 唸 那 個 字）*/
    WORDS.forEach(w => SAY.add(w.toLowerCase() === 'i' ? 'I' : w.toLowerCase()));
    (o.extraSay || []).forEach(t => SAY.add(t));
    const { pack, akey } = require('../tools/audio_pack');
    const AUD = path.join(o.dir, 'audio'); fs.mkdirSync(AUD, { recursive: true });
    /* 2026-12-03 第六十九次 第 6 點：老師 自己 錄 的 音檔（audio/t/_t.json：鑰匙 ➜ [檔名, 秒數]）優先：
       那幾個 字（I you he she it we、I am、I’m、you are …）不 做 電腦 語音，aud.js 直接 指到 t/ 的 老師 錄音（男聲 也 一樣 用 老師 的）*/
    const TD = o.tdir || path.join(AUD, 't'), TR = path.relative(AUD, TD).split(path.sep).join('/'), TF = path.join(TD, '_t.json'), TA = fs.existsSync(TF) ? JSON.parse(fs.readFileSync(TF, 'utf8')) : null;
    const mine = t => TA && TA[akey(String(t).replace(/^m:/, ''))];
    try { pack({ texts: [...SAY].filter(t => !mine(t)), dir: AUD, varName: 'L3AUD', speed: 0.9 }); }
    catch (e) { if (!fs.existsSync(path.join(AUD, 'aud.js'))) throw e; console.log('⚠ 語音：' + e.message.slice(0, 120)); }
    if (TA) { const ap = path.join(AUD, 'aud.js'), tx = fs.readFileSync(ap, 'utf8'), M = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(tx)[1]);
      Object.keys(M).filter(k => mine(k)).forEach(k => delete M[k]);
      Object.keys(TA).forEach(k => { if (!fs.existsSync(path.join(TD, TA[k][0]))) throw new Error('老師 錄音 不見了：' + TA[k][0]); M[k] = [TR + '/' + TA[k][0], TA[k][1]]; });
      const O = {}; Object.keys(M).sort().forEach(k => { O[k] = M[k]; });
      fs.writeFileSync(ap, tx.slice(0, tx.indexOf('{')) + JSON.stringify(O) + ';\n'); }
    /* 老師看板 題庫（第幾題 ＝ 下面 的 順序：題型 A、B、… 一題 一題 接 下去；以後 只 可以 接 在 後面）*/
    const FLAT = [], PICN = { B: '👦', G: '👧' };
    /* 2026-12-14 第一百一十八次：q.late ＝ 新 加 的 題（例：夢想 新 職業）放 在 所有 舊 題 後面（舊 題號 不 變）*/
    const QL = []; Object.keys(o.qb || {}).forEach(k => o.qb[k].forEach(q => { if (!q.late) QL.push(q); })); Object.keys(o.qb || {}).forEach(k => o.qb[k].forEach(q => { if (q.late) QL.push(q); }));
    QL.forEach(q => { q.n = FLAT.length;
      const opt = q.o ? (q.pics ? q.o.map(x => (ART_LABEL(x) || x)) : q.o) : [q.fe, '（答錯）'];
      const qt = [q.zq || ''/* 中文題目（第 8 點）*/, q.pic ? '🖼 ' + (ART_LABEL(q.pic) || q.pic) : '', q.dlg ? q.dlg.map(d => d[0] + ': ' + d[1]).join('　') : '', q.q || '', q.lis ? '🔊 ' + q.lis : '', q.dec ? '🔓 ' + q.dec.en : '', q.ord ? '🧩 ' + q.ord.join(' ') : '', q.spk ? '🎤 ' + q.spk : ''/* 2026-12-25：說的題，老師看板也看得到要說哪一句 */].filter(x => x).join('　') || q.rd || '';
      FLAT.push({ k: 'g', kn: o.cfg.kn || o.title, q: qt,
        o: opt, h: q.why || '', ae: q.fe, ag: [].concat(...q.ft.map(r => r.t.filter(t => !t.p || t.z).map(t => [t.e || t.p, t.z || '']))), az: q.fz, say: q.fe }); });
    function ART_LABEL(x) { if (o.artLabel && o.artLabel[x]) return o.artLabel[x]; const m = /^([a-z]+)([BG])$/.exec(x); return m ? PICN[m[2]] + ' ' + m[1] : ''; }
    if (o.cfg.set) fs.writeFileSync(path.join(o.dir, '_bank.json'), JSON.stringify(FLAT));
    const tpl = fs.readFileSync(path.join(__dirname, '_page.html'), 'utf8');
    /* 2026-12-24 第一百五十次：UP ＝ 這一頁到總首頁那一層的路徑。以前一律寫 '../' ➜ 多一層資料夾的 7 頁（g3l3/b1～b6、dream/g3）找不到
     * score/url.js 和 live/fb.js（線上 404）：沒有登入、成績沒有記、現場任務連不到。量測 `node tools/link_check.js`＋`node g3l3/_verify_150s.js`。 */
    const UP = path.relative(o.dir, path.join(__dirname, '..')).split(path.sep).join('/') + '/';
    const SCORE = o.cfg.set ? require('../score/_client.js').home(o.cfg.anyG ? 0 : +o.cfg.set.charAt(1) /* anyG ＝ 三、四年級都能登入 */, UP, 'school') + '<script>' + require('../score/_dsp.js').js('') + '</script>'
      /* 2026-12-06 第七十三次：⚡ 現場任務〔📗 第三、四課 25 題 闖關〕（?live=0班）＝ 跟 期中 挑戰 一樣 的 Firebase 小 工具 */
      + '<script src="' + UP + 'live/fb.js"></script><script>' + fs.readFileSync(path.join(__dirname, '..', 'live', '_db.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(__dirname, '..', 'live', '_xlive_rt.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(__dirname, '..', 'live', '_lb.js'), 'utf8') + '</script>' : '';
    /* 2026-12-07 第七十七次 老師：學生 自學 版 也 有「點 英文 字 ＝ 秒懂 頁」（lesson/_wpop.js；window.ZYMAP ＝ 這 一頁 全部 的 字）*/
    const WPM = require('./_wpop.js'), ZYM = require('./_cardzy.js')([...WORDS].concat([...WORDS].flatMap(w => w.split(' ')))).MAP;
    /* 2026-12-10 第一百零二次（老師：字卡 功能 ＝ 每 個 字〔🔍〕）：跟 句型卡 一樣（第九十五次 E 乙）＝ 點 字 照舊 唸，字 右上角〔🔍〕才 打開 秒懂 頁（lesson/_wpzoom.js）*/
    const WPZ = require('./_wpzoom.js')([...WORDS], path.relative(o.dir, path.join(__dirname, '..', 'phonics', 'au')).split(path.sep).join('/') + '/', { sel: '#ani #card .w[data-w]:not(.pu):not(.ct)', w: 'function(t){var k=t.getAttribute("data-k");return k==="i"?"I":(t.getAttribute("data-w")||"")}' });
    const WPH = '<script>window.ZYMAP=' + J(ZYM) + ';</script>' + WPZ.HTML;
    const html = tpl.replace('href="../live/index.html"', () => 'href="' + UP + 'live/index.html"').replace('<a class="home" href="../index.html">', () => '<a class="home" href="' + UP + 'index.html">').replace(/__TITLE__/g, o.title).replace('<!--__SCORE__-->', () => SCORE).replace('/*__KW__*/', () => require('../score/_quiet.js').js + '\n' + require('../score/_kw.js').JS + '\n' + require('../score/_why3.js').js + '\n' + require('../score/_round.js').js + '\n' + require('../score/_capdot.js').js + '\n' + require('../score/_l3.js').js).replace('/*__CSS__*/', () => (o.css || '') + require('../score/_capdot.js').css + require('../score/_l3.js').css + WPZ.CSS + require('../score/_round.js').css)
      .replace('/*__DATA__*/', 'var NOZH=' + J(Object.keys(GL).filter(k => GL[k] === '')) + ',CFG=' + J(o.cfg) + ',SC=' + J(o.scenes) + ',STU=' + J(o.stu) + ',SEC=' + J(o.secs) + ',QB=' + J(o.qb || {}) + ',QUOTA=' + J(o.quota || {}) + ',ART=' + J(o.art || {}) + ';');
    fs.writeFileSync(path.join(o.dir, 'index.html'), require('./_wrongzoom.js').inject(html.replace('</body></html>', () => WPH + (o.js ? '<script>' + o.js + '</script>\n' : '') + '</body></html>') /* o.js ＝ 這一課自己的頁型（2026-12-25 第一百五十次 第 8 點：lesson/_sent.js；沒給 ＝ 跟以前一樣）*/, path.join(o.dir, 'index.html')));   /* 第九十七次：答錯頁〔🔍〕*/
    return { say: SAY.size };
  }
  return { row, R, say, out, SAY, WORDS };
};
