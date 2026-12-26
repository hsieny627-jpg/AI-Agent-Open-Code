// 樣式名字有沒有撞到
// 全班打怪獸用到的 class，有沒有跟別的檔的樣式撞名
const fs = require('fs'), R = '/home/user/AI-Agent-Open-Code/world1/', mine = ['raidshow.js', 'raidhow.js', 'raid.js', 'raiddrg.js', 'raidpad.js'].filter(f => fs.existsSync(R + f)), oth = ['ui.js', 'flow.js', 'nm.js', 'stage.js', 'hero.js', 'play.js', 'actors.js', 'how.js', 'fx.js', 'energy.js'];
const cls = s => { const o = new Set(), re = /\.([a-zA-Z][\w-]*)(?=[\s{,:.>+\[])/g; const css = (s.match(/'[^'\n]*\{[^'\n]*'/g) || []).join('\n'); let m; while ((m = re.exec(css))) o.add(m[1]); return o; };
const A = {}; mine.forEach(f => cls(fs.readFileSync(R + f, 'utf8')).forEach(c => (A[c] = A[c] || []).push(f))); oth.forEach(f => { const t = fs.readFileSync(R + f, 'utf8'); cls(t).forEach(c => { if (A[c]) { const m = t.match(new RegExp("(^|[}'])(\\." + c + ")(?=[\\s{,:.])")); console.log(c, A[c].join(), '←', f, m ? '⚠ 沒有前綴' : '（有前綴）'); } }); });
