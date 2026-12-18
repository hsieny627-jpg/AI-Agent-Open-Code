/* reading/_card.js — 🎤 朗讀「秒懂 分析 卡」給 reading/_build.js 和 score/_teacher.js 共用（只有 一份：reading/_card_rt.js）。
 * JS ＝ 瀏覽器 程式（RDK.enc／dec／card）、CSS ＝ 卡 的 樣式（自己 帶 底色，兩邊 都 能 用）、SEGS ＝ 稿子 {3:[[英文 *重音*, 中文]…],4:[…]}（老師看板 要 顯示 句子）*/
const fs = require('fs'), path = require('path'), D = require('./_data.js');
const CSS = `
.rdk{width:100%;border-radius:20px;background:#120E33;border:3px solid #4B3F8E;padding:10px 14px;color:#F6F4FF;display:flex;flex-direction:column;gap:8px;text-align:left;font-size:22px;line-height:1.4}
.rdk-t{font-size:22px;color:#C9C2F0;font-weight:700}
.rdk-top{display:grid;grid-template-columns:auto minmax(240px,1.1fr) minmax(240px,1fr);gap:14px;align-items:center}
.rdk-tot{text-align:center;min-width:120px}.rdk-tot b{display:block;font-size:76px;line-height:1;font-weight:900}.rdk-tot small{font-size:22px;color:#C9C2F0;font-weight:700}
.rdk-bs{display:flex;flex-direction:column;gap:10px}.rdk-b{display:grid;grid-template-columns:5.2em 1fr 2.2em;gap:8px;align-items:center;font-size:24px;font-weight:800;white-space:nowrap}
.rdk-b i{display:block;height:22px;border-radius:12px;background:#2A2260;overflow:hidden}.rdk-b em{display:block;height:100%;border-radius:12px;animation:rdkg .8s ease-out}.rdk-b b{font-size:30px;text-align:right}
@keyframes rdkg{from{width:0}}
.rdk-pc{background:#0B0A24;border-radius:14px;padding:6px 8px}.rdk-pc svg{display:block;width:100%;height:92px}.rdk-pl{font-size:22px;color:#C9C2F0;font-weight:700;display:flex;flex-wrap:wrap;gap:0 12px;align-items:center}.rdk-pl span{white-space:nowrap}
.rdk-pl i{display:inline-block;width:30px;height:0;vertical-align:middle;margin:0 4px 0 0;border-top:4px solid #FFD54A}.rdk-pl i.a{border-top:3px dashed #7CC6FF}
.rdk-me{stroke-dasharray:900;stroke-dashoffset:900;animation:rdkd 1.2s ease-out .3s forwards}@keyframes rdkd{to{stroke-dashoffset:0}}
.rdk-w{display:flex;flex-wrap:wrap;gap:6px;font:700 28px/1.3 Andika,"Noto Sans TC",sans-serif}.rdk-w span{padding:2px 8px;border-radius:10px;border-bottom:5px solid}
.rdk-w .g{background:#0F3A24;border-color:#39D98A}.rdk-w .y{background:#3A3410;border-color:#FFD54A}.rdk-w .r{background:#48161A;border-color:#FF6B6B;color:#FFB4B4}.rdk-w .u{background:#252B3D;border-color:#5B6478}
.rdk-lg{font-size:22px;color:#C9C2F0}.rdk-lg i{display:inline-block;width:18px;height:18px;border-radius:5px;vertical-align:middle;margin:0 5px 3px 0}.rdk-lg .g{background:#39D98A}.rdk-lg .y{background:#FFD54A}.rdk-lg .r{background:#FF6B6B}
.rdk-q{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rdk-q>div{background:#1C1650;border-radius:14px;padding:8px 12px}.rdk-q h4{margin:0 0 2px;font-size:24px;color:#FFE27A}
.rdk-q p{margin:2px 0;font-size:22px;line-height:1.4}.rdk-q .ok{color:#A8F0C8}.rdk-q .go{color:#FFD9A8}.rdk-old{font-size:22px;color:#C9C2F0;margin:0}
@media(max-width:900px){.rdk-top{grid-template-columns:auto 1fr}.rdk-pc{grid-column:1/3}.rdk-q{grid-template-columns:1fr}}
`;
module.exports = { JS: fs.readFileSync(path.join(__dirname, '_card_rt.js'), 'utf8'), CSS, SEGS: { 3: D[3].segs.map(s => [s[0], s[1]]), 4: D[4].segs.map(s => [s[0], s[1]]) }, TITLE: { 3: D[3].title, 4: D[4].title } };
