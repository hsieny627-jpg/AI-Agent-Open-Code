/* score/_build.js — 成績紀錄（2026-10-07 對話 C）：產生兩個檔
 *   score/Code.gs        老師整份複製、貼進 Google Apps Script（＝ score/_calc.js ＋ score/_server.js）
 *   teacher/index.html   老師看板（＝ score/_teacher.js 樣板 ＋ _calc.js ＋ _xlsx.js ＋ 全部題庫）
 *   node score/_build.js
 *
 * 題庫（錯題分析要看題目和選項）2026-10-08 對話 D 起自動收：score/_sites.js 登記的每一個資料夾裡
 *   _tq_data.js（📝 複習題）、_game_data.js（遊戲）、_data.js 的 XPAGES[].rv（Review 1 頁的 📝 複習）。
 *   題組代號跟網頁送出來的一樣；三、四年級共用的（Review 1 遊戲）存成 g*r1_…，看板兩個年級都查得到。
 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SITES = require('./_sites.js').SITES;
const strip = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\nif \(typeof module !== 'undefined'\) module\.exports = \w+;\s*$/, '\n');
const CALC = strip('_calc.js'), XL = strip('_xlsx.js');
fs.writeFileSync(path.join(__dirname, 'Code.gs'),
  '/* 成績紀錄（英文句型網站：📝 複習題、遊戲、Review 1）— Google Apps Script\n' +
  ' * 本檔由 score/_build.js 產生（_calc.js ＋ _server.js），不要手改；要改就改那兩個檔再跑 node score/_build.js。\n' +
  ' * 部署步驟：score/deploy.html（大字版）。密碼放在「專案設定 ➜ 指令碼屬性」的 TEACHER_PW，不要寫在這裡。 */\n\n' +
  CALC + '\n' + fs.readFileSync(path.join(__dirname, '_server.js'), 'utf8'));

/* 2027-01-02 老師看板新版（總清單 2-16、2-17）＝ 預覽：網址有 ?new=1 才下載 teacher/board.css、board.js（改了那兩個檔要重跑這一支，版號 ?v= 才會換）；沒有 ?new=1 ＝ 現在的看板，完全一樣 */
function ZKLD() { const h = require('crypto').createHash('md5'); ['board.css', 'board.js'].forEach(f => h.update(fs.readFileSync(path.join(ROOT, 'teacher', f)))); const v = h.digest('hex').slice(0, 8);
  return '<script>if(/[?&]new=1/.test(location.search))(function(d,l,s){d.documentElement.classList.add("zkw");l=d.createElement("link");l.rel="stylesheet";l.href="board.css?v=' + v + '";d.head.appendChild(l);s=d.createElement("script");s.src="board.js?v=' + v + '";s.onerror=function(){d.documentElement.classList.remove("zkw")};d.body.appendChild(s)})(document)</scr' + 'ipt>'; }
const BANK = require('./_bank.js');
fs.mkdirSync(path.join(ROOT, 'teacher'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'teacher', 'index.html'), require('./_teacher.js')(CALC, XL, BANK).replace(/<\/body>\s*<\/html>\s*$/, () => '<script>/* 第一百四十五次：全班 成績表 的 排序 按鈕 */' + require('./_sortbar.js').js + '</scr' + 'ipt>' + ZKLD() + '</body></html>'));
/* 部署步驟的大字秒懂網頁（使用者 2026-10-07：說明看不懂、視力不佳） */
fs.writeFileSync(path.join(__dirname, 'deploy.html'), require('./_deploy_page.js')(fs.readFileSync(path.join(__dirname, 'Code.gs'), 'utf8')));
fs.writeFileSync(path.join(__dirname, 'update.html'), require('./_deploy_page.js')(fs.readFileSync(path.join(__dirname, 'Code.gs'), 'utf8'), 'update'));   /* 2026-10-09 程式更新＋貼名單 */
module.exports = BANK;
console.log('score ok  Code.gs、teacher/index.html、score/deploy.html、update.html（題組 ' + Object.keys(BANK).length + ' 組）');
/* 2026-12-13 第一百一十七次：🌟 進步之星 規則 秒懂 動畫（學生、家長；在家複習 首頁、給 家長 週報 都 連 這一頁）*/
{ const ST = require('./_star.js');
  fs.writeFileSync(path.join(__dirname, 'star.html'), `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>🌟 進步之星 規則</title><!-- 本檔由 score/_build.js 產生，不要手改。 -->
<style>html,body{margin:0;min-height:100%;background:radial-gradient(circle at 50% 30%,#2A2160,#0B0D24);font-family:system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;color:#FFE08A;font-size:clamp(22px,3vh,30px);font-weight:800}
.top a{min-height:52px;display:inline-flex;align-items:center;padding:4px 18px;border-radius:16px;border:3px solid #FFE08A;color:#FFF8E1;text-decoration:none;background:#2A2150}
${ST.CSS}</style></head><body><div class="top"><span>🌟 進步之星 怎麼 算（100% 公開）</span><a href="javascript:history.length>1?history.back():location.href='../index.html'">⬅ 回去</a></div><div id="box"></div>
<script>${ST.JS}
PSTAR.rules(document.getElementById('box'),{auto:9000,done:function(){if(history.length>1)history.back();else location.href='../index.html'}});</script></body></html>`); }

/* 2026-12-14 第一百一十八次：最認真 怎麼 算？（老師 Q-B 丙：公式 不改，做 秒懂 動畫；在家複習 首頁、給 家長、老師看板〔❓ 怎麼 算〕都 連 這一頁）*/
{ const ST = require('./_star.js'), EF = require('./_eff.js');
  fs.writeFileSync(path.join(__dirname, 'eff.html'), `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>最認真 怎麼 算</title><!-- 本檔由 score/_build.js 產生，不要手改。 -->
<style>html,body{margin:0;min-height:100%;background:radial-gradient(circle at 50% 30%,#123A4A,#0A1620);font-family:system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;color:#FFE08A;font-size:clamp(22px,3vh,30px);font-weight:800}
.top a{min-height:52px;display:inline-flex;align-items:center;padding:4px 18px;border-radius:16px;border:3px solid #FFE08A;color:#FFF8E1;text-decoration:none;background:#173040}
${ST.CSS}${EF.CSS}</style></head><body><div class="top"><span>${EF.MEDAL.replace(/class="heff"/,'class="heff efm"')} 最認真 怎麼 算（100% 公開）</span><a href="javascript:history.length>1?history.back():location.href='../index.html'">⬅ 回去</a></div><div id="box"></div>
<script>${EF.JS}
PEFF.play(document.getElementById('box'),{auto:9000,done:function(){if(history.length>1)history.back();else location.href='../index.html'}});</script></body></html>`); }
