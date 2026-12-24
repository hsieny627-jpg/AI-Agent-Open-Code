/* 2026-12-12 第一百零八次：單字 秒懂 頁〔🎵 音節＋重音〕量測　node lesson/_verify_108.js　只 印 失敗
   每 一頁 ✕ 3 螢幕 ✕ 6 個 字：按鈕、白 點 數 ＝ 音節 數、切開、重音 字母 變 高 變 大、ㄜ 黃色（跟 紅色 不同）、黃底 拿掉、不 超出 畫面、練一練 3 題 */
/* 第一百五十次：PART=1/6 … 6/6 ＝ 分 6 份同時跑（一份約 1 分鐘）*/const PT=(process.env.PART||'1/1').split('/').map(Number);let CB=0;
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');const R=path.join(__dirname,'..');
const PAGES=(process.argv[2]?process.argv.slice(2):['g4l34/teach/index.html','g3l34/teach/index.html','g4l34/index.html','g3l34/index.html']);
const SL=require('./_syl.js');
const WS=[['basketball','籃球'],['teacher','老師'],['banana',''],['engineer','工程師'],['bed','床'],['hamburgers','漢堡'],['astronaut','太空人'],['restaurant','餐廳']].filter(x=>SL.syl(x[0]));
(async()=>{const sv=http.createServer((q,w)=>{const u=q.url.split('?')[0];fs.readFile(path.join(R,decodeURIComponent(u)),(e,d)=>{if(e){w.writeHead(404);w.end();return}w.writeHead(200,{'content-type':/\.html$/.test(u)?'text/html':/\.js$/.test(u)?'text/javascript':/\.mp3$/.test(u)?'audio/mpeg':'application/octet-stream'});w.end(d)})}).listen(0);
  const b=await chromium.launch();let n=0;const f=[],F=m=>f.push(m);
  for(const vp of [{width:1180,height:820},{width:820,height:1180},{width:1920,height:1080}]){const ctx=await b.newContext({viewport:vp});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const pg of PAGES){if(CB++%PT[1]!==PT[0]-1)continue;const p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
    await p.goto('http://127.0.0.1:'+sv.address().port+'/'+pg);await p.waitForTimeout(500);await p.addScriptTag({url:'http://127.0.0.1:'+sv.address().port+'/lesson/zyall.js'});const T=pg+' '+vp.width+'：';
    n++;if(!(await p.evaluate(()=>typeof window.WPOP==='function'&&!!window.SYLMAP))){F(T+'沒有 秒懂 頁／SYLMAP');await p.close();continue}
    for(const [w,z] of WS){const code=SL.syl(w).split(' '),cnt=code.filter(c=>/^\d[SyvnN]$/.test(c)).length,ny=code.filter(c=>/^\d[yv]\+?$/.test(c)).length;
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
      n++;if(r.S<1)F(W+'沒有 重音 字母 變 高');n++;if(cnt>1&&!/matrix\(1\.[1-4]/.test(r.tf))F(W+'重音 沒有 放大 '+r.tf);
      n++;if(r.y!==ny)F(W+'黃色 母音 '+r.y+' 個，應該 '+ny);n++;if(r.y&&r.red===r.yel)F(W+'黃色 跟 紅色 一樣');
      n++;if(r.nm.some(c=>!/rgba\(0, 0, 0, 0\)|transparent/.test(c)))F(W+'黃底 沒有 拿掉 '+r.nm);n++;if(!r.inb)F(W+'字 超出 方框／畫面');n++;if(!r.pin)F(W+'下面 的 說明 超出 畫面');
      /* 練一練：第一百零九次 換 成 新 流程 ➜ 改 由 lesson/_verify_109.js 量（舊 的 這 段 拿掉）*/


















      if(vp.width!==1920&&pg===PAGES[0]&&['basketball','hamburgers'].includes(w))process.env.SHOT&&await p.screenshot({path:process.env.SHOT+'/s108_'+w+vp.width+'.png'});
      await p.evaluate(()=>document.getElementById('wpC').click());await p.waitForTimeout(100)}
    n++;if(er.length)F(T+'錯誤 '+er[0]);await p.close()}
   await ctx.close()}
  await b.close();sv.close();f.slice(0,40).forEach(x=>console.log('❌ '+x));console.log((f.length?'❌':'✅')+' 〔🎵 音節＋重音〕：'+n+' 項，'+f.length+' 個 失敗')})();
