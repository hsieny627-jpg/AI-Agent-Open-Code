/* score/_tdream.js — 2026-12-18 第一百二十八次：老師看板〔🌟 我 的 夢想〕分頁（跟〔💼 職業 成績〕同 一種 做法；程式 獨立 一個 檔，_teacher.js 只 加 幾 行）。
 * 只 讀 老師看板 本來 就 拿得到 的 成績 紀錄（題組 g年級gm_dr-…），不 改 任何 分數、不用 伺服器 新 功能、不用 重新 部署。
 *   dr-st ✍️ 寫 短文（打字）、dr-sp 🎤 錄音、dr-rc 🏅 背 短文、dr-x25 🎮 25 題 闖關、dr-pre／dr-post 📝 前測／後測、dr-qz 📝 隨堂 練習。
 *   分數：x25、qz ＝ 正確率（acc）；其他 ＝ 那 一次 的 分數（raw，0～100）。每 一格 ＝ 最高 的 那 一次＋做 幾 次。
 * drmFix(ALL)：題組 名稱 統一 成「🌟 X年級 我 的 夢想｜…」（前測／後測、隨堂 練習 送 來 的 名字 沒有 年級；只 改 看板 上 顯示 的 字，試算表 不 動）。
 * 用到 _teacher.js 的：ALL、F、SC、RCLS、nm、cidH、ccol、esc、xCol、dt、person、draw、TAB。 */
const CSS = `
.drms .drmgo{display:flex;gap:12px;flex-wrap:wrap}.drms a.drmb{flex:1 1 300px;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 18px;border-radius:20px;border:3px solid #FFD54A;background:linear-gradient(#3B2F6B,#231A4A);color:#FFF4C2;font-size:28px;font-weight:900;text-decoration:none;text-align:center}
.drms a.drmb small{font-size:19px;font-weight:600;color:#D9D2FF}.drms a.drmb.b2{border-color:#7FD4FF;background:linear-gradient(#17406B,#0E2748);color:#E3F4FF}
.drms .xt td.drmc{text-align:center;white-space:nowrap}.drms .xt th.drmc{text-align:center}.drms .xt td.drmc small{display:block;font-size:18px;color:#AFC0D8}.drms .drmar{color:#FFD54A;font-weight:900;padding:0 4px}
.drms .xtiles{grid-template-columns:repeat(3,1fr)}
.drms .drmup{color:#7CF0A8;font-weight:900}.drms .drmdn{color:#FFB3A8;font-weight:900}`;

const JS = `
/* 2026-12-18 第一百二十八次：〔🌟 我 的 夢想〕（dream/；程式 ＝ score/_tdream.js）。只 讀，不 改 任何 分數。 */
var DRMK=[['st','✍️','寫 短文<br>（打字）'],['sp','🎤','錄音'],['rc','🏅','背 短文'],['x25','🎮','25 題<br>闖關'],['qz','📝','隨堂<br>練習']],DRMQ={g:0,p:'all'};
var DRMN={st:'✍️ 寫 短文',sp:'🎤 錄音',rc:'🏅 背 短文',x25:'25 題 闖關',qz:'📝 隨堂 練習',pre:'📝 前測',post:'📝 後測'};
function drmKey(set){var m=/^g[34]gm_dr-([a-z0-9]+)$/.exec(String(set));return m?m[1]:''}
function drmFix(L){(L||[]).forEach(function(r){var k=drmKey(r.set);if(k&&DRMN[k])r.name='🌟 '+(String(r.set).charAt(1)==='3'?'三':'四')+'年級 我 的 夢想｜'+DRMN[k]});return L}
function drmSc(r){var k=drmKey(r.set);return Math.round(k==='x25'||k==='qz'?(+r.acc||0):(+r.raw||0))}
function drmCell(R,k){var G=R.filter(function(r){return drmKey(r.set)===k});if(!G.length)return '<td class="drmc"><span class="xn">—</span></td>';var b=Math.max.apply(null,G.map(drmSc));
  return '<td class="drmc" data-dmk="'+k+'"><b class="xbad" style="background:'+xCol(b)+'">'+b+(k==='x25'||k==='qz'?'%':' 分')+'</b><small>'+G.length+' 次</small></td>'}
function paneDR(){var g=DRMQ.g||F.g||3,now=DATA.now,w=SC.weekStart(now),fr=DRMQ.p==='w'?w:DRMQ.p==='lw'?w-7*864e5:null,to=DRMQ.p==='lw'?w:null,CC=SC.CLASSES[g]||[],
  L=ALL.filter(function(r){return String(r.id).charAt(0)===String(g)&&drmKey(r.set)&&(fr==null||r.t>=fr)&&(to==null||r.t<to)}),who={},cnt={};
  L.forEach(function(r){who[r.id]=1;var k=drmKey(r.set);(cnt[k]=cnt[k]||{})[r.id]=1});var nOf=function(k){return Object.keys(cnt[k]||{}).length};
  var both=Object.keys(cnt.pre||{}).filter(function(id){return (cnt.post||{})[id]}),dd=both.map(function(id){var P=function(k){return Math.max.apply(null,L.filter(function(r){return r.id===id&&drmKey(r.set)===k}).map(drmSc))};return P('post')-P('pre')}),
    avd=dd.length?Math.round(dd.reduce(function(a,b){return a+b},0)/dd.length):null;
  var h='<div class="xs drms"><div class="xrow"><b>🌟 我 的 夢想</b>（My Dream：寫 短文、錄音、背、25 題、前測／後測；三、四年級 都 有）</div>'+
  '<div class="drmgo"><a class="drmb" id="drmT" href="../dream/teacher.html" target="_blank" rel="noopener">👩‍🏫 夢想 老師 專區 ↗<small>🔓 每 一班 開放・📱 QR・看 作品、聽 錄音</small></a><a class="drmb b2" id="drmR" href="../dream/result.html" target="_blank" rel="noopener">📊 夢想 結果 頁 ↗<small>前測 ➜ 後測 進步 多少・😊 問卷・每 一題</small></a></div>'+
  '<div class="xrow">'+[3,4].map(function(x){return '<button data-dmg="'+x+'" class="xb'+(g===x?' on':'')+'">'+(x===3?'三':'四')+'年級</button>'}).join('')+'<span class="xsp"></span>'+[['w','這週'],['lw','上週'],['all','全部']].map(function(x){return '<button data-dmp="'+x[0]+'" class="xb'+(DRMQ.p===x[0]?' on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
  '<div class="xtiles"><div><b>'+Object.keys(who).length+'</b>👥 有 做 的 人</div><div><b>'+nOf('st')+'</b>✍️ 寫 了 短文 的 人</div><div><b>'+nOf('sp')+'</b>🎤 錄 了 音 的 人</div><div><b>'+nOf('x25')+'</b>🎮 做 了 25 題 的 人</div><div><b>'+nOf('pre')+'<small style="font-size:26px"> ➜ </small>'+nOf('post')+'</b>📝 前測 ➜ 後測（人）</div>'+
    '<div><b style="color:'+(avd==null?'#8C97B0':avd>=0?'#7CF0A8':'#FFB3A8')+'">'+(avd==null?'—':(avd>0?'＋':avd<0?'－':'')+Math.abs(avd)+' 分')+'</b>📈 前測 ➜ 後測 平均 進步（'+both.length+' 人 兩次 都 做）</div></div>'+
  '<div class="xleg">表 裡 每 一格 ＝ <b>最高</b> 的 那 一次（小字 ＝ 做 幾 次）　<i style="background:#1F9D57"></i>80 以上　<i style="background:#C9A100"></i>60～79　<i style="background:#C0392B"></i>60 以下　｜　— ＝ 還 沒 做　｜　👆 點 名字 ＝ 成績卡<br>要 看 三句 短文、聽 錄音 ➜ 上面〔👩‍🏫 夢想 老師 專區〕；要 看 進步 有 沒有 意義（統計）、問卷 ➜〔📊 夢想 結果 頁〕。這裡 只 算 有 登入 送出 的 成績。</div>';
  CC.forEach(function(c){var ids=(RCLS[c]||[]).slice();L.forEach(function(r){if(r.cls===c&&ids.indexOf(r.id)<0)ids.push(r.id)});ids.sort();if(!ids.length)return;
    h+='<div class="xcls"><h3><span class="cid" style="color:'+ccol(c)+'">'+esc(SC.cname(c))+'</span>　有 做 '+ids.filter(function(id){return who[id]}).length+'／'+ids.length+' 人</h3><div class="jtw"><table class="xt"><tr><th>座號</th><th>姓名</th>'+DRMK.map(function(x){return '<th class="drmc">'+x[1]+' '+x[2]+'</th>'}).join('')+'<th class="drmc">📝 前測 ➜ 後測</th><th>最近 一次</th></tr>'+
    ids.map(function(id){var R=L.filter(function(r){return r.id===id}),last=R.reduce(function(m,r){return Math.max(m,r.t)},0),bs=function(k){var G=R.filter(function(r){return drmKey(r.set)===k});return G.length?Math.max.apply(null,G.map(drmSc)):null},a=bs('pre'),b=bs('post'),d=a!=null&&b!=null?b-a:null;
      return '<tr class="'+(R.length?'':'x0')+'"><td>'+cidH(id)+'</td><td class="nm jnm" data-dmid="'+id+'">'+esc(nm(id)||'')+'</td>'+DRMK.map(function(x){return drmCell(R,x[0])}).join('')+
      '<td class="drmc" data-dmk="pp">'+(a==null&&b==null?'<span class="xn">—</span>':'<b class="xbad" style="background:'+xCol(a)+'">'+(a==null?'沒 做':a+' 分')+'</b><span class="drmar">➜</span><b class="xbad" style="background:'+xCol(b)+'">'+(b==null?'還 沒':b+' 分')+'</b>'+(d==null?'':'<small class="'+(d>=0?'drmup':'drmdn')+'">'+(d>0?'📈 進步 '+d+' 分':d<0?'少 了 '+(-d)+' 分':'一樣')+'</small>'))+'</td>'+
      '<td>'+(last?dt(last):'<span class="xn">還 沒 做</span>')+'</td></tr>'}).join('')+'</table></div></div>'});
  if(!L.length)h+='<p class="xnote">這 段 時間 還 沒 有 '+(g===3?'三':'四')+'年級 的「我 的 夢想」成績。（寫 短文、前後測 要 老師 先 在〔👩‍🏫 夢想 老師 專區〕開放 那 一班；25 題 闖關 一直 是 公開 的。）</p>';
  return h+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dmg],[data-dmp],[data-dmid]');if(!b||TAB!=='d')return;if(b.hasAttribute('data-dmid')){person(b.getAttribute('data-dmid'));return}
  if(b.hasAttribute('data-dmg'))DRMQ.g=+b.getAttribute('data-dmg');else DRMQ.p=b.getAttribute('data-dmp');draw()});
`;
module.exports = { CSS, JS };
