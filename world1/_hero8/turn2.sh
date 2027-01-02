SP=${SP:?先設 SP＝工作資料夾的上一層}; cd $SP/hr; export HR=$SP/hr/; export DIR=$SP/hr/out/ ALPHA=1 NOSW=1; rm -rf shot/tn; t0=$SECONDS
for x in b26 b27 b30 b28 b29 b31; do WHO=$x TURN=36 OUT=$SP/hr/shot/tn/ CL='[["stand",10,0,{"ox":0,"cy":0.945,"dist":2.74,"fov":40}]]' W=540 H=1440 timeout 590 node card.js | grep -v 畫布; echo $x $((SECONDS-t0)) 秒; done
