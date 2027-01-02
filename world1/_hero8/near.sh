# 兩位主角的近照：bash near.sh b26,b27 輸出.jpg
SP=${SP:?先設 SP＝工作資料夾的上一層}; cd $SP/hr; export HR=$SP/hr/; rm -rf shot/n
WHO=$1 DIR=$SP/hr/out/ OUT=$SP/hr/shot/n/ VIEWS="${V:-[[0,0,1.56,0.95,30,0.0,1],[0,40,1.56,0.95,30,0.1,1],[0,90,1.56,0.95,30,0.05,1],[0,180,1.50,1.1,34,0.45,1],[1,0,1.53,0.95,30,0.0,1],[1,40,1.53,0.95,30,0.1,1],[1,100,1.53,0.95,30,0.05,1],[1,150,1.48,1.1,34,0.45,1]]}" timeout 280 node view.js | grep -v "p.webp\|console"
$SP/tg/ve/bin/python - "$2" <<'PY'
import cv2,numpy as np,sys
S=__import__('os').environ['HR']+'shot/'; r=[]
for i in range(8):
    im=cv2.imread(S+'n/%d.png'%i); h,w=im.shape[:2]; t=min(h,w); im=im[(h-t)//2:(h-t)//2+t,(w-t)//2:(w-t)//2+t]; r.append(cv2.resize(im,(620,620),interpolation=cv2.INTER_AREA))
cv2.imwrite(S+sys.argv[1],np.vstack([np.hstack(r[:4]),np.hstack(r[4:])]),[1,90])
PY
