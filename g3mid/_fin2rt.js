/* g3mid/_fin2rt.js — 期末 25 題〔新版〕題庫 解密（三、四年級、現場任務 大螢幕、老師 專用 頁 共用；計畫 第十三節）。只寫 ES5（iPad iOS 14）。
   F2.dec(鑰匙, 加密檔) ➜ Promise(題庫)；F2.pass(通關密語, 加密檔) ➜ 算出 鑰匙（PBKDF2 60 萬 次，約 1 秒）＋ 解開 驗證 ＋ 存在 這台 電腦（存 鑰匙，不 存 密語）；F2.saved() ＝ 這台 電腦 存 的 鑰匙 */
var F2=(function(){
  function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
  function u64(a){var u=new Uint8Array(a),s='';for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)}
  function ok(){return !!(window.crypto&&crypto.subtle)}
  function dec(k,E){E=E||window.FIN2E;if(!ok()||!E||!k)return Promise.reject(0);
    return crypto.subtle.importKey('raw',b64(k),{name:'AES-GCM'},false,['decrypt']).then(function(K){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(E.iv)},K,b64(E.d))}).then(function(b){return JSON.parse(new TextDecoder().decode(b))})}
  function derive(p,E){E=E||window.FIN2E;return crypto.subtle.importKey('raw',new TextEncoder().encode(String(p).trim()),{name:'PBKDF2'},false,['deriveBits']).then(function(K){return crypto.subtle.deriveBits({name:'PBKDF2',salt:b64(E.s),iterations:E.n,hash:'SHA-256'},K,256)}).then(u64)}
  function saved(){try{return localStorage.getItem('f2key')||''}catch(e){return ''}}
  function pass(p,E){return derive(p,E).then(function(k){return dec(k,E).then(function(B){try{localStorage.setItem('f2key',k)}catch(e){}return {k:k,B:B}})})}
  return {dec:dec,derive:derive,saved:saved,pass:pass,ok:ok}})();
