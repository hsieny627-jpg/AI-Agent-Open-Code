/* world1/bend.js — 《World One》世界會彎：整個世界在顯示卡上即時捲起來（圓環、小星球、螺旋、跳舞）。
   做法：所有材質畫圖以前，先把「世界座標」丟進 w1P()。離主角愈遠彎得愈多，主角站的地方永遠是正的，
   所以走路、跳、撞東西都用「沒有彎」的直線世界來算（x ＝ 往前走多遠、y ＝ 高度、z ＝ 前後）。
   這個檔要放在 three.min.js 後面、eng.js 前面。不想跟著彎的材質（天空、遠遠的背景）寫 m.userData.nb = 1。 */
(function () {
  'use strict';
  var T = THREE, W = window.W1 = window.W1 || {};
  /* 遊戲只改 W.B，每一格呼叫 W.bendUp() */
  var B = W.B = { px: 0, py: 0, ring: 0, zc: 0, tw: 0, side: 0, drop: 0, wa: 0, wk: .16, wp: 0 };
  var S = W.sh = { w1W: { value: new T.Vector4() }, w1X: { value: new T.Vector4() }, w1V: { value: new T.Vector4() }, uTm: { value: 0 }, uGy: { value: 0 }, uHr: { value: new T.Vector4(0, -99, 0, 0) }, uFg: { value: new T.Vector4(.6, .7, .8, .01) }, uSn: { value: new T.Vector3(.4, .7, .5) }, uSc: { value: new T.Vector3(1, 1, 1) }, uAm: { value: new T.Vector3(.4, .5, .6) } };
  W.bendUp = function () { S.w1W.value.set(B.px, B.py, B.ring, B.zc); S.w1X.value.set(B.tw, B.side, B.drop, 0); S.w1V.value.set(B.wa, B.wk, B.wp, 0); };

  var HD = 'uniform vec4 w1W,w1X,w1V;\n' +
    'vec3 w1P(vec3 p){float d=p.x-w1W.x;vec3 q=vec3(d,p.y-w1W.y,p.z);q.y+=w1V.x*sin(p.x*w1V.y-w1V.z)*smoothstep(1.,14.,abs(d));' +
    'if(w1X.x!=0.){float a=w1X.x*d,c=cos(a),s=sin(a);q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z);}' +
    'if(abs(w1W.w)>.0001){float t=q.z*w1W.w,r=1./w1W.w+q.y;q.z=sin(t)*r;q.y=cos(t)*r-1./w1W.w;}' +
    'if(abs(w1W.z)>.0001){float t=d*w1W.z,r=1./w1W.z+q.y;q.x=sin(t)*r;q.y=cos(t)*r-1./w1W.z;}' +
    'q.y-=w1X.z*d*d;q.z+=w1X.y*d*d;return q+vec3(w1W.x,w1W.y,0.);}\n' +
    'vec3 w1N(vec3 p,vec3 n){float d=p.x-w1W.x,a=w1X.x*d,c=cos(a),s=sin(a);n.yz=vec2(c*n.y-s*n.z,s*n.y+c*n.z);a=p.z*w1W.w;c=cos(a);s=sin(a);n.zy=vec2(n.z*c+n.y*s,-n.z*s+n.y*c);a=d*w1W.z;c=cos(a);s=sin(a);n.xy=vec2(n.x*c+n.y*s,-n.x*s+n.y*c);return n;}\n';
  var PV = 'vec4 mvPosition=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nmvPosition=instanceMatrix*mvPosition;\n#endif\nmvPosition=viewMatrix*vec4(w1P((modelMatrix*mvPosition).xyz),1.);\ngl_Position=projectionMatrix*mvPosition;\n';
  var WV = '#include <worldpos_vertex>\n#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0\nworldPosition.xyz=w1P(worldPosition.xyz);\n#endif\n';
  var NV = '#include <defaultnormal_vertex>\n{vec4 w0=vec4(position,1.);\n#ifdef USE_INSTANCING\nw0=instanceMatrix*w0;\n#endif\nw0=modelMatrix*w0;mat3 vR=mat3(viewMatrix);transformedNormal=vR*w1N(w0.xyz,transformedNormal*vR);}\n';
  W.HD = HD;
  function patch(h) {
    var v = h.vertexShader; if (v.indexOf('#include <project_vertex>') < 0 && !/modelViewMatrix\s*\*\s*(instanceMatrix\s*\*\s*)?vec4\(/.test(v) && v.indexOf('w1P(') < 0) return; /* 後製、反光用的小程式不要動 */
    h.uniforms.w1W = S.w1W; h.uniforms.w1X = S.w1X; h.uniforms.w1V = S.w1V;
    if (v.indexOf('#include <project_vertex>') >= 0) v = v.replace('#include <project_vertex>', PV).replace('#include <worldpos_vertex>', WV).replace('#include <defaultnormal_vertex>', NV);
    else v = v.replace(/modelViewMatrix\s*\*\s*(instanceMatrix\s*\*\s*)?vec4\(\s*([\w.]+)\s*,\s*1\.0?\s*\)/g, function (_, i, p) { return 'viewMatrix*vec4(w1P((modelMatrix*' + (i || '') + 'vec4(' + p + ',1.)).xyz),1.)'; });
    h.vertexShader = HD + v;
  }
  W.patch = patch;
  T.Material.prototype.onBeforeCompile = function (h) { if (!this.userData.nb) patch(h); };
  T.Material.prototype.customProgramCacheKey = function () { return (this.userData.nb ? 'n' : 'b') + (this.userData.key || '') + this.onBeforeCompile.toString().length; };

  /* 同一個公式的 JS 版：字牌、特效要知道「彎過以後在哪裡」*/
  W.bend = function (v) {
    var d = v.x - B.px, x = d, y = v.y - B.py, z = v.z, a, c, s, r, t, u;
    if (B.wa) { t = Math.min(1, Math.max(0, (Math.abs(d) - 1) / 13)); y += B.wa * Math.sin(v.x * B.wk - B.wp) * t * t * (3 - 2 * t); }
    if (B.tw) { a = B.tw * d; c = Math.cos(a); s = Math.sin(a); t = c * y - s * z; z = s * y + c * z; y = t; }
    if (Math.abs(B.zc) > 1e-4) { t = z * B.zc; r = 1 / B.zc + y; z = Math.sin(t) * r; y = Math.cos(t) * r - 1 / B.zc; }
    if (Math.abs(B.ring) > 1e-4) { t = d * B.ring; r = 1 / B.ring + y; x = Math.sin(t) * r; y = Math.cos(t) * r - 1 / B.ring; }
    y -= B.drop * d * d; z += B.side * d * d; v.x = x + B.px; v.y = y + B.py; v.z = z; return v;
  };
  /* 亂數（固定種子，每次長得一樣）、平滑雜訊 */
  W.rng = function (s) { s = (s * 7919 + 13) % 2147483647; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  var PM = new Uint8Array(512), i, R = W.rng(77), j, t; for (i = 0; i < 256; i++) PM[i] = i; for (i = 255; i > 0; i--) { j = Math.floor(R() * (i + 1)); t = PM[i]; PM[i] = PM[j]; PM[j] = t; } for (i = 0; i < 256; i++) PM[i + 256] = PM[i];
  function gr(h, x, y, z) { h &= 15; var u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
  W.n3 = function (x, y, z) { var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z; X &= 255; Y &= 255; Z &= 255; var f = function (t) { return t * t * t * (t * (t * 6 - 15) + 10); }, u = f(x), v = f(y), w = f(z), A = PM[X] + Y, AA = PM[A] + Z, AB = PM[A + 1] + Z, C = PM[X + 1] + Y, CA = PM[C] + Z, CB = PM[C + 1] + Z, L = function (t, a, b) { return a + t * (b - a); }; return L(w, L(v, L(u, gr(PM[AA], x, y, z), gr(PM[CA], x - 1, y, z)), L(u, gr(PM[AB], x, y - 1, z), gr(PM[CB], x - 1, y - 1, z))), L(v, L(u, gr(PM[AA + 1], x, y, z - 1), gr(PM[CA + 1], x - 1, y, z - 1)), L(u, gr(PM[AB + 1], x, y - 1, z - 1), gr(PM[CB + 1], x - 1, y - 1, z - 1)))); };
  W.fbm = function (x, y, z) { return W.n3(x, y, z) * .55 + W.n3(x * 2.1, y * 2.1, z * 2.1) * .28 + W.n3(x * 4.3, y * 4.3, z * 4.3) * .17; };
})();
