/* lesson/_gx.js — 第七十三次（2026-12-06）老師 上課 版 的「卡片 上 的 按鈕＋大 視窗」
 *
 * 卡片 資料 多 寫 一欄 就 會 出現 按鈕（字卡 引擎 sentences/_build_cards.js 不用 改）：
 *   gx: [['📖 說明','the-info'], ['⚖️ 比較','the-cmp'], ['🔬 證據','the-ev'], ['🪄 縮寫 魔法','magic']]
 *     ・'magic' ＝ 這 張 比較 卡（cmp）每 一行 變 縮寫（I am ➜ I’m）；卡片 要 有 mg:[[完整, 縮寫], …]
 *     ・'qmagic' ＝ 每 一行 變 問句（He is ➜ Is he）；卡片 要 有 mg:[[直述句, 問句], …]
 *     ・其他 ＝ 大 視窗（GX[key]：一幕 一幕 出現 的 說明／比較 表／證據＋網址）
 *   gxs: { g:'all', k:'I', lb:'I' } ＝ 同 一組 的 卡 上面 多 一排〔I〕〔You〕〔He〕…（點 了 跳 到 那 一張）
 * 兩種 小 遊戲（type:'show'）：fn:'gxslot' 🎰 句型 拉霸機、fn:'gxspot' 🔍 找碴 大師
 * 英文 一律 window.say（有 預先 做好 的 語音 就 播 語音 檔）；錯 的 英文 不 唸。
 * 用法：頁面 </body> 前 塞 GX.html(資料)、CSS += GX.CSS。
 */
const CSS =
  '#card .gxabs{position:absolute;left:clamp(60px,7vw,90px);right:clamp(60px,7vw,90px);z-index:6;margin:0}' +
  '.gxbar{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:clamp(6px,1.2vh,14px) 0 0}' +
  '.gxbar button,.gxsb button{min-height:56px;padding:4px 20px;border-radius:16px;border:3px solid #FFD24A;background:#3A2A00;color:#FFE38A;font-family:inherit;font-weight:900;font-size:clamp(22px,3.2vh,30px);cursor:pointer}' +
  '.gxbar button:active,.gxsb button:active{transform:scale(.96)}' +
  '#card .subs.gxsubs{display:block}' +
  '#card .gxtb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}' +
  '#card .gxtb button{min-height:52px;padding:2px 12px;border-radius:14px;border:3px solid #5A6B7C;background:#1B2430;color:#CFE0F0;font-family:inherit;font-weight:900;font-size:clamp(20px,2.6vh,26px);cursor:pointer;white-space:nowrap}' +
  '#card .gxtb button b{font-family:Andika,"Andika New Basic",sans-serif;color:#fff}' +
  '#card .gxtb button.on{border-color:#7FD8FF;background:#0E3550;color:#fff}' +
  '#card .gxtb button[data-gx],#card .gxbar button[data-gx]{border-color:#FFD24A;background:#3A2A00;color:#FFE38A}' +
  '#card .gxtb .sj,#card .gxbar .sj{border-color:#C9A3FF;background:#2B1B4A;color:#fff}' +
  '#card .gxpn{display:none;position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:9;background:#0E1424;border:4px solid #7FD8FF;border-radius:20px;padding:10px 12px;box-shadow:0 -10px 40px rgba(0,0,0,.7);max-height:62vh;overflow:auto}' +
  '#card .gxpn.on{display:block}' +
  '#card .gxpn .gxph{font-size:clamp(20px,2.6vh,26px);font-weight:900;color:#7FD8FF;text-align:center;margin-bottom:6px}' +
  '#card .gxpn .subrow{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:4px 0}' +
  '#card .gxpn .sub{font-size:clamp(20px,2.6vh,26px)!important;min-height:52px}' +
  '#gxo .gxsj{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-top:3vh}' +
  '#gxo .gxsj button{min-height:90px;min-width:140px;padding:6px 28px;border-radius:22px;border:4px solid #C9A3FF;background:#2B1B4A;color:#fff;font-family:Andika,"Andika New Basic",inherit;font-weight:900;font-size:clamp(30px,5vh,52px);cursor:pointer}' +
  '#gxo .gxsj button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '#gxo .fqb{display:grid;gap:4px;margin-top:8px}#gxo .fqb>div{display:grid;grid-template-columns:minmax(7em,auto) 1fr 4.2em;align-items:center;gap:8px}' +
  '#gxo .fqb b{font-family:Andika,sans-serif;color:#FFE38A}#gxo .fqb i{display:block;height:16px;border-radius:8px;background:linear-gradient(90deg,#FFD24A,#FF8A3D)}#gxo .fqb em{font-style:normal;text-align:right;color:#CFE0F0}' +
  '.gxsb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 clamp(4px,1vh,10px)}' +
  '.gxsb button{border-color:#6F86A6;background:#22324A;color:#fff;min-height:52px;padding:2px 16px}.gxsb button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '#gxo{position:fixed;inset:0;z-index:90;background:rgba(6,10,28,.94);display:none;flex-direction:column;align-items:center;padding:clamp(10px,2vh,24px) clamp(10px,2vw,30px);overflow:auto}' +
  '#gxo.on{display:flex}' +
  '#gxo .gxt{font-size:clamp(30px,5vh,50px);font-weight:900;color:#FFD24A;text-align:center;margin:0 3.2em .3em}' +
  '#gxo .gxx{position:fixed;top:clamp(8px,1.6vh,18px);right:clamp(8px,1.6vw,22px);min-height:60px;min-width:60px;padding:4px 18px;border-radius:18px;border:3px solid #fff;background:#B3262E;color:#fff;font-weight:900;font-size:clamp(24px,3.4vh,32px);font-family:inherit;cursor:pointer;z-index:2}' +
  '#gxo .gxs{width:min(1500px,100%);display:flex;flex-direction:column;gap:clamp(10px,1.8vh,20px);align-items:stretch}' +
  '#gxo .gxst{background:#141B3D;border:3px solid #34406E;border-radius:22px;padding:clamp(10px,1.6vh,18px) clamp(14px,2vw,26px);font-size:clamp(24px,3.6vh,36px);color:#fff;font-weight:700;line-height:1.45;opacity:0;transform:translateY(.6em);transition:opacity .45s,transform .45s}' +
  '#gxo .gxst.in{opacity:1;transform:none}' +
  '#gxo .gxst b{color:#FFE38A}#gxo .gxst .en{font-family:Andika,"Andika New Basic",sans-serif;font-weight:900;color:#fff}#gxo .gxst .ri{color:#FF5A5A}' +
  '#gxo .gxst .big{font-size:1.5em}#gxo .gxst .sm{font-size:.78em;color:#C8D3F5;font-weight:700}' +
  '#gxo .gxst a{color:#8FD0FF;word-break:break-all;font-size:.75em}' +
  '#gxo table{border-collapse:collapse;width:100%;font-size:clamp(22px,3.2vh,32px)}#gxo td,#gxo th{border:2px solid #34406E;padding:.25em .45em;text-align:center}#gxo th{background:#22324A;color:#FFE38A}' +
  '#gxo td.y{background:rgba(255,210,74,.18)}' +
  '#gxo .gxbt{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:clamp(8px,1.6vh,18px)}' +
  '#gxo .gxbt button{min-height:60px;padding:4px 22px;border-radius:18px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-weight:900;font-size:clamp(22px,3.2vh,30px);font-family:inherit;cursor:pointer}' +
  '#gxo .gxbt button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '#gxo .gxsay{cursor:pointer;border-bottom:3px dotted #8FD0FF}' +
  /* 縮寫 魔法／問句 魔法 */
  '#gxo .gml{display:flex;align-items:flex-end;gap:.38em;font-size:clamp(34px,6vh,64px);font-weight:900;font-family:Andika,"Andika New Basic",sans-serif;color:#fff;justify-content:flex-start;min-height:1.5em;flex-wrap:nowrap;white-space:nowrap;padding-top:.35em}' +
  '#gxo .gmtop{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:center;margin-bottom:4px}#gxo .gmtop span{display:flex;gap:6px;align-items:center;font-size:clamp(20px,2.6vh,26px);font-weight:900;color:#CFE0F0}' +
  '#gxo .gmtop button{min-height:52px;padding:2px 14px;border-radius:14px;border:3px solid #5A6B7C;background:#1B2430;color:#fff;font-family:inherit;font-weight:900;font-size:clamp(20px,2.6vh,26px);cursor:pointer}#gxo .gmtop button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '#gxo .gmr{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.2em 1em;background:#141B3D;border:3px solid #34406E;border-radius:22px;padding:.2em .7em .2em clamp(48px,6vw,74px);position:relative;transition:transform .5s,box-shadow .5s,border-color .5s}' +
  '#gxo .gmr.now{border-color:#FFD24A;box-shadow:0 0 26px rgba(255,210,74,.45);transform:scale(1.025);z-index:1}' +
  '#gxo .gmr.now::before{content:"➜";position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:clamp(28px,4.4vh,44px);color:#FFD24A;font-weight:900}' +
  '#gxo .gmn{font-size:clamp(24px,3.6vh,36px);color:#FFE38A}' +
  '#gxo .gw{display:inline-flex;flex-direction:column;align-items:center;transition:transform .7s cubic-bezier(.4,1.4,.5,1),opacity .4s,color .3s,margin .5s;position:relative}' +
  '#gxo .gw .ge{display:block;line-height:1.1;transition:transform .3s,filter .3s;transform-origin:50% 90%}#gxo .gw .gz{display:block;font-family:inherit;font-size:clamp(20px,3vh,32px);color:#DCEAF7;font-weight:800;line-height:1.2;transition:transform .3s,color .3s,text-shadow .3s}' +
  '#gxo .gw.gp{margin-left:-.34em}#gxo .gw.gp .gz{width:0;display:flex;justify-content:center;overflow:visible}' +
  '#gxo .gw.spk .ge{transform:scale(1.12);filter:brightness(1.3) drop-shadow(0 0 .12em rgba(255,226,122,.9))}#gxo .gw.spk .gz{transform:scale(1.15);color:#fff;text-shadow:0 0 .4em rgba(255,226,122,.85)}' +
  '#gxo .gw.hl .ge{color:#FFE38A;text-shadow:0 0 .3em rgba(255,210,74,.8)}#gxo .gw.hl2 .ge{color:#BFE6FF}' +
  '#gxo .gw .ap0,#gxo .gw .gl{color:#FF5A5A}#gxo .gw.pull{margin-left:-.42em}#gxo .gw.gdo{animation:gxDrop .8s cubic-bezier(.3,1.7,.5,1)}' +
  '#gxo .gw.gp.flip .ge{animation:gxFlip .6s}@keyframes gxFlip{50%{transform:rotateY(90deg) scale(1.4);color:#FFD24A}}' +
  '#gxo .gw .zq{font-size:.62em}#gxo .gw .zqz{font-size:.8em!important;gap:.1em}#gxo .gml.gzon{gap:.5em}#gxo .gw.gct{margin-left:-.5em}#gxo .gml:not(.gzon) .gw.gct{margin-left:-.38em}#gxo .gw.gct .gz,#gxo .gw.gcp .gz{width:0;display:flex;justify-content:center;overflow:visible}#gxo .gw{cursor:pointer}#gxo .gmn{cursor:pointer}#gxo .gw .gsil{color:#8C92A3}' +
  '#gxo .gl{display:inline-block;transition:transform .5s,opacity .5s,max-width .5s;max-width:1em;overflow:visible}' +
  '#gxo .gl.red{transform:scale(1.6)}#gxo .gl.gone{opacity:0;max-width:0;transform:scale(.1)}' +
  '#gxo .ap{display:inline-block;color:#FF5A5A;animation:gxDrop .6s cubic-bezier(.3,1.7,.5,1)}@keyframes gxDrop{0%{transform:translateY(-1.4em) scale(1.8);opacity:0}100%{transform:none;opacity:1}}' +
  '#gxo .gmf{font-size:clamp(24px,3.8vh,40px);font-weight:900;color:#3A2600;background:linear-gradient(180deg,#FFF2A8,#FFD23F);border-radius:.6em;padding:.12em .7em;text-align:center;opacity:0;transition:opacity .5s}#gxo .gmf.on{opacity:1}' +
  /* 🎰 拉霸機 */
  /* 🔍 找碴 */
  /* 🎰 句型 拉霸機（老師 2026-12-06 第二次：三個 關鍵字 一樣 大、水平 對齊；in the 小一點、不 強調；簡潔、舒適、高 質感）*/
  '#card.gxdense .cmp .crow .line>.tk:first-child{align-items:flex-start}' +   /* 中文 比 英文 寬（It ＝ 它（牠））：第一個 字 靠 左，每 一行 第一個 字母 才 對齊 */
  /* 第七十五次：否定 not／n’t＋不 紅框（第 8 點）、not 的 o 紅（第 5 點）、Are 天藍 框／Do 橘 框（第 6 點）、最 下面 一行 前面「＝」（第 9 點）*/
  '#card .tk.ngf{box-shadow:inset 0 0 0 3px #FF5A5A;border-radius:12px}#card .tk[data-w="not"] .ri{color:#FF5A5A}' +
  '#card .tk.fra{box-shadow:inset 0 0 0 3px #7FD8FF;border-radius:12px}#card .tk.frd{box-shadow:inset 0 0 0 3px #FFB347;border-radius:12px}' +
  '#card.gxeq3 .cmp .crow:nth-child(3) .line>.tk:first-child{position:relative}' +
  '#card.gxeq3 .cmp .crow:nth-child(3) .line>.tk:first-child::before{content:"＝";position:absolute;right:100%;top:0;margin-right:.25em;font-size:clamp(30px,6vh,58px);line-height:1.2;font-weight:900;color:#FFD24A}' +
  '#card .ntf{display:inline-block;line-height:1;border-radius:.18em;box-shadow:0 0 0 .06em #FF5A5A;padding:0 .02em .04em}#card .ntf .ntr{color:#FF5A5A}#card .ntf.ntz{padding:.02em .06em}' +
  '#card .ingf{display:inline-block;line-height:1;border-radius:.2em;box-shadow:0 0 0 .05em #8FE3D0;background:rgba(143,227,208,.14);padding:0 .02em .04em}' +
  '#card.gxdense2 .cmp .cg{grid-template-columns:auto auto;grid-auto-flow:column;grid-template-rows:repeat(var(--gxr),auto);column-gap:clamp(28px,3.4vw,90px);align-items:start}' +
  '#card .cmp .crow .line>.tk:first-child:not(.wy):not(.wg):not(.wp)>.en{padding-left:.18em}' +
  '#card.gxdense .cmp .tk>.ic{display:none}#card.gxdense .cmp .cg{row-gap:clamp(2px,.6vh,8px)}' +
  '.gxsl{display:flex;flex-direction:column;align-items:center;gap:clamp(8px,1.6vh,26px);width:100%;--gf:40px}' +
  '.gxsl .rl{display:grid;column-gap:clamp(10px,1.4vw,20px);row-gap:8px;align-items:center;padding:clamp(14px,2vh,22px) clamp(14px,2vw,26px);border-radius:26px;background:#141C2E;border:2px solid #34425E;box-shadow:0 12px 40px rgba(0,0,0,.45)}' +
  '.gxsl .lb{text-align:center;font-size:clamp(18px,2.4vh,24px);font-weight:800;color:#9FB2D3;letter-spacing:.05em}' +
  '.gxsl .rw{height:calc(var(--gf) * 3.15 + max(20px, var(--gf) * .66) + max(18px, var(--gf) * .55) + 18px);overflow:hidden;border-radius:18px;background:#FFFFFF;position:relative;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06),0 4px 14px rgba(0,0,0,.25)}' +
  '.gxsl .rw:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(20,28,46,.16),transparent 22%,transparent 78%,rgba(20,28,46,.16))}' +
  '.gxsl .rs{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column}' +
  '.gxsl .rc{height:calc(var(--gf) * 3.15 + max(20px, var(--gf) * .66) + max(18px, var(--gf) * .55) + 18px);display:grid;grid-template-rows:calc(var(--gf) * 1) calc(max(20px, var(--gf) * .66) + 6px) calc(var(--gf) * 2.15) calc(max(18px, var(--gf) * .55) + 12px);align-items:center;justify-items:center;text-align:center;line-height:1.02;padding:0 4px}' +
  '.gxsl .rc s{text-decoration:none;font-family:Andika,"Andika New Basic",sans-serif;font-weight:700;font-size:max(20px,calc(var(--gf) * .66));color:#6B7489;white-space:nowrap}' +
  '.gxsl .rc em{font-style:normal;font-size:calc(var(--gf) * .9);line-height:1}' +
  '.gxsl .rc span{font-family:Andika,"Andika New Basic",sans-serif;font-weight:900;font-size:var(--gf);color:#1B2333;white-space:normal;text-wrap:balance}' +
  '.gxsl .rc i{font-style:normal;font-weight:800;font-size:max(18px,calc(var(--gf) * .55));white-space:nowrap;color:#5B6475}' +
  '.gxsl .rc.fx{padding:0 2px}.gxsl .fx span{font-size:max(18px,calc(var(--gf) * .8));color:#D5DDEC;font-weight:700;white-space:nowrap}.gxsl .fx i{color:#9FB2D3;font-size:max(18px,calc(var(--gf) * .5))}' +
  '.gxsl .gpl{min-height:clamp(50px,7vh,64px);padding:4px 44px;border-radius:999px;border:0;background:#FFD24A;color:#2A1D00;font-weight:900;font-size:clamp(24px,3.6vh,38px);font-family:inherit;cursor:pointer;box-shadow:0 6px 18px rgba(255,210,74,.35)}' +
  '.gxsl .gpl:active{transform:scale(.97)}' +
  '.gxsl .lb.k0{color:#FFB48F}.gxsl .lb.k1{color:#7FDCA3}.gxsl .lb.k2{color:#8DBBFF}.gxsl .lb.k3{color:#BFA8FF}' +
  '.gxsl .rw.k0{box-shadow:inset 0 5px 0 #F4A47C,0 4px 14px rgba(0,0,0,.25)}.gxsl .rw.k1{box-shadow:inset 0 5px 0 #5CC287,0 4px 14px rgba(0,0,0,.25)}.gxsl .rw.k2{box-shadow:inset 0 5px 0 #6EA6F2,0 4px 14px rgba(0,0,0,.25)}.gxsl .rw.k3{box-shadow:inset 0 5px 0 #A58BEA,0 4px 14px rgba(0,0,0,.25)}' +
  '.gxsl .rc em svg.flg{width:1.45em;height:.97em;vertical-align:middle;border-radius:.08em;box-shadow:0 0 0 1px rgba(0,0,0,.25)}svg.flg{width:1.3em;height:.87em;vertical-align:-.1em;border-radius:.06em;box-shadow:0 0 0 1px rgba(0,0,0,.25)}' +
  '.gxsl .gsen{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;column-gap:clamp(8px,1vw,14px);row-gap:12px;cursor:pointer;font-family:Andika,"Andika New Basic",sans-serif;font-size:clamp(30px,5vh,54px)}' +
  '.gxsl .gsw{display:inline-flex;flex-direction:column;align-items:center;transition:transform .18s ease,filter .18s ease,text-shadow .18s ease;transform-origin:50% 40%}' +
  '.gxsl .gsw .ge{font-weight:900;color:#E6ECF7;font-size:.8em;line-height:1.15;white-space:nowrap;display:inline-flex;align-items:flex-start}' +
  '.gxsl .gsw .gz,.gxsl .gky>.gz{font-style:normal;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:800;font-size:max(18px,.42em);color:#AEB8CC;margin-top:.18em;white-space:nowrap}' +
  '.gxsl .gky{display:inline-flex;flex-direction:column;align-items:center;padding:.1em .3em .14em;border-radius:.32em;border:3px solid;box-shadow:0 4px 14px rgba(0,0,0,.28)}' +
  '.gxsl .gky .gkw{display:inline-flex;gap:.28em;align-items:flex-start}.gxsl .gky .ge{color:#1B2540;font-size:1em}.gxsl .gky>.gz{color:#3D4A66;font-size:max(20px,.46em)}' +
  '.gxsl .gky.k0{background:#FFE8DA;border-color:#F4A47C}.gxsl .gky.k1{background:#DFF5E7;border-color:#5CC287}.gxsl .gky.k2{background:#DFECFF;border-color:#6EA6F2}.gxsl .gky.k3{background:#EEE6FF;border-color:#A58BEA}' +
  '.gxsl .gky .zq.dg>b{color:#0A84B8}.gxsl .gky .zq.x>b{color:#9097A6}.gxsl .gdot>b{color:inherit}' +
  '.gxsl .gsw.on{transform:scale(1.13);filter:brightness(1.12)}.gxsl .gsw.on .ge{text-shadow:0 0 .32em rgba(255,214,90,.95)}.gxsl .gky .gw.on .ge{text-shadow:0 0 .3em rgba(255,190,40,.9)}' +
  '.gxsl.zon .rw,.gxsl.zon .rc{height:calc(max(20px, var(--gf) * .66) + var(--gf) * 2.15 + 22px)}.gxsl.zon .rc{grid-template-rows:8px calc(max(20px, var(--gf) * .66) + 6px) calc(var(--gf) * 2.15) 0}.gxsl.zon .rc em,.gxsl.zon .rc i{visibility:hidden;overflow:hidden}' +
  '@media (max-height:820px){.gxsl.zon .lb{display:none}.gxsl.zon .gpl{min-height:46px;font-size:22px;padding:2px 30px}}' +
  '#card.no-zh .gxsl .gz{display:none}.gxsl .gsen .zqz{font-size:.68em;margin-top:.2em}.gxsl .gsen .zqt{min-width:1.2em}.gxsl .gsen .zq>b{padding:0 .04em}' +
  '.gxsl .gout{min-height:2.6em;text-align:center}.gxsl .gout .e{font-size:clamp(32px,5.4vh,58px);font-weight:900;color:#fff;font-family:Andika,"Andika New Basic",sans-serif;cursor:pointer}' +
  '.gxsl .gout .gzl{font-size:clamp(24px,3.6vh,36px);color:#C9D4E8;font-weight:800;margin-top:.5em}' +
  '.gxsl .gout.win{animation:gxWin .5s ease-out}@keyframes gxWin{0%{transform:translateY(.3em);opacity:0}100%{transform:none;opacity:1}}' +
  '.gxsp{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,22px);width:100%}' +
  '.gxsp .hd{font-size:clamp(26px,4vh,40px);font-weight:900;color:#fff;text-align:center}.gxsp .hd b{color:#FFD24A}' +
  '.gxsp .lv{font-size:clamp(20px,3vh,28px);color:#C8D3F5;font-weight:800}' +
  '.gxsp .wl{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center;font-size:clamp(44px,8vh,86px);font-weight:900;font-family:Andika,"Andika New Basic",sans-serif;background:#FFF8E6;color:#2A1A00;border-radius:24px;padding:.15em .6em;border:5px dashed #C9A100}' +
  '.gxsp .wl button{font:inherit;color:inherit;background:transparent;border:0;border-radius:.2em;padding:0 .08em;cursor:pointer;min-height:56px}' +
  '.gxsp .wl button.no{animation:gxNo .4s}@keyframes gxNo{0%,100%{transform:none}25%{transform:translateX(-.12em)}75%{transform:translateX(.12em)}}' +
  '.gxsp .wl button.bad{background:#E0283C;color:#fff;box-shadow:0 0 .3em rgba(224,40,60,.7)}' +
  '.gxsp .why{display:flex;flex-direction:column;gap:6px;font-size:clamp(22px,3.4vh,34px);color:#FFB3B3;font-weight:800;text-align:center;min-height:1.4em}' +
  '.gxsp .gok{font-size:clamp(40px,7vh,74px);font-weight:900;font-family:Andika,"Andika New Basic",sans-serif;color:#fff;text-align:center;opacity:0;transition:opacity .5s;cursor:pointer}' +
  '.gxsp .gok.on{opacity:1}.gxsp .gok .g{background:rgba(255,210,74,.3);box-shadow:0 0 0 4px #FFD24A,0 0 26px #FFD24A;border-radius:.2em;padding:0 .1em;color:#FFE38A}' +
  '.gxsp .okz{font-size:clamp(26px,4vh,40px);color:#DCEAF7;font-weight:800;text-align:center;min-height:1.2em}' +
  '.gxsp .st{font-size:clamp(28px,4.4vh,44px)}' +
  '.gxsp .bt{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.gxsp .bt button{min-height:60px;padding:4px 22px;border-radius:18px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-weight:900;font-size:clamp(22px,3.2vh,30px);font-family:inherit;cursor:pointer}' +
  '.gxsp .bt button.nx{background:#FFD24A;color:#3A2600;border-color:#FFD24A}';

/* 網頁 上 跑 的 程式（GXD ＝ 大 視窗 的 內容，頁面 塞 進來）*/
const JS = function (GXD) {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var T = [], clr = function () { T.forEach(clearTimeout); T = []; }, W = function (f, ms) { T.push(setTimeout(f, ms)); };
  var sy = function (t, done) { var ok = 0, fin = function () { if (ok) return; ok = 1; if (done) done(); }; try { window.say(t, null, { done: fin }); } catch (e) { fin(); } T.push(setTimeout(fin, 7000)); };
  var stop = function () { clr(); try { if (window.sayStop) sayStop(); } catch (e) {} };
  var o = document.createElement('div'); o.id = 'gxo'; document.body.appendChild(o);
  var close = function () { stop(); o.classList.remove('on'); o.innerHTML = ''; };
  o.addEventListener('click', function (e) {
    var b = e.target.closest('.gxx'); if (b) { close(); return; }
    var s = e.target.closest('[data-say]'); if (s) sy(s.getAttribute('data-say'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && o.classList.contains('on')) close(); });
  var open = function (title, inner) { stop(); o.innerHTML = '<button class="gxx" type="button">✖ 關閉</button><div class="gxt">' + title + '</div><div class="gxs" id="gxs">' + inner + '</div>'; o.classList.add('on'); o.scrollTop = 0; };

  /* 大 視窗：一幕 一幕 出現（每 一幕 有 say 就 唸）*/
  var info = function (k) {
    var d = GXD[k]; if (!d) return;
    open(d.t, d.s.map(function (x, n) { return '<div class="gxst" data-n="' + n + '">' + x.h + '</div>'; }).join('') +
      '<div class="gxbt"><button type="button" id="gxAg">🔁 再 演 一次</button></div>');
    var go = function () { stop(); var L = o.querySelectorAll('.gxst'); [].forEach.call(L, function (x) { x.classList.remove('in'); });
      var k2 = 0, nx = function () { if (k2 >= L.length) return; var el = L[k2], dd = d.s[k2++]; el.classList.add('in');
        if (dd.say) sy(dd.say, function () { W(nx, 500); }); else W(nx, dd.ms || 1300); }; W(nx, 250); };
    $('gxAg').onclick = go; go();
  };

  /* 🪄 縮寫 魔法（I am ➜ I’m）＋ ❓ 問句 魔法（He is ➜ Is he）
     第七十五次 老師 第 1、7 點：每 個 英文 字 正下方 對齊 中文；〔無〕〔雙語注音〕〔KK〕〔IPA〕可 切換；唸到 的 字 稍微 放大 發光（中文 一起）；
     唸到 的 句子 左邊 箭頭＋方框 放大 發光；縮寫 的 字母 和 ’ 紅色；語速 0.5～1.0；問句 ＝ 主詞 和 be 動詞 真的 對調（be 跳 到 最 前面、主詞 往 後 滑）*/
  var DIC = null, dic = function () { if (DIC) return DIC; DIC = {};
    (window.CARDS || []).forEach(function (c) { (Array.isArray(c.rows) ? c.rows : []).forEach(function (r) { if (Array.isArray(r)) r.forEach(function (x) {
      if (!x || typeof x.en !== 'string' || x.blank) return; var k = x.en.replace(/'/g, '’').toLowerCase(), z = String(x.zh || '').trim();
      if (z && !/^_+$/.test(z) && !(k in DIC)) DIC[k] = z; }); }); });
    return DIC; };
  var PZ = { '.': '。', '?': '？', ',': '，', '!': '！' };
  /* 一個 句子 ➜ 一格 一格（英文＋中文）：先 找 3 個 字 的 片語，再 2 個，再 1 個 */
  var cellsOf = function (s, q) { var d = dic(), ws = s.replace(/'/g, '’').match(/[A-Za-z’\-]+|[.?!,]/g) || [], out = [];
    for (var i = 0; i < ws.length;) { var hit = 0;
      if (/^[.?!,]$/.test(ws[i])) { out.push({ en: ws[i], zh: PZ[ws[i]], p: 1 }); i++; continue; }
      for (var n = 3; n >= 1 && !hit; n--) { var ph = ws.slice(i, i + n); if (ph.length < n || ph.some(function (w) { return /^[.?!,]$/.test(w); })) continue;
        var k = ph.join(' ').toLowerCase(); if (k in d) { out.push({ en: ph.join(' '), zh: d[k] }); i += n; hit = 1; } }
      if (!hit) { out.push({ en: ws[i], zh: '' }); i++; } }
    if (q) { var f = out[0]; if (f && /^(am|is|are)$/i.test(f.en)) f.zh = '';
      if (f && /^do(es)?$/i.test(f.en)) f.zh = '嗎';
      var L = out[out.length - 1]; if (L && L.en === '?' && f && !/^do(es)?$/i.test(f.en)) L.zh = '嗎？'; }
    return out; };
  var rowCells = function (r) { return r.filter(function (x) { return x && typeof x.en === 'string'; }).map(function (x) {
    var p = /^[.?!,]$/.test(x.en); return { en: x.blank ? '______' : x.en.replace(/'/g, '’'), zh: p ? (x.zh || PZ[x.en]) : (/^_+$/.test(x.zh || '') ? '' : (x.zh || '')), p: p }; }); };
  /* 縮寫：I ＋ am ➜ I’m（中文 合 在 一起）*/
  var cutCells = function (C) { var out = [], done = 0;
    C.forEach(function (x, j) { if (!done && j > 0 && /^(am|is|are)$/.test(x.en)) { var pv = out[out.length - 1];
        /* 2026-12-07 第七十八次 老師：’re、’s 自己 一格，「是」對準 它 的 正下方（主詞 那 一格 緊緊 黏 著）*/
        out[out.length - 1] = Object.assign({}, pv, { cp: 1 }); out.push({ en: '’' + x.en.slice(1), zh: x.zh, ct: 1 }); done = 1; return; }
      out.push(Object.assign({}, x)); });
    return done ? out : null; };
  var ZYW = function (w) { var Z = window.ZYMAP, M = window.ZYMD ? ZYMD() : '0'; if (!Z || M === '0') return null;
    var h = ''; for (var ws = w.split(' '), i = 0; i < ws.length; i++) { var ps = ws[i].replace(/’/g, "'").split(/(?=')/), o = '';
      for (var j = 0; j < ps.length; j++) { if (!Z[ps[j]] && !Z[ps[j].toLowerCase()]) return null; o += Z[ps[j]] || Z[ps[j].toLowerCase()]; }
      h += (i ? '<span class="zq gsp"><b>&nbsp;</b></span>' : '') + o; }
    return h; };
  /* 英文：縮寫 的 ’ 紅色；mark ＝ 完整 句子 裡 要 被 縮寫 掉 的 那 一個 字母（am 的 a、is 的 i、are 的 a）紅色 */
  var enH = function (x, mark) { var z = x.p ? null : ZYW(x.en); if (z) return z;
    if (mark) return '<span class="gl">' + esc(x.en.charAt(0)) + '</span>' + esc(x.en.slice(1)).replace(/^re$/, 'r<span class="gsil">e</span>');
    /* 老師：are、’re 的 e 灰色（不 發音）*/
    return esc(x.en).replace(/(are|’re)$/i, function (m) { return m.slice(0, -1) + '<span class="gsil">e</span>'; }).replace(/’/g, '<span class="ap0">’</span>'); };
  var cellH = function (x, n, mark) { return '<span class="gw' + (x.p ? ' gp' : '') + (x.ct ? ' gct' : '') + (x.cp ? ' gcp' : '') + '" data-n="' + n + '" data-w="' + esc(x.en) + '" data-z="' + esc(x.zh || '') + '"><span class="ge">' + enH(x, mark) + '</span><span class="gz">' + esc(x.zh || ' ') + '</span></span>'; };
  var paint = function (box, C, bi) { box.innerHTML = C.map(function (x, n) { return cellH(x, n, n === bi); }).join(''); box.classList.toggle('gzon', !!(window.ZYMD && ZYMD() !== '0')); };
  /* say 的 第 k 個 字 ➜ 第 幾 格 */
  var sayHL = function (box, C, t, done) { var map = []; C.forEach(function (x, n) { if (x.p || x.ct) return; x.en.split(' ').forEach(function () { map.push(n); }); });
    var ok = 0, fin = function () { if (ok) return; ok = 1; [].forEach.call(box.querySelectorAll('.gw.spk'), function (e) { e.classList.remove('spk'); }); if (done) done(); };
    try { window.say(t, null, { done: fin, hl: function (k) { var gi = k >= 0 ? map[k] : -1;
      [].forEach.call(box.querySelectorAll('.gw'), function (e, n) { e.classList.toggle('spk', n === gi || (n === gi + 1 && !!C[n] && !!C[n].ct)); }); } }); } catch (e) { fin(); }
    T.push(setTimeout(fin, 9000)); };
  var magic = function (c, q) {
    var R = c.mg ? c.mg.map(function (m) { var a = cellsOf(m[0]), b = cellsOf(m[1], 1); return { a: a, b: b, sa: m[0], sb: m[1], zh: m[2] || '', isDo: m[3] === 'do' }; })
      : (c.rows || []).map(function (r) { var a = rowCells(r), b = cutCells(a); return b && { a: a, b: b, sa: (window.plain ? plain(r) : a.map(function (x) { return x.en; }).join(' ')).replace(/'/g, '’'), sb: '', zh: '' }; }).filter(Boolean);
    R.forEach(function (r) { if (!r.sb) r.sb = r.b.map(function (x) { return x.p || x.ct ? x.en : ' ' + x.en; }).join('').trim(); });
    if (!R.length) return;
    var MDS = [['0', '無'], ['zh', '雙語注音'], ['kk', 'KK'], ['ip', 'IPA']], cur = window.ZYMD ? ZYMD() : '0';
    open(q ? '❓ 問句 魔法' : '🪄 縮寫 魔法',
      '<div class="gmtop"><span class="gmsw">' + MDS.map(function (m) { return '<button type="button" data-md="' + m[0] + '"' + (m[0] === cur ? ' class="on"' : '') + '>' + m[1] + '</button>'; }).join('') + '</span>' +
      '<span class="gmrt">🗣 語速 ' + ['0.5', '0.6', '0.7', '0.8', '0.9', '1'].map(function (r) { return '<button type="button" data-r="' + r + '"' + (Math.abs(parseFloat(r) - (window.RATE || .9)) < .001 ? ' class="on"' : '') + '>' + (r === '1' ? '1.0' : r) + '</button>'; }).join('') + '</span></div>' +
      R.map(function (r, n) { return '<div class="gmr" data-n="' + n + '"><span class="gmn">' + (n + 1) + '</span><div class="gml" id="gml' + n + '"></div></div>'; }).join('') +
      '<div class="gmf" id="gmf">' + (q ? '❓ am／is／are 跳 到 最 前面（主詞 往 後 退 一格）＋ 句點 . 變 問號 ?' : '🪄 am／is／are 的 第一個 字母 不見 了 ➜ 換成 紅色 的 ’') + '</div>' +
      '<div class="gxbt"><button type="button" id="gxAg">🔁 再 變 一次</button><button type="button" id="gxSl">🐢 慢慢 變</button></div>');
    var slow = 1, shown = [];   /* shown[n] ＝ 那 一行 現在 是 a（完整）還是 b（變 好 的）*/
    var bi0 = function (C) { for (var j = 0; j < C.length; j++) if (/^(am|is|are)$/i.test(C[j].en)) return j; return -1; };
    var redraw = function () { R.forEach(function (r, n) { var box = $('gml' + n); if (!box) return; var C = shown[n] === 'b' ? r.b : r.a; paint(box, C, shown[n] === 'b' || q ? -1 : bi0(C)); }); };
    o.querySelector('.gmsw').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var m = $('mdsw') && $('mdsw').querySelector('[data-md="' + b.getAttribute('data-md') + '"]');
      if (m) m.click(); [].forEach.call(this.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); redraw(); };
    o.querySelector('.gmrt').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var m = document.querySelector('#rateGrp button[data-r="' + b.getAttribute('data-r') + '"]');
      if (m) m.click(); else if (window.setRate) setRate(b.getAttribute('data-r'));
      [].forEach.call(this.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); };
    var run = function () {
      stop(); $('gmf').classList.remove('on'); shown = R.map(function () { return 'a'; }); redraw();
      var k = 0, nx = function () {
        [].forEach.call(o.querySelectorAll('.gmr'), function (x) { x.classList.remove('now'); });
        if (k >= R.length) { $('gmf').classList.add('on'); return; }
        var n = k++, r = R[n], box = $('gml' + n), row = box.parentNode;
        row.classList.add('now'); row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        var after = function () { shown[n] = 'b'; paint(box, r.b, -1); var ws = box.querySelectorAll('.gw');
          if (q) { if (ws[0]) ws[0].classList.add('hl'); if (ws.length) ws[ws.length - 1].classList.add('hl'); }
          else [].forEach.call(box.querySelectorAll('.ap0'), function (a) { a.parentNode.parentNode.classList.add('hl'); });
          sayHL(box, r.b, r.sb, function () { W(nx, 600 * slow); }); };
        sayHL(box, r.a, r.sa, function () {
          var ws = [].slice.call(box.querySelectorAll('.gw')), bi = bi0(r.a);
          if (q && r.isDo) {   /* Do 從 上面 掉 下來 到 最 前面，You 的 Y 變 小寫、. 變 ? */
            box.insertAdjacentHTML('afterbegin', cellH({ en: 'Do', zh: '嗎' }, -1).replace('class="gw"', 'class="gw hl gdo"'));
            W(after, 1700 * slow); return; }
          if (bi < 0) { W(after, 400); return; }
          if (!q) {   /* 縮寫：紅 字母 放大 ➜ 不見 ➜ 紅色 ’ 掉 下來 ➜ 兩 格 合起來 */
            var be = ws[bi], gl = be.querySelector('.gl'); ws[bi - 1].classList.add('hl'); be.classList.add('hl');
            if (gl) { W(function () { gl.classList.add('red'); }, 400 * slow); W(function () { gl.classList.add('gone'); }, 1300 * slow); }
            W(function () { be.querySelector('.ge').insertAdjacentHTML('afterbegin', '<span class="ap">’</span>'); be.classList.add('pull'); }, 1900 * slow);
            W(after, 2900 * slow);
          } else {   /* 問句：be 跳 到 最 前面（往 上 跳 一下 再 落下）、前面 的 主詞 一起 往 後 滑 */
            var be2 = ws[bi], r0 = ws[0].getBoundingClientRect(), r1 = be2.getBoundingClientRect(), gap = r1.left - ws[bi - 1].getBoundingClientRect().right;
            be2.classList.add('hl', 'jump'); for (var j = 0; j < bi; j++) ws[j].classList.add('hl2');
            W(function () { be2.style.transform = 'translate(' + (r0.left - r1.left) + 'px,-1.1em) scale(1.15)'; }, 450 * slow);
            W(function () { for (var j = 0; j < bi; j++) ws[j].style.transform = 'translateX(' + (r1.width + gap) + 'px)'; }, 800 * slow);
            W(function () { be2.style.transform = 'translate(' + (r0.left - r1.left) + 'px,0)'; }, 1300 * slow);
            W(function () { var L = ws[ws.length - 1]; if (L && L.classList.contains('gp')) L.classList.add('flip'); }, 1600 * slow);
            W(after, 2300 * slow);
          }
        });
      };
      W(nx, 300);
    };
    $('gxAg').onclick = function () { slow = 1; run(); };
    $('gxSl').onclick = function () { slow = 1.8; run(); };
    /* 2026-12-07 第七十八次 老師：點 一個 字 ＝ 那 個 字 的 秒懂 頁；點 句子（號碼 或 空白 的 地方）＝ 整句 的 秒懂 頁（lesson/_wpop.js；動畫 先 停）*/
    o.querySelector('#gxs').addEventListener('click', function (e) { if (!window.WPOP || e.target.closest('button')) return;
      var w = e.target.closest('.gw'), rw = e.target.closest('.gmr'); if (!rw) return;
      if (w && !w.classList.contains('gp')) { var en = (w.getAttribute('data-w') || '').trim(); if (!/[A-Za-z]/.test(en)) return; stop(); WPOP(en, w.getAttribute('data-z') || ''); return; }
      var n = +rw.getAttribute('data-n'), r = R[n]; if (!r) return; var C = shown[n] === 'b' ? r.b : r.a;
      stop(); WPOP(shown[n] === 'b' ? r.sb : r.sa, C.map(function (x) { return x.zh || ''; }).filter(Boolean).join(' ').replace(/ ([。？！，])/g, '$1')); });
    run();
  };

  /* 卡片 畫好 以後：加 按鈕（gx）、加 主詞 切換（gxs）*/
  var deco = function () {
    var c = window.CARDS && CARDS[window.i]; if (!c) return;
    var cd = $('card'); if (!cd || !$('cardIn')) return;
    /* 量測（2026-12-06）：比較 卡 5 行 以上（統整、替換字）縮 到 0.3～0.4 ＝ 字 太 小 ➜ 這種 卡 收起 圖示 那 一層、行 距 變 小（中文 照樣 在 字 下面）*/
    cd.classList.toggle('gxdense', c.type === 'cmp' && (c.rows || []).length >= 5);
    /* 6 行 以上、橫 的 螢幕 ＝ 分 左右 兩 欄（左 欄 先 唸），字 才 夠 大（每 一 欄 第一個 字母 對齊）*/
    cd.classList.toggle('gxeq3', !!c.eq3);   /* 第七十五次 第 9 點：最 下面 一行 最 左邊 加「＝」*/
    /* 第七十五次 老師 第 2 點：c.two2 ＝ 一定 分 左右 兩 欄（替換字 1：I／You 左半、He／She 右半）*/
    var nr = (c.rows || []).length, two = !!(c.type === 'cmp' && ((nr >= 5 && innerWidth > innerHeight * 1.1) || (c.two2 && innerWidth > innerHeight)));   /* 第七十五次：替換字 1 左右 兩半 只 在 橫 的 螢幕（直 的 iPad 會 壓到 翻頁 箭頭）*/
    /* 老師 2026-12-06（第七十五次 對話 中）：don’t、doesn’t 只要 框 出 n’t（isn’t、aren’t 一樣）；not 照舊 整個 字＋「不」紅框 */
    [].forEach.call(cd.querySelectorAll('.tk.ngf'), function (tk) { var w = (tk.getAttribute('data-w') || '').replace(/'/g, '’'); if (!/n’t$/.test(w)) return;
      tk.classList.remove('ngf'); if (window.ZYMD && ZYMD() !== '0') return; var e = tk.querySelector('.en'); if (!e || e.querySelector('.ntf')) return;
      e.innerHTML = esc(w.slice(0, -3)) + '<span class="ntf">n<span class="ntr">’</span>t</span>';
      /* 老師：中文「沒有」框「沒」（不是 ＝ 框「不」）*/ var z = tk.querySelector('.zh'); if (z && !z.querySelector('.ntf') && /^[沒不]/.test(z.textContent)) z.innerHTML = '<span class="ntf ntz">' + z.textContent.charAt(0) + '</span>' + esc(z.textContent.slice(1)); });
    /* 第 3 點：-ing 的 ing 用 舒服 的 淡 青綠 框 起來（替換字 6）*/
    if (c.ingf && (!window.ZYMD || ZYMD() === '0')) [].forEach.call(cd.querySelectorAll('.tk .en'), function (e) { var w = e.textContent; if (e.children.length || !/^[a-z]{2,}ing$/.test(w)) return; e.innerHTML = esc(w.slice(0, -3)) + '<span class="ingf">ing</span>'; });
    cd.classList.toggle('gxdense2', two); if (two) cd.style.setProperty('--gxr', Math.ceil(nr / 2));
    /* 2026-12-06 第七十三次（截圖 量到：統整 頁 句子 被 按鈕 蓋住、縮 到 0.3 倍）：
       卡片 下面 只 留 一排 按鈕 ＝〔👤 主詞〕〔🔁 換 字〕〔說明／證據…〕；替換字 按了 才 從 下面 跳 出來（選好 自己 收 起來），
       句子 才有 位置。按鈕 放 在 卡片 縮放 的 外面（卡片 縮小 時 按鈕 不 會 跟著 變小）*/
    var sb0 = cd.querySelector('.subs'), cs0 = getComputedStyle(cd);
    var subj = '';
    if (c.gxs) subj = '<button type="button" data-gxsj="1" class="sj">👤 ' + esc(c.gxs.lb) + '</button>';
    var gxb = (c.gx || []).map(function (g) { return '<button type="button" data-gx="' + esc(g[1]) + '">' + g[0] + '</button>'; }).join('');
    if (sb0) {
      var rws = [].slice.call(sb0.querySelectorAll('.subrow')), K = [];
      rws.forEach(function (r) { var b = r.querySelector('.sub'), k = b && b.getAttribute('data-k'); if (k && K.indexOf(k) < 0) K.push(k); });
      var TB = c.tabs || K.map(function (k) { return [k, '🔁 換 字' + (window.SUB && SUB[k] && SUB[k].nm ? '：' + SUB[k].nm : '')]; });
      var cur = function (k) { try { return curSlotWord(k) || ''; } catch (e) { return ''; } };
      var pn = document.createElement('div'); pn.className = 'gxpn' + (c._open ? ' on' : '');
      pn.innerHTML = '<div class="gxph">👇 點 一個 字，句子 就 換（再 點 上面 的 按鈕 ＝ 收 起來）</div>';
      rws.forEach(function (r) { var b = r.querySelector('.sub'); r.style.display = b && b.getAttribute('data-k') === c._open ? '' : 'none'; pn.appendChild(r); });
      [].forEach.call(sb0.querySelectorAll('.subsw'), function (x) { pn.insertBefore(x, pn.children[1] || null); });
      var tb = document.createElement('div'); tb.className = 'gxtb';
      tb.innerHTML = subj + TB.map(function (x) { var w = cur(x[0]);
        return '<button type="button" data-gxt="' + x[0] + '"' + (x[0] === c._open ? ' class="on"' : '') + ' title="' + esc(x[1]) + '">' + (w ? x[1].split(' ')[0] + ' <b>' + esc(w) + '</b>' : x[1]) + '</button>'; }).join('') + gxb;
      sb0.innerHTML = ''; sb0.appendChild(pn); sb0.appendChild(tb); sb0.classList.remove('many'); sb0.classList.add('gxsubs');
      try { padBottom(); } catch (e) {}
    } else if (subj || gxb) {
      var pb = parseFloat(cs0.paddingBottom) || 0;
      var bar = document.createElement('div'); bar.className = 'gxbar gxabs'; bar.innerHTML = subj + gxb;
      cd.appendChild(bar); bar.style.bottom = '10px'; cd.style.paddingBottom = (pb + bar.offsetHeight + 12) + 'px';
    }
    try { if (window.fit) fit(); if (window.placeNav) placeNav(); } catch (e) {}
    /* 量測（2026-12-06）：兩 欄 不 一定 比較 大（句子 很 長 的 時候 一 欄 反而 大）➜ 兩種 都 量，留 字 比較 大 的 那 一種 */
    if (two && !c.two2 && window.fit) try { var k2 = parseFloat(cd.getAttribute('data-k')) || 0; cd.classList.remove('gxdense2'); fit(); var k1 = parseFloat(cd.getAttribute('data-k')) || 0; if (k2 > k1) { cd.classList.add('gxdense2'); fit(); } if (window.placeNav) placeNav(); } catch (e) {}
    setPn();
  };
  /* 替換字 視窗 的 高度：從 按鈕 上面 到 卡片 上緣（也 避開 右上角〔無〕〔雙語注音〕…），太 多 ＝ 自己 捲 */
  var setPn = function () { var cd = $('card'), pn = cd && cd.querySelector('.gxpn'), tb = cd && cd.querySelector('.gxtb'); if (!pn || !tb) return;
    var top = cd.getBoundingClientRect().top + 8, md = $('mdsw'); if (md && md.getClientRects().length) top = Math.max(top, md.getBoundingClientRect().bottom + 8);
    pn.style.maxHeight = Math.max(160, tb.getBoundingClientRect().top - 8 - top) + 'px'; };
  /* 👤 換 主詞：大 視窗 裡 一排 大 按鈕 */
  var subjPick = function () { var c = CARDS[window.i]; if (!c.gxs) return;
    var G = []; CARDS.forEach(function (x, n) { if (x.gxs && x.gxs.g === c.gxs.g) G.push([n, x.gxs.lb]); });
    open('👤 換 一個 主詞', '<div class="gxsj">' + G.map(function (g) { return '<button type="button" data-gxj="' + g[0] + '"' + (g[0] === window.i ? ' class="on"' : '') + '>' + esc(g[1]) + '</button>'; }).join('') + '</div>');
  };
  if (typeof window.draw === 'function') { var d0 = window.draw; window.draw = function (d) { d0(d); deco(); }; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gx]');
    if (b) { e.stopPropagation(); var k = b.getAttribute('data-gx'), c = CARDS[window.i];
      if (k === 'magic') magic(c, 0); else if (k === 'qmagic') magic(c, 1); else info(k); return; }
    var tg = e.target.closest('[data-gxt]');
    if (tg) { e.stopPropagation(); var cc = CARDS[window.i], k2 = tg.getAttribute('data-gxt'); cc._open = cc._open === k2 ? null : k2;
      var pn = $('card').querySelector('.gxpn');
      if (pn) { pn.classList.toggle('on', !!cc._open); [].forEach.call(pn.querySelectorAll('.subrow'), function (r) { var b = r.querySelector('.sub'); r.style.display = b && b.getAttribute('data-k') === cc._open ? '' : 'none'; });
        [].forEach.call($('card').querySelectorAll('[data-gxt]'), function (b) { var on = b.getAttribute('data-gxt') === cc._open; b.classList.toggle('on', on); }); } setPn();
      return; }
    if (e.target.closest('.gxpn .sub')) { CARDS[window.i]._open = null; return; }   /* 選好 ＝ 收 起來（換字 以後 卡片 會 重畫）*/
    if (e.target.closest('[data-gxsj]')) { e.stopPropagation(); subjPick(); return; }
    var j = e.target.closest('[data-gxj]');
    if (j) { e.stopPropagation(); var n = +j.getAttribute('data-gxj'); o.classList.remove('on'); stop(); if (n !== window.i) { try { stopPlay(); sayStop(); } catch (er) {} window.i = n; window.draw(0); } }
  }, true);

  window.SHOW = window.SHOW || {};
  /* 🎰 句型 拉霸機：主詞 ✕ 動作 ✕ 房間（全部 都是 正向、好笑 的 組合）*/
  SHOW.gxslot = function (box, c, api) {
    /* 老師 2026-12-06：四種 關鍵字（人物、動作、地點、國家）字 一樣 大、水平 對齊；小字 is／in the／at／in 縮小 不 強調；
       最後 一個 字 後面 直接 句點。c.cols ＝ [{r:轉輪},{w:'is',z:'正在'}…]；地點 的 項目 第 4 格 ＝ 前面 的 小字（in the／at the／at）*/
    var R = c.reel, cols = c.cols, last = cols[cols.length - 1].r;
    /* 一格 ＝ 圖示／小字（in the、at）／關鍵字（兩個 字 以上 可以 分 兩 行）／中文 */
    var cell = function (x, r) { return '<div class="rc"><em>' + (x[2] || '') + '</em><s>' + esc(x[3] || '') + '</s><span>' + esc(x[0]) + (r === last ? '.' : '') + '</span><i>' + esc(x[1]) + '</i></div>'; };
    box.innerHTML = '<div class="gxsl"><div class="rl" style="grid-template-columns:' + cols.map(function (x) { return x.r == null ? 'auto' : 'var(--w' + x.r + ')'; }).join(' ') + '">' +
      cols.map(function (x) { return '<div class="lb' + (x.r == null ? '' : ' k' + x.r) + '">' + (x.lb || '') + '</div>'; }).join('') +
      cols.map(function (x) { return x.r == null ? '<div class="rc fx"><em></em><s></s><span>' + esc(x.w) + '</span><i>' + esc(x.z) + '</i></div>' :
        '<div class="rw k' + x.r + '"><div class="rs" id="gxr' + x.r + '">' + cell(R[x.r][0], x.r) + '</div></div>'; }).join('') +
      '</div><button class="gpl" type="button" id="gxGo">🎰 Spin!</button><div class="gout" id="gxOut"></div></div>';
    /* 字 一樣 大：先 量 每 個 轉輪 最 長 的 字（100px），再 算 整排 放得下 的 大小 */
    var root = box.firstChild, rl = root.querySelector('.rl'), ms = document.createElement('span');
    ms.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0;white-space:nowrap;font-family:Andika,"Andika New Basic",sans-serif;font-weight:900;font-size:100px';
    document.body.appendChild(ms);
    var mw = function (t) { ms.textContent = t; return ms.offsetWidth; };
    /* 最 好 的 兩 行 切法（Winnie the ／ Pooh）＝ 比較 寬 的 那 一行 最 窄 */
    var best = function (t) { var w = t.split(' '), b = mw(t); for (var k = 1; k < w.length; k++) b = Math.min(b, Math.max(mw(w.slice(0, k).join(' ')), mw(w.slice(k).join(' ')))); return b; };
    var W = R.map(function (L, r) { var m = 1; L.forEach(function (x) { m = Math.max(m, best(x[0] + (r === last ? '.' : ''))); }); return m; });
    var F = cols.filter(function (x) { return x.r == null; }).reduce(function (a, x) { return a + mw(x.w) * .8; }, 0);
    /* 轉輪 裡 的 中文（英格蘭（英國））也 要 放得下 */
    ms.style.fontFamily = '"Noto Sans TC","Microsoft JhengHei",sans-serif'; ms.style.fontWeight = '800';
    var Z = R.map(function (L) { var m = 1; L.forEach(function (x) { m = Math.max(m, mw(x[1])); }); return m; });
    ms.remove();
    var cs = getComputedStyle(rl), gap = parseFloat(cs.columnGap) || 14, pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    /* 不 壓到 左右 翻頁 箭頭：整個 拉霸機 只 用 兩個 箭頭 中間 的 寬度 */
    var nv = [].map.call(document.querySelectorAll('.nav'), function (n) { return n.getBoundingClientRect(); }).filter(function (r) { return r.width; }).sort(function (a, b) { return a.left - b.left; });
    var cdw = ($('card') || box).clientWidth, inner = nv.length >= 2 ? Math.floor(nv[nv.length - 1].left - nv[0].right - 16) : Math.max(box.clientWidth, cdw - Math.min(180, cdw * .16));
    /* 大 螢幕 的 翻頁 箭頭 在 卡片 外面 ➜ 也 不 可以 超過 卡片 本身 的 寬度 */
    var cdc = $('card') ? getComputedStyle($('card')) : null; if (cdc) inner = Math.min(inner, Math.floor(cdw - parseFloat(cdc.paddingLeft) - parseFloat(cdc.paddingRight) - 8));
    root.style.maxWidth = inner + 'px'; root.style.marginLeft = root.style.marginRight = 'auto';
    /* 老師的電腦（很矮的畫面）：〔🎰 Spin!〕在轉輪右邊（lesson/_tch175.js），轉輪少一塊寬度 */
    var LOW = innerHeight <= 640 && innerWidth > innerHeight, gpb = root.querySelector('.gpl');
    var avail = inner - pad - gap * (cols.length - 1) - 26 * R.length - 8 - (LOW && gpb ? gpb.offsetWidth + 22 : 0);
    var rw = function (r, g) { return Math.max(W[r] * g / 100, Z[r] * Math.max(18, g * .55) / 100); };
    var tot = function (g) { return R.reduce(function (a, L, r) { return a + rw(r, g); }, 0) + F * g / 100; };
    var gf = LOW ? 44 : Math.min(60, Math.round(innerHeight * .052)); while (gf > 18 && tot(gf) > avail) gf--;   /* 直 的 iPad（820 寬）：20px 還是 壓到 翻頁 箭頭 ➜ 可以 到 18 */
    var setG = function (g) { gf = g; root.style.setProperty('--gf', g + 'px'); W.forEach(function (w, r) { rl.style.setProperty('--w' + r, Math.ceil(rw(r, g) + 26) + 'px'); }); };
    setG(gf);
    /* 高度 不夠（句子＋注音 也 要 放得下）：先 縮 句子（最 小 28px）、再 縮 轉輪（最 小 24px）；只 縮 不 放，整頁 不 被 切掉、不 蓋到 右上角 按鈕 */
    var gf0 = gf;
    /* 轉輪 換 大小 以後，停 在 最後 一格（不 歪）*/
    var snap = function () { R.forEach(function (L, n) { var rs = $('gxr' + n); if (!rs) return; var m = rs.children.length; rs.style.transition = 'none'; rs.style.transform = 'translateY(-' + (100 * (m - 1) / m).toFixed(4) + '%)'; }); };   /* 2026-12-28：停的位置用「自己高度的幾 %」算。以前用畫面上量到的高度，矮畫面（老師的電腦）整張卡縮小過 ➜ 轉輪停的字跟句子不一樣 */
    /* reel ＝ 可以 改 轉輪 大小（一 開始、換〔雙語注音〕〔KK〕〔IPA〕的 時候）；拉 完 只 縮 句子 */
    var vfit = function (sen, reel) { var cd = $('card'), ci = $('cardIn'); if (!cd || !ci) return;
      var need = function () { var cs = getComputedStyle(cd); return ci.scrollHeight - (cd.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)); };
      if (reel && gf !== gf0) setG(gf0);
      if (reel) root.classList.toggle('zon', (window.ZYMD ? ZYMD() : '0') !== '0');
      var fs = sen ? parseFloat(sen.style.fontSize) : 0, on = (window.ZYMD ? ZYMD() : '0') !== '0', min = on ? 34 : 26;
      while (need() > 0) { if (sen && fs > min) { fs -= 2; sen.style.fontSize = fs + 'px'; } else if (reel && gf > (on ? 16 : 24)) { setG(gf - 2); } else if (sen && fs > 20) { min = 20; } else break; }
      /* 量 的 時候 版面 還 在 動（右上角 按鈕 剛 換）＝ 縮 過頭 ➜ 再 放大 回去（轉輪 先、句子 後，放得下 為止）*/
      var ok = function () { if (need() > 0) return false; if (!sen) return true; var a = sen.children; return !a.length || a[a.length - 1].offsetTop - a[0].offsetTop < (on ? a[0].offsetHeight * 1.3 : 8); };
      var top = LOW ? 54 : Math.min(54, Math.max(30, Math.round(innerHeight * .05)));
      var gR = function () { if (reel) while (gf < gf0) { setG(gf + 2); if (!ok()) { setG(gf - 2); break; } } };
      var gS = function () { if (sen) while (fs < top) { fs += 2; sen.style.fontSize = fs + 'px'; if (!ok()) { fs -= 2; sen.style.fontSize = fs + 'px'; break; } } };
      /* 第七十六次 老師 2(3)：開 了 注音／KK／IPA ＝ 先 把 句子（和 下面 的 注音）放大，轉輪 小 一點 沒關係 */
      if (on) { gS(); gR(); } else { gR(); gS(); }
      if (reel) snap(); };
    /* 老師 2026-12-06 第 4～6 點：造 出來 的 句子 每 一個 英文 字 正下方 ＝ 中文（下面〔中文〕切換）＋〔無〕〔雙語注音〕〔KK〕〔IPA〕（右上角）；
       四種 關鍵字 ＝ 不同 顏色 的 框（跟 上面 轉輪 同 色）；唸 到 哪 一個 字，那 個 字 稍微 放大、稍微 發光 */
    var LAST = null, out0 = $('gxOut');
    var zyh = function (w) { var Z = window.ZYMAP || {}, md = window.ZYMD ? ZYMD() : '0';
      if (md === '0') return esc(w);
      var hs = w.split('-').map(function (x) { return Z[x] || Z[x.toLowerCase()] || null; });
      return hs.some(function (h) { return !h; }) ? esc(w) : hs.join('<span class="zq"><b>-</b></span>'); };
    var paint = function (reel) {
      if (!LAST) return; var P = LAST.P, n = 0, h = '', dot = '<span class="zq gdot"><b>.</b></span>';
      var col = function (w, z, isLast) { var md = window.ZYMD ? ZYMD() : '0';
        return '<span class="gsw" data-i="' + (n++) + '" data-w="' + esc(w) + '" data-z="' + esc(z == null ? '' : z) + '"><b class="ge">' + zyh(w) + (isLast ? (md === '0' ? '.' : dot) : '') + '</b>' + (z != null ? '<i class="gz">' + esc(z) + '</i>' : '') + '</span>'; };
      cols.forEach(function (x, ci) {
        var isLast = ci === cols.length - 1;
        if (x.r == null) { h += col(x.w, x.z, isLast); return; }
        var p = P[x.r], pre = p[3] ? p[3].split(' ') : [], pz = p[4] || [];
        pre.forEach(function (w, k) { h += col(w, pz[k] || '', false); });
        var ws = p[0].split(' ');
        h += '<span class="gky k' + x.r + '" data-r="' + x.r + '"><span class="gkw">' + ws.map(function (w, k) { return col(w, null, isLast && k === ws.length - 1); }).join('') + '</span><i class="gz">' + esc(p[1]) + '</i></span>';
      });
      out0.innerHTML = '<div class="gsen" data-tts="' + esc(LAST.en) + '">' + h + '</div><div class="gzl full">' + esc(LAST.zh) + '</div>';
      /* 第七十六次 老師 2(2)：點 句子 的 一個 字 ＝ 唸 那 個 字＋打開 那 個 字 的 秒懂 頁（lesson/_wpop.js）；點 字 和 字 中間 ＝ 唸 整句 */
      out0.firstChild.onclick = function (e) { var t = e.target, g = t.closest && t.closest('.gky'), s = t.closest && t.closest('.gsw');
        if (g) { var p = LAST.P[+g.getAttribute('data-r')]; if (window.WPOP) WPOP(p[0], p[1], p[2] || ''); else window.say(p[0]); return; }
        if (s) { if (window.WPOP) WPOP(s.getAttribute('data-w'), s.getAttribute('data-z'), ''); else window.say(s.getAttribute('data-w')); return; }
        read(); };
      /* 句子 一定 一行：太 寬 就 一點 一點 縮小（最 小 22px）*/
      var sen = out0.firstChild, fs = LOW ? 54 : Math.min(54, Math.max(30, Math.round(innerHeight * .05)));
      /* 開 了 注音／KK／IPA：字 比較 寬 ➜ 可以 排 兩 行（字 不 可以 太 小）*/
      var md0 = (window.ZYMD ? ZYMD() : '0') === '0', lim = md0 ? 8 : sen.firstChild.offsetHeight * 1.3;
      var one = function () { var a = sen.children; return !a.length || a[a.length - 1].offsetTop - a[0].offsetTop < lim; };
      sen.style.fontSize = fs + 'px'; while (!one() && fs > (md0 ? 22 : 28)) { fs -= 2; sen.style.fontSize = fs + 'px'; lim = md0 ? 8 : sen.firstChild.offsetHeight * 1.3; }
      vfit(sen, reel); if (reel) setTimeout(function () { if (document.body.contains(sen)) vfit(sen, 0); }, 120);
    };
    var hl = function (k) { [].forEach.call(out0.querySelectorAll('.gsw'), function (g) { g.classList.toggle('on', +g.getAttribute('data-i') === k); }); };
    /* 2026-12-06 第七十四次 老師 6：拉霸機 的 聲音 像 機器人（2 萬 多 句 只能 用 平板 聲音）＋ 亮 的 字 跟 聲音 對不上 ➜
       一句 ＝ 四 段 先 做好 的 美式 語音（Pikachu is｜reading｜in the kitchen｜in Japan，g4l34/teach/_build.js 做），一段 一段 接 著 唸；
       每 一段 自己 算 亮 字 ＝ 亮 的 字 跟 聲音 同步。有 一段 沒有 語音檔 ＝ 照舊 整句 用 平板 聲音 */
    var chunks = function () { if (!LAST) return null; var P = LAST.P, A = []; cols.forEach(function (x, ci) { if (x.r == null) { if (A.length && ci > 0 && cols[ci - 1].r != null && x.w === 'is') A[A.length - 1] += ' is'; else A.push(x.w); return; } var p = P[x.r]; A.push((p[3] ? p[3] + ' ' : '') + p[0]); });
      /* 國家 那 一段 前面 的 in 跟 國家 一起 唸（in Japan）*/
      var B = []; A.forEach(function (t) { if (B.length && /^(in|at)$/.test(B[B.length - 1])) B[B.length - 1] += ' ' + t; else B.push(t); });
      return window.AUD && typeof akey === 'function' && B.every(function (t) { return AUD[akey(t)]; }) ? B : null; };
    var read = function (done) { if (!LAST) return; var ok = 0, fin = function () { if (ok) return; ok = 1; hl(-1); if (done) done(); };
      var C = chunks();
      if (C) { var k = 0, base = 0; (function nx() { if (ok) return; if (k >= C.length) { fin(); return; } var t = C[k++], b0 = base; base += t.split(' ').length;
          try { window.say(t, null, { hl: function (j) { if (j >= 0) hl(b0 + j); }, done: nx }); } catch (e) { fin(); } })(); api.T(fin, 12000); return; }
      try { window.say(LAST.en, null, { hl: hl, done: fin }); } catch (e) { fin(); } api.T(fin, 9000); };
    /* 右上角 換〔雙語注音〕〔KK〕〔IPA〕＝ 句子 馬上 重畫 */
    if (window.MutationObserver) { var mo = new MutationObserver(function () { if (!document.body.contains(out0)) { mo.disconnect(); return; } var md = window.ZYMD ? ZYMD() : '0'; if (md !== mo._m) { mo._m = md; paint(1); } }); mo._m = window.ZYMD ? ZYMD() : '0'; mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); }
    /* 第七十六次：上一次 拉 出來 的 句子 記 在 卡片 上（〔🔊 唸 一次〕〔自動 播放〕會 重 畫 這 一張，句子 不 可以 變 回 第一 句）*/
    LAST = (function () { var P = c._P || R.map(function (L) { return L[0]; }); return { P: P, en: cols.map(function (x) { if (x.r == null) return x.w; var p = P[x.r]; return (p[3] ? p[3] + ' ' : '') + p[0]; }).join(' ') + '.', zh: c.zh ? c.zh(P) : P[0][1] + ' 正在 ' + P[3][1] + ' 的 ' + P[2][1] + ' ' + P[1][1] + '。' }; })();
    /* 第七十六次 老師 2(1)：按〔🔊 唸 一次〕〔▶ 自動 播放〕＝ 字卡 引擎 帶 著 c._done 重 畫 這 一張 ➜ 畫好 就 唸 拉 出來 的 句子（唸完 才 接 下一張）*/
    /* 字卡 引擎 的 c._restart 只 有〔唸〕會 叫（sayCard）➜ 包 一層 記 下來：重 畫 完 就 唸（〔🔊 唸 1 次〕沒有 done 也 要 唸）*/
    if (c._restart && !c._restart.__gx) { var r0 = c._restart; c._restart = function () { c.__rd = 1; r0(); }; c._restart.__gx = 1; }
    var rd = c.__rd, dn = c._done; c.__rd = 0; c._done = null;
    setTimeout(function () { paint(1); if (rd) setTimeout(function () { read(dn || null); }, 80); }, 0);
    var busy = 0;
    /* 卡片 被 點 ＝「一次 出現 一個 字」會 清掉 計時（拉霸機 停 住）➜ 遊戲 裡 的 點 不 往 外 傳 */
    root.addEventListener('click', function (e) { e.stopPropagation(); });
    /* 2026-12-06 第七十四次 老師 6：點 拉霸機 外框（四個 轉輪 那 一塊）＝ 四個 關鍵字 全部 換 成 另外 四個（跟〔🎰 Spin!〕一樣）*/
    rl.addEventListener('click', function () { $('gxGo').click(); }); rl.style.cursor = 'pointer';
    $('gxGo').onclick = function () {
      if (busy) return; busy = 1; try { sayStop(); } catch (e) {}
      var prevP = LAST ? LAST.P : [], pick = R.map(function (L, n) { var k, g = 0; do { k = Math.floor(Math.random() * L.length); } while (L.length > 1 && L[k] === prevP[n] && ++g < 20); return k; });   /* 四個 都 換 成 不一樣 的 */
      var out = $('gxOut'); out.style.visibility = 'hidden'; out.classList.remove('win');
      R.forEach(function (L, n) {
        var rs = $('gxr' + n), m = 12 + n * 5, seq = '';
        for (var k = 0; k < 12 + n * 5; k++) seq += cell(L[Math.floor(Math.random() * L.length)], n);
        seq += cell(L[pick[n]], n); rs.style.transition = 'none'; rs.style.transform = 'none'; rs.innerHTML = seq; void rs.offsetWidth;
        rs.style.transition = 'transform ' + (1.1 + n * .45) + 's cubic-bezier(.2,.7,.2,1)'; rs.style.transform = 'translateY(-' + (100 * m / (m + 1)).toFixed(4) + '%)';
      });
      api.T(function () {
        var P = R.map(function (L, n) { return L[pick[n]]; });
        var en = cols.map(function (x) { if (x.r == null) return x.w; var p = P[x.r]; return (p[3] ? p[3] + ' ' : '') + p[0]; }).join(' ') + '.';
        /* 中文：誰 正在 哪一國 的 哪裡 做 什麼（皮卡丘 正在 日本 的 廚房 讀書。）*/
        var zh = c.zh ? c.zh(P) : P[0][1] + ' 正在 ' + P[3][1] + ' 的 ' + P[2][1] + ' ' + P[1][1] + '。';
        LAST = { P: P, en: en, zh: zh }; c._P = P; paint(); out.style.visibility = ''; out.classList.add('win');
        read(function () { busy = 0; }); api.T(function () { busy = 0; }, 6000);
      }, 2700);
    };
  };

  /* 🔍 找碴 大師：點 錯 的 字（錯 的 英文 不 唸）➜ 全部 找到 ➜ 紅底 ＝ 錯、金色 ＝ 對 的 地方，唸 對 的 句子 */
  SHOW.gxspot = function (box, c, api) {
    var R = c.rounds, k = c._k || 0, r = R[k], found = {}, need = r.err.length, star = c._st || 0;
    box.innerHTML = '<div class="gxsp"><div class="lv">第 ' + (k + 1) + ' ／ ' + R.length + ' 關　⭐ ' + star + '</div>' +
      '<div class="hd">🔍 這 句 有 <b>' + need + '</b> 個 地方 錯 了，點 點看！</div>' +
      '<div class="wl" id="gxW">' + r.w.map(function (w, n) { return '<button type="button" data-n="' + n + '">' + esc(w) + '</button>'; }).join('') + '</div>' +
      '<div class="why" id="gxWhy"></div><div class="gok" id="gxOk"></div><div class="okz" id="gxOz"></div>' +
      '<div class="bt"><button type="button" id="gxH">💡 提示</button><button type="button" class="nx" id="gxN" style="display:none">➡ 下一關</button></div></div>';
    /* 2026-12-06 第七十六次（量測 抓到 的 明顯 錯誤）：iPad 橫放、教室 螢幕 找到 以後〔➡ 下一關〕被 切掉 一半 ➜ 放不下 就 整塊 等比 縮小 */
    var fitS = function () { var cd = document.getElementById('card'), g = box.firstChild, z = 1; if (!cd || !g) return; g.style.zoom = 1;
      while (z > .5 && (cd.scrollHeight > cd.clientHeight + 2 || cd.scrollWidth > cd.clientWidth + 2)) { z -= .04; g.style.zoom = z; } };
    var fin = function () {
      $('gxH').style.display = 'none';
      var ok = $('gxOk'); ok.innerHTML = '✅ ' + r.ok.map(function (w, n) { return r.g.indexOf(n) >= 0 ? '<span class="g">' + esc(w) + '</span>' : esc(w); }).join(' ');
      ok.setAttribute('data-say', r.ok.join(' ')); ok.classList.add('on'); $('gxOz').textContent = r.zh;
      $('gxN').style.display = ''; fitS(); sy(r.ok.join(' '));
    };
    var hit = function (n) {
      if (found[n]) return;
      var b = box.querySelector('#gxW [data-n="' + n + '"]'), e = r.err.filter(function (x) { return x[0] === n; })[0];
      if (!e) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; }
      found[n] = 1; b.classList.add('bad'); $('gxWhy').insertAdjacentHTML('beforeend', '<div>❌ ' + esc(e[1]) + '</div>'); fitS();
      if (Object.keys(found).length === need) { c._st = (c._st || 0) + 1; box.querySelector('.lv').innerHTML = '第 ' + (k + 1) + ' ／ ' + R.length + ' 關　⭐ ' + c._st; api.T(fin, 500); }
    };
    box.firstChild.addEventListener('click', function (e) { e.stopPropagation(); }); fitS();
    box.querySelector('#gxW').onclick = function (e) { var b = e.target.closest('[data-n]'); if (b) hit(+b.getAttribute('data-n')); };
    $('gxH').onclick = function () { var e = r.err.filter(function (x) { return !found[x[0]]; })[0]; if (!e) return; var b = box.querySelector('#gxW [data-n="' + e[0] + '"]'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); b.style.outline = '4px solid #FFD24A'; };
    $('gxN').onclick = function () { c._k = (k + 1) % R.length; if (window.sayStop) sayStop(); c._restart(); };
  };
};
/* 2026-12-06 第七十六次（量測 抓到）：網址 直接 開 到 找碴／拉霸機 那 一頁（#t6）＝ 字卡 先 畫、這 段 程式 後 載入 ➜ 空白 一張 ＝ 載入 後 重 畫 一次 */
module.exports = { CSS, html: d => '<script>/* 🪄 lesson/_gx.js */\n(' + JS.toString() + ')(' + JSON.stringify(d).replace(/</g, '\\u003c') + ');try{if(typeof CARDS!=="undefined"&&CARDS[i]&&CARDS[i].type==="show"&&SHOW[CARDS[i].fn])draw(0)}catch(e){}</script>' };
