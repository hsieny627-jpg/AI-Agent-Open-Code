SP=${SP:?先設 SP＝工作資料夾的上一層}; cd $SP/hr; export HR=$SP/hr/; export DIR=$SP/hr/out/ ALPHA=1; rm -rf shot/k shot/tn
A='{"R":[[-0.40,1.08,0.22],[-0.22,0.97,0.05]]}'
P0='["hero",20,24,{"ox":-0.16,"cy":1.03,"dist":3.15,"fov":40},'$A']'
P2='["hero",20,-20,{"ox":-0.13,"cy":1.03,"dist":3.15,"fov":40},{"R":[[-0.24,1.36,0.16],[-0.42,0.42,-0.80]]}]'
P3='["hero",20,-25,{"ox":-0.10,"cy":1.03,"dist":3.15,"fov":40},'$A']'
P1='["gd",10,20,{"ox":-0.13,"cy":1.00,"dist":3.15,"fov":40},{"R":[[-0.36,1.14,0.34],[-0.42,0.87,0.25]]}]'
P7='["ready",60,-15,{"ox":-0.10,"cy":1.00,"dist":3.15,"fov":40},{"R":[[-0.44,1.16,0.18],[-0.30,0.95,-0.05]],"L":[[0.30,1.02,0.10],[0,-1,0]]}]'
t0=$SECONDS
for x in "b26|$P0" "b27|$P2" "b30|$P3" "b28|$P1" "b29|$P0" "b31|$P7"; do WHO=${x%%|*} OUT=$SP/hr/shot/k/ CL="[${x#*|}]" W=900 H=1600 timeout 280 node card.js | grep -v 畫布; done; echo 卡片 $((SECONDS-t0)) 秒
for x in b26 b27 b30 b28 b29 b31; do WHO=$x TURN=36 OUT=$SP/hr/shot/tn/ CL='[["hero",20,0,{"ox":0,"cy":1.03,"dist":3.3,"fov":40},'$A']]' W=640 H=1160 timeout 590 node card.js | grep -v 畫布; echo $x $((SECONDS-t0)) 秒; done
