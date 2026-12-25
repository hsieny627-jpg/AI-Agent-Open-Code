/* live/_first.js — 2026-12-26 第一百五十次（老師訊息 63 第 2 點）：現場任務一定先點班級，下面的按鈕才打開。
   🔒 老師訊息 65：只要圖示，不要動畫 ➜ 這一塊全部不會動。
   還沒選班級：① 的班級按鈕金色、一隻手指著它；② 上鎖，最上面三格圖示（點班級 ➜ 鎖打開 ➜ 選遊戲）。
   點到上鎖的地方 ＝ 不罵人，只換一句話「從上面開始」，① 的框變粗。選了班級 ＝ ② 馬上打開。
   老師沒選班級以前，② 裡面的按鈕、搜尋都按不下去（舊的量測 fdAll() 不上鎖）。 */
var FSX={};
FSX.HP='M37 86L37 17A10 10 0 0 1 57 17L57 60C57 49 76 50 76 62C76 52 94 54 94 67C94 58 110 60 110 72L110 104C110 128 101 136 99 146L51 146C49 136 40 128 33 118L12 92C5 82 17 71 26 79L37 90Z';
FSX.hand=function(){return '<svg viewBox="-8 -4 136 172"><path d="'+FSX.HP+'" fill="#0d1a44" stroke="#0d1a44" stroke-width="11" stroke-linejoin="round"/><path d="'+FSX.HP+'" fill="#fff"/><path d="M57 63V84M76 66V87M94 71V90" fill="none" stroke="#8a9cd2" stroke-width="4" stroke-linecap="round"/><rect x="43" y="142" width="64" height="21" rx="6" fill="#FFC93A" stroke="#0d1a44" stroke-width="5"/></svg>'};
FSX.lock=function(o){return '<svg viewBox="0 -24 120 154"><g'+(o?' transform="translate(0 -12) rotate(24 88 62)"':'')+'><path d="M32 62V42A28 28 0 0 1 88 42V62" fill="none" stroke="#0A1020" stroke-width="22" stroke-linecap="round"/><path d="M32 62V42A28 28 0 0 1 88 42V62" fill="none" stroke="#DCE6F7" stroke-width="13" stroke-linecap="round"/></g><rect x="14" y="56" width="92" height="66" rx="16" fill="#FFC93A" stroke="#0A1020" stroke-width="6"/><path d="M20 72Q20 62 30 62H90Q100 62 100 72V76H20Z" fill="#FFE9A0"/><circle cx="60" cy="84" r="9" fill="#5A3A00"/><path d="M55 86H65L68 106H52Z" fill="#5A3A00"/></svg>'};
FSX.on=function(){return !H.cls&&!(typeof fdAll==='function'&&fdAll())};
FSX.ttl=function(){return FSX.on()?'先點班級<i class="fsxd">'+FSX.hand()+'</i>':H.cls?'班級：'+esc(H.cls)+' 班 ✔':'哪一班'};
FSX.strip=function(){if(!FSX.on())return '';
  return '<div class="fsxS"><div class="fsxr"><div class="fsxf a"><div class="fsxp"><span class="fsxc">班級</span><i class="fsxh">'+FSX.hand()+'</i></div><b>點班級</b></div><i class="fsxa">➜</i>'+
    '<div class="fsxf b"><div class="fsxp">'+FSX.lock(1)+'</div><b>鎖打開</b></div><i class="fsxa">➜</i>'+
    '<div class="fsxf c"><div class="fsxp"><span class="fsxg"></span><span class="fsxg"></span><span class="fsxg"></span><i class="fsxh">'+FSX.hand()+'</i></div><b>選遊戲</b></div></div><div class="fsxt">老師好！先點班級，下面就會打開。</div></div>'};
FSX.cls=function(){return FSX.on()?' fsxL':''};
FSX.hey=function(){var s=document.querySelector('.fsx1'),m=document.querySelector('.fsxt');if(!s)return;var p=s.closest('.scr');try{if(p&&p.scrollHeight>p.clientHeight+4)p.scrollTop=0;window.scrollTo(0,0)}catch(e){}
  s.classList.add('hey');if(m){m.textContent='從上面開始：點一個班級就可以了。';m.classList.add('hey')}};
document.addEventListener('click',function(e){var t=e.target;if(FSX.on()&&t.closest&&t.closest('.fsxL')){e.preventDefault();e.stopPropagation();FSX.hey()}},true);
