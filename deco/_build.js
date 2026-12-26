/* deco/_build.js — 把 🎨 裝飾工具合成一個檔 deco/all.js（brush＋frame＋sticker＋deco＋背景清單＋戰士清單）。
 *   node deco/_build.js            只重做 all.js
 *   require('./deco/_build.js')()  別的頁 build 時用；回傳版本字（檔案內容的指紋，放在 ?v= 後面，平板才會拿新的）
 * 戰士：deco/hero/代號.webp ＝ 去背好的；剪不好的不要放進資料夾（清單照資料夾裡有的檔）。 */
const fs = require('fs'), path = require('path'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
/* 前 8 個 ＝ 第一次打開隨機用的（最華麗）*/
const BG = [['gala', '銀河'], ['cloud', '雲端王國'], ['sea', '深海宮殿'], ['auro', '極光冰原'], ['cast', '夕陽城堡'], ['neon', '霓虹城市'], ['gard', '巨人花園'], ['moon', '月光山城'], ['crys', '水晶洞'], ['colo', '天空競技場'], ['sanc', '光之神殿'], ['base', '機甲基地'], ['moon2', '紅葉古城'],
  ['park', '公園'], ['field', '草原'], ['flower', '花園'], ['farm', '農場'], ['sky', '天空'], ['space', '太空'], ['stage', '舞台'], ['stadium', '球場'], ['city', '城市'], ['library', '圖書館'], ['room', '房間'], ['kitchen', '廚房']];
module.exports = function () {
  const has = fs.readdirSync(path.join(__dirname, 'bg')); BG.forEach(b => ['.jpg', '_t.jpg'].forEach(x => { if (!has.includes(b[0] + x)) throw new Error('缺背景 ' + b[0] + x); })); const more = has.filter(f => !/_t\.jpg$/.test(f) && !BG.some(b => b[0] + '.jpg' === f)); if (more.length) throw new Error('背景沒有寫名字：' + more);
  for (let i = 1; i < 9; i++) ['.webp', '_t.webp'].forEach(x => { if (!fs.existsSync(path.join(__dirname, 'frame', 't' + i + x))) throw new Error('缺相框 t' + i + x); });
  const H = fs.readdirSync(path.join(__dirname, 'hero')).filter(f => /\.webp$/.test(f)).map(f => f.replace('.webp', '')).sort();
  const js = '/* 🎨 自動產生：node deco/_build.js（不要直接改這個檔）*/\nwindow.DCBG=' + JSON.stringify(BG.map(b => ({ k: b[0], n: b[1] }))) + ';window.DCHERO=' + JSON.stringify(H) + ';\n' + ['brush.js', 'frame.js', 'sticker.js', 'deco.js'].map(R).join('\n;\n');
  fs.writeFileSync(path.join(__dirname, 'all.js'), js); return require('crypto').createHash('md5').update(js).digest('hex').slice(0, 8); };
if (require.main === module) console.log('deco/all.js ' + module.exports() + '，戰士 ' + JSON.parse(R('all.js').match(/DCHERO=(\[.*?\])/)[1]).length + ' 位');
