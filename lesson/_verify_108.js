/* 2026-12-12 第一百零八次：單字 秒懂 頁〔🎵 音節＋重音〕量測　node lesson/_verify_108.js　只 印 失敗
   每 一頁 ✕ 3 螢幕 ✕ 6 個 字：按鈕、白 點 數 ＝ 音節 數、切開、重音 字母 變 高 變 大、ㄜ 黃色（跟 紅色 不同）、黃底 拿掉、不 超出 畫面、練一練 3 題 */
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=(process.argv[2]?process.argv.slice(2):['g4l34/teach/index.html','g3l34/teach/index.html','g4l34/index.html','g3l34/index.html']);
const SL=require('./_syl.js');
const WS=[['basketball','籃球'],['teacher','老師'],['banana',''],['engineer','工程師'],['bed','床'],['hamburgers','漢堡'],['astronaut','太空人'],['restaurant','餐廳']].filter(x=>SL.syl(x[0]));
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})}).listen(0);
  const b=await chromium.launch();let n=0;const f=[],F=m=>f.push(m);
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){const p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
    await p.goto('http://127.0.0.1:'+sv.address().port+'/'+pg);await p.waitForTimeout(500);await p.addScriptTag({url:'http://127.0.0.1:'+sv.address().port+'/lesson/_zyall.js'});const T=pg+' '+vp.width+'：';
    n++;if(!(await p.evaluate(()=>typeof window.WPOP==='function'&&!!window.SYLMAP))){F(T+'沒有 秒懂 頁／SYLMAP');await p.close();continue}
    for(const [w,z] of WS){const code=SL.syl(w).split(' '),cnt=code.filter(c=>/^\d[SyvnN]$/.test(c)).length,ny=code.filter(c=>/^\d(y|y\+)$/.test(c)).length;
      await p.evaluate(([w,z])=>{window.ZYMAP=window.ZYMAP||{};window.WPOP(w,z,'')},[w,z]);await p.waitForTimeout(300);const W=T+w+'：';
      const has=await p.evaluate(()=>{const b=document.getElementById('wpY');return !!b&&b.offsetParent!==null});n++;if(!has){F(W+'沒有〔🎵 音節＋重音〕');continue}
      await p.evaluate(()=>document.getElementById('wpY').click());
      let done=false;for(let t=0;t<120&&!done;t++){await p.waitForTimeout(150);done=await p.evaluate(()=>!!document.getElementById('wpQgo'))}
      n++;if(!done){F(W+'動畫 沒有 演完');continue}
      const r=await p.evaluate(()=>{const o=document.getElementById('wpop'),G=o.querySelector('#wpG'),Ls=[...G.querySelectorAll('.wpl[data-n]')];
        const red=Ls.filter(L=>L.classList.contains('v')&&!L.classList.contains('sy')).map(L=>getComputedStyle(L).color)[0],yel=Ls.filter(L=>L.classList.contains('sy')).map(L=>getComputedStyle(L).color)[0];
        const S=Ls.filter(L=>L.classList.contains('sS'));const tf=S.map(L=>getComputedStyle(L).transform)[0]||'';
        const bx=o.querySelector('.wpb').getBoundingClientRect(),gb=G.getBoundingClientRect(),P=o.querySelector('#wpYP').getBoundingClientRect();
        const nm=Ls.filter(L=>L.classList.contains('nm')).map(L=>getComputedStyle(L).backgroundColor);
        return {dots:G.querySelectorAll('.sdot').length,sb:G.querySelectorAll('.wpl.sb').length,S:S.length,tf,y:Ls.filter(L=>L.classList.contains('sy')).length,red,yel,nm,
          inb:gb.left>=bx.left-2&&gb.right<=bx.right+2&&bx.top>=-1&&bx.bottom<=innerHeight+1,pin:P.bottom<=innerHeight+1&&P.top>=0,chips:o.querySelectorAll('.wpyl span').length}});
      n++;if(r.dots!==cnt)F(W+'白 點 '+r.dots+' 個，應該 '+cnt);n++;if(r.sb!==cnt-1)F(W+'切開 '+r.sb+' 處，應該 '+(cnt-1));
      n++;if(r.S<1)F(W+'沒有 重音 字母 變 高');n++;if(cnt>1&&!/matrix\(1\.[12]/.test(r.tf))F(W+'重音 沒有 放大 '+r.tf);
      n++;if(r.y!==ny)F(W+'黃色 母音 '+r.y+' 個，應該 '+ny);n++;if(r.y&&r.red===r.yel)F(W+'黃色 跟 紅色 一樣');
      n++;if(r.nm.some(c=>!/rgba\(0, 0, 0, 0\)|transparent/.test(c)))F(W+'黃底 沒有 拿掉 '+r.nm);n++;if(!r.inb)F(W+'字 超出 方框／畫面');n++;if(!r.pin)F(W+'下面 的 說明 超出 畫面');
      /* 練一練：每 題 點 正確 的 */
      await p.evaluate(()=>document.getElementById('wpQgo').click());await p.waitForTimeout(200);let q=0,end=false;
      for(let t=0;t<6&&!end;t++){const st=await p.evaluate(()=>{const qq=document.querySelector('#wpYP .qq');if(!qq)return null;if(/答對/.test(qq.textContent))return {end:qq.textContent};return {q:qq.textContent,dots:document.querySelectorAll('#wpG .sdot').length}});
        if(!st){await p.waitForTimeout(300);continue}if(st.end){end=st.end;break}
        if(q===0){n++;if(st.dots)F(W+'練一練 開始 記號 沒 拿掉')}
        const ok=await p.evaluate(w=>{const B=[...document.querySelectorAll('#wpYP .qo button')];const qt=document.querySelector('#wpYP .qq').textContent;let pick=null;
          return qt},w);
        /* 找 正確 答案：用 資料 算 */
        const idx=await p.evaluate(()=>{const qt=document.querySelector('#wpYP .qq').textContent,B=[...document.querySelectorAll('#wpYP .qo button')];return {qt,opts:B.map(x=>x.innerHTML)}});
        let pick;const sIx=code.map(c=>+c[0]),st0=code.findIndex(c=>/^\d[SN]$/.test(c));
        if(/幾 個 音節/.test(idx.qt))pick=idx.opts.indexOf(String(cnt));
        else if(/重音/.test(idx.qt))pick=sIx[st0];
        else pick=idx.opts.findIndex(h=>{const m=/^(.*?)<u>/.exec(h);if(!m)return false;const pos=m[1].replace(/&amp;/g,'&').length;let acc=0,gi=-1;const G=require('./_zy.js').zy(w);for(let i=0;i<G.length;i++){if(acc===pos){gi=i;break}acc+=G[i].l.length}return gi>=0&&/y/.test(code[gi])});
        n++;if(pick==null||pick<0){F(W+'找不到 正確 選項 '+idx.qt);break}
        await p.evaluate(i=>document.querySelectorAll('#wpYP .qo button')[i].click(),pick);await p.waitForTimeout(150);
        const good=await p.evaluate(()=>!!document.querySelector('#wpYP .qo button.ok')&&!document.querySelector('#wpYP .qo button.ng'));n++;if(!good)F(W+'第 '+(q+1)+' 題 點 正確 答案 卻 不 對：'+idx.qt);
        q++;await p.waitForTimeout(2000)}
      const want=1+(cnt>1?1:0)+(ny&&code.filter(c=>/^\d[Syv]$/.test(c)).length>1?1:0);
      n++;if(!end)F(W+'練一練 沒有 結束');else{n++;if(end.indexOf(want+'／'+want)<0)F(W+'練一練 結果 '+end+' 應該 '+want+' 題 全對')}
      if(vp.width!==1920&&pg===PAGES[0]&&['basketball','hamburgers'].includes(w))await p.screenshot({path:'/tmp/claude-0/s/362732598394/scratchpad/s108_'+w+vp.width+'.png'});
      await p.evaluate(()=>document.getElementById('wpC').click());await p.waitForTimeout(100)}
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,40).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 〔🎵 音節＋重音〕：'+n+' 項，'+f.length+' 個 失敗')})();
