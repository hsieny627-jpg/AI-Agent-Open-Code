/* 2026-12-12 第一百零九次：〔🎵 音節＋重音〕ㄜ 正下方 黃底（老師 甲）＋〔📝 練一練〕新 單字　node lesson/_verify_109.js [頁…]　只 印 失敗
   每 頁 ✕ 3 螢幕：① teacher／banana 演完 ➜ ㄜ 字母 正下方 注音／KK／IPA 方塊 黃底（#FFD43B）深色 字、其他 母音 方塊 不 黃
   ② 練一練：原本 的 字 收起來、先 不 看 字（只 播 新 字 sy_ 語音，字 是 網站 沒 教過 的 SYPRAC）➜ ① 幾 個 音節 ② 重音 第 幾 節（選項 數 ＝ 音節 數）③ 重音節 母音 雙語 注音（4 個 不 重複）
      第 1 個 字 全部 點 對 ＝ 綠框；第 2 個 字 全部 點 錯 ＝ 紅框＋綠框 標 正確＋「正確 答案」；第 3 個 字 點 對；答完 才 公布 字＋統整（點 數、切開、重音 變高、重音 母音 正下方 注音、中文）；結束「答對 6／9」；按鈕 ≧ 56px、不 超出 畫面 */
/* 第一百五十次：PART=1/6 … 6/6 ＝ 分 6 份同時跑（一份約 1 分鐘）*/const PT=(process.env.PART||'1/1').split('/').map(Number);let CB=0;
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=(process.argv[2]?process.argv.slice(2):['g4l34/teach/index.html','g3l34/index.html','G3 - L1 + L2/unit1.html','dream/index.html']);
const PR=require('./_sylprac.js').LIST,PM={};PR.forEach(p=>PM[p[0]]=p);
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})}).listen(0);
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let n=0;const f=[],F=m=>f.push(m);const port=sv.address().port;
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){if(CB++%PT[1]!==PT[0]-1)continue;const p=await ctx.newPage(),er=[],au=[];p.on('pageerror',e=>er.push(e.message));p.on('request',r=>{const m=/\/(sy_[a-z]+)\.mp3/.exec(r.url());if(m)au.push(m[1])});
    await p.goto('http://127.0.0.1:'+port+'/'+encodeURI(pg));await p.waitForTimeout(600);await p.addScriptTag({url:'http://127.0.0.1:'+port+'/lesson/zyall.js'});const T=pg+' '+vp.width+'：';
    n++;if(!(await p.evaluate(()=>typeof window.WPOP==='function'&&!!window.SYLMAP&&(window.SYPRAC||[]).length>=30))){F(T+'沒有 秒懂 頁／SYPRAC');await p.close();continue}
    /* ① ㄜ 黃底 */
    const w0=await p.evaluate(()=>['teacher','basketball','hamburgers'].filter(w=>window.SYLMAP[w]&&/y/.test(window.SYLMAP[w]))[0]);
    await p.evaluate(w=>{window.ZYMAP=window.ZYMAP||{};window.WPOP(w,'','')},w0);await p.waitForTimeout(300);
    await p.evaluate(()=>document.getElementById('wpY').click());
    let done=false;for(let t=0;t<120&&!done;t++){await p.waitForTimeout(150);done=await p.evaluate(()=>!!document.getElementById('wpQgo'))}
    n++;if(!done){F(T+w0+' 動畫 沒有 演完');await p.close();continue}
    for(const m of ['zh','kk','ip']){await p.evaluate(m=>document.querySelector('#wpSW [data-wm="'+m+'"]').click(),m);await p.waitForTimeout(80);
      const r=await p.evaluate(m=>{const Y=[...document.querySelectorAll('#wpG .wpc.'+m+'.syc .zqt.v')].filter(x=>x.offsetParent);const O=[...document.querySelectorAll('#wpG .wpc.'+m+':not(.syc) .zqt.v')].filter(x=>x.offsetParent);
        const ny=document.querySelectorAll('#wpG .wpl.sy').length;return {ny,y:Y.map(x=>[getComputedStyle(x).backgroundColor,getComputedStyle(x).color]),o:O.map(x=>getComputedStyle(x).backgroundColor)}},m);
      n++;if(r.y.length!==r.ny||!r.ny)F(T+w0+' '+m+'：黃底 方塊 '+r.y.length+'，黃 字母 '+r.ny);
      n++;if(r.y.some(c=>c[0]!=='rgb(255, 212, 59)'||!/rgb\((\d+), (\d+), (\d+)\)/.test(c[1])||+RegExp.$1>80))F(T+w0+' '+m+'：黃底 顏色／深色 字 不對 '+JSON.stringify(r.y));
      n++;if(r.o.some(c=>c==='rgb(255, 212, 59)'))F(T+w0+' '+m+'：不是 ㄜ 的 方塊 也 黃')}
    await p.evaluate(()=>document.querySelector('#wpSW [data-wm="zh"]').click());
    /* 關掉 🎵 ➜ 黃底 沒有 了 */
    await p.evaluate(()=>document.getElementById('wpB').click());await p.waitForTimeout(150);n++;if(await p.evaluate(()=>document.querySelectorAll('#wpG .syc').length))F(T+'離開 🎵 黃底 還在');
    await p.evaluate(()=>document.getElementById('wpY').click());done=false;for(let t=0;t<120&&!done;t++){await p.waitForTimeout(150);done=await p.evaluate(()=>!!document.getElementById('wpQgo'))}
    /* ② 練一練（老師 第二次 出題 方式：先 不 看 字 ➜ ① 幾 個 音節 ② 重音 第 幾 節 ③ 重音節 母音 的 雙語 注音 ➜ 公布＋統整 動畫）*/
    await p.evaluate(()=>document.getElementById('wpQgo').click());await p.waitForTimeout(400);const seen=[];let end=null;
    for(let wi=0;wi<3;wi++){const W=T+'練一練 第 '+(wi+1)+' 字：';
      const st=await p.evaluate(()=>{const o=document.getElementById('wpop'),Wd=o.querySelector('.spw');if(!Wd)return null;return {hid:Wd.classList.contains('spm')&&!Wd.querySelector('.wpl'),gHid:getComputedStyle(o.querySelector('#wpG')).display==='none'}});
      n++;if(!st){F(W+'沒有 新 字');break}n++;if(!st.hid)F(W+'一 開始 就 看得到 字');n++;if(!st.gHid)F(W+'原本 的 字 沒 收起來');
      await p.waitForTimeout(150);const wd=(au[au.length-1]||'').replace(/^sy_/,''),P=PM[wd];n++;if(!P){F(W+'沒有 播 新 字 的 語音 '+au.slice(-2));break}
      if(seen.includes(wd)){F(W+'重複 '+wd)}seen.push(wd);const cnt=(P[1].match(/\[/g)||[]).length,right=wi!==1;
      for(let q=0;q<3;q++){let s=null;for(let t=0;t<40&&!s;t++){s=await p.evaluate(()=>{const qq=document.querySelector('#wpYP .spq .qq');const B=[...document.querySelectorAll('#wpYP .spq .qo button')];if(!qq||!B.length||B.some(b=>b.classList.contains('ok')||b.classList.contains('ng')))return null;return {qt:qq.textContent,o:B.map(x=>x.innerHTML),t:B.map(x=>x.textContent.replace(/\s+/g,''))}});if(!s)await p.waitForTimeout(150)}
        if(!s){F(W+'第 '+(q+1)+' 題 沒 出現');break}
        let k;if(/幾 個 音節/.test(s.qt))k=s.o.indexOf(String(cnt));else if(/重音（/.test(s.qt)){k=P[2];n++;if(s.o.length!==cnt)F(W+'② 選項 '+s.o.length+' ≠ '+cnt)}
        else{const z=await p.evaluate(sv=>window.SYVZ[sv].slice(0,2).join(''),P[7]);k=s.t.findIndex(x=>x===z.slice(0,1)+z.slice(1)||x===z);n++;if(new Set(s.t).size!==s.t.length||s.t.length!==4)F(W+'③ 選項 重複／不是 4 個 '+s.t)}
        n++;if(k==null||k<0){F(W+'找不到 正確 選項 '+s.qt+' '+JSON.stringify(s.t));break}
        const pick=right?k:(k+1)%s.o.length;
        const sz=await p.evaluate(i=>{const B=[...document.querySelectorAll('#wpYP .spq .qo button')];B[i].click();const r=B.map(b=>b.getBoundingClientRect());return {h:Math.min(...r.map(x=>x.height)),out:r.some(x=>x.bottom>innerHeight+1||x.right>innerWidth+1||x.left<-1)}},pick);
        n++;if(sz.h<56)F(W+'按鈕 太 小 '+sz.h);n++;if(sz.out)F(W+'按鈕 超出 畫面');
        await p.waitForTimeout(120);
        const fb=await p.evaluate(i=>{const B=[...document.querySelectorAll('#wpYP .spq .qo button')];const c=B[i];return {ok:c.classList.contains('ok'),ng:c.classList.contains('ng'),okN:B.filter(b=>b.classList.contains('ok')).length,bc:getComputedStyle(c).borderTopColor,qr:document.querySelector('#wpYP .spq .qr').textContent,letters:document.querySelectorAll('.spw .wpl').length}},pick);
        n++;if(right&&!(fb.ok&&fb.bc==='rgb(124, 240, 168)'))F(W+'答對 沒有 綠框 '+JSON.stringify(fb));
        n++;if(!right&&!(fb.ng&&fb.okN===1&&fb.bc==='rgb(255, 107, 107)'&&/正確 答案/.test(fb.qr)))F(W+'答錯 沒有 紅框＋正確 答案 '+JSON.stringify(fb));
        n++;if(fb.letters)F(W+'還沒 答完 就 公布 字');
        await p.waitForTimeout(right?2150:3350)}
      let nx=null,pkS=0;for(let t=0;t<120&&!nx;t++){await p.waitForTimeout(200);pkS+=await p.evaluate(()=>document.querySelectorAll('.spw .wpl.pk').length);nx=await p.evaluate(()=>{const b=document.getElementById('spNx');if(!b)return null;const sc=e=>{const m=getComputedStyle(e).transform;return m==='none'?1:+m.split('(')[1].split(',')[0]};const r=b.getBoundingClientRect(),Wd=document.querySelector('.spw'),wr=Wd.getBoundingClientRect(),bx=document.querySelector('#wpop .wpb').getBoundingClientRect(),zq=Wd.querySelector('.spzq.go');
        return {in:r.bottom<=innerHeight+1&&r.top>=0,h:r.height,w:[...Wd.querySelectorAll('.wpl')].map(x=>x.firstChild.textContent).join(''),dots:Wd.querySelectorAll('.sdot').length,S:Wd.querySelectorAll('.wpl.sS').length,sb:Wd.querySelectorAll('.wpl.sb').length,
          zq:zq?zq.textContent:'',zqIn:zq?(()=>{const z=zq.getBoundingClientRect();return z.left>=bx.left&&z.right<=bx.right&&z.bottom<=innerHeight})():false,wIn:wr.left>=bx.left-2&&wr.right<=bx.right+2,z:document.querySelector('#wpYP .spz').textContent,chips:document.querySelectorAll('#spL span').length,sG:[...Wd.querySelectorAll('.wpl.sS')].every(x=>x.classList.contains('sG')&&sc(x)>1.15),vS:[...Wd.querySelectorAll('.wpl.v')].every(x=>!x.classList.contains('pk')&&sc(x)<0.95),pk:Wd.querySelectorAll('.wpl.pk').length}})}
      n++;if(!nx){F(W+'公布＋統整 沒有 演完');break}
      if(nx){await p.waitForTimeout(500);const v2=await p.evaluate(()=>{const sc=e=>{const m=getComputedStyle(e).transform;return m==='none'?1:+m.split('(')[1].split(',')[0]};const Wd=document.querySelector('.spw');return {vS:[...Wd.querySelectorAll('.wpl.v')].every(x=>!x.classList.contains('pk')&&sc(x)<0.95),sG:[...Wd.querySelectorAll('.wpl.sS')].every(x=>x.classList.contains('sG')&&sc(x)>1.15)}});nx.vS=v2.vS;nx.sG=v2.sG}
      n++;if(!pkS)F(W+'第一百一十四次：唸到 母音 沒有 放大 發亮');n++;if(!nx.sG)F(W+'第一百一十四次：重音 母音 最後 沒有 大 亮');n++;if(!nx.vS||nx.pk)F(W+'第一百一十四次：非 重音 母音 最後 沒有 縮小');n++;if(nx.w!==wd)F(W+'公布 的 字 '+nx.w+' ≠ '+wd);n++;if(nx.dots!==cnt)F(W+'白 點 '+nx.dots+' ≠ '+cnt);n++;if(nx.sb!==cnt-1)F(W+'切開 '+nx.sb);n++;if(!nx.S)F(W+'重音 沒 變高');
      const zt=await p.evaluate(sv=>window.SYVZ[sv].slice(0,2).join(''),P[7]);n++;if(nx.zq.replace(/\s/g,'')!==zt)F(W+'重音 母音 注音 '+nx.zq+' ≠ '+zt);n++;if(!nx.zqIn)F(W+'注音 超出 畫面');n++;if(!nx.wIn)F(W+'字 超出 方框');
      n++;if(nx.z.indexOf(P[4])<0)F(W+'沒有 中文 '+nx.z);n++;if(nx.chips<4)F(W+'統整 說明 只有 '+nx.chips);n++;if(!nx.in||nx.h<56)F(W+'〔下一個〕超出 畫面／太 小');
      if(vp.width!==1920&&pg===PAGES[0]&&wi<2)await p.screenshot({path:'/tmp/claude-0/s/954311091769/scratchpad/s109_'+vp.width+'_'+wi+'.png'});
      await p.evaluate(()=>document.getElementById('spNx').click());await p.waitForTimeout(400)}
    end=await p.evaluate(()=>{const q=document.querySelector('#wpYP .qq');return q&&q.textContent});
    n++;if(!end||end.indexOf('答對 6／9')<0)F(T+'結束 頁 '+end);
    n++;if(!(await p.evaluate(()=>getComputedStyle(document.querySelector('#wpG')).display!=='none')))F(T+'結束 以後 原本 的 字 沒 回來');
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,40).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 第一百零九次 ㄜ 黃底＋練一練 新 單字：'+n+' 項，'+f.length+' 個 失敗')})();
