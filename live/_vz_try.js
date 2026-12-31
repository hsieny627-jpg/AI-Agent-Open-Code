/* live/_vz_try.js — 試看頁 live/pick.html 專用：不用密碼、不連雲端、不會影響學生；沒有任何學生的名字，登入的燈是假的。老師說「可以」以後，這一頁和這個檔案就不用了 */
(function(){
  H.NM={};for(var i=1;i<=28;i++)H.NM['304'+(i<10?'0':'')+i]='';for(i=1;i<=29;i++)H.NM['410'+(i<10?'0':'')+i]='';
  /* 假的登入燈：一個一個亮起來 */
  crWhoStart=function(){clearInterval(CRS.wtm);var c=H.cls,S=clsSeats(c),n=VZ.fake||(VZ.fake=0),dw=function(){var e=$('#crwho');if(!e){clearInterval(CRS.wtm);return}VZ.fake=Math.min(S.length,VZ.fake+2);var L=S.slice().sort(function(a,b){return (a*7)%31-(b*7)%31}).slice(0,VZ.fake).map(function(s){return c+(s<10?'0':'')+s});e.innerHTML=vzT(whoHTML(L,c));whoBtn('#crstart',L.length>=S.length)};dw();CRS.wtm=setInterval(dw,700)};
  crStart=function(){var m=$('#crmsg');if(m)m.innerHTML='👌 這一頁是試看。換上以後，按這裡 ➜ 全班的平板一起開始'};
  /* 選班（正式的網頁 ＝ 原本的設定頁）*/
  setDraw=function(){var h=$('#hset .in');h.innerHTML='<div id="vz" class="vztry"><div class="vzbd"><div class="vzq"><h2>⚔️ 左右對戰：新的設定頁（試看）</h2></div><p class="vzp">不會影響學生，每一頁都可以按按看</p><div class="vzg vzg2 vzbig">'+
    [['304','三年級'],['410','四年級']].map(function(x){return '<button class="vzc" data-try="'+x[0]+'"><strong>'+x[1]+'</strong><b>從這裡開始</b></button>'}).join('')+'</div></div></div>'};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-try]');if(!b)return;H.cls=b.getAttribute('data-try');CRS.cls=H.cls;CRS.set='vs';CRS.vtp='';CRS.vtg=0;CRS.vpm=null;CRS.min=0;CRS.vduo=0;VZ.on='';VZ.fake=0;crDraw();scr('hcr')});
  var q=/[?&]c=(304|410)/.exec(location.search);setDraw();scr('hset');if(q){var b=document.querySelector('[data-try="'+q[1]+'"]');if(b)b.click()}
})();
