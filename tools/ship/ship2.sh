#!/bin/bash
# 第 2 段：放進正式版、檢查、推 main、背景比對線上檔案。用法：FIN2P=… bash ship2.sh 網頁1 網頁2…
S=${SP:?先設定 SP（這個對話的暫存資料夾）}; BR=$(git -C /home/user/AI-Agent-Open-Code rev-parse --abbrev-ref HEAD); cd $S/wtm || exit 1; B=$(git rev-parse HEAD)
# 刪掉的檔（只刪 plist.txt 裡有列的）跟新的、改的分開處理：checkout 找不到已經刪掉的檔會整個停住（2027-01-02）
git -c core.quotepath=off diff --name-only --diff-filter=D HEAD FETCH_HEAD | grep -xFf ../w7/plist.txt > ../w7/del.txt; grep -vxFf ../w7/del.txt ../w7/plist.txt > ../w7/plist_a.txt; [ -s ../w7/del.txt ] || cp ../w7/plist.txt ../w7/plist_a.txt
[ -s ../w7/del.txt ] && { echo "刪掉 $(wc -l < ../w7/del.txt) 個檔"; xargs -d '\n' git rm -q --ignore-unmatch -- < ../w7/del.txt || exit 1; }
git -c core.quotepath=off checkout FETCH_HEAD --pathspec-from-file=../w7/plist_a.txt || exit 1
node tools/link_check.js | tail -n 1 | cut -c1-200; node tools/xlive_swap.js check | tail -n 1 | cut -c1-160
export NODE_PATH=/opt/node22/lib/node_modules; [ -n "$1" ] && node $S/w7/smoke.js $PWD "$@" 2>&1 | grep -v "fake.test\|agent-proxy" | tail -n 30 | cut -c1-200
git add -A -- . ':!g3sent/audio/_todo.json'
git -c user.name="$(git log -1 --format=%an bb95f580)" -c user.email="$(git log -1 --format=%ae bb95f580)" commit -q -F ../w7/cm.txt || exit 1
[ "$(git rev-parse origin/main)" = "$(git rev-parse HEAD~1)" ] || { echo "main 有別的新東西，停"; exit 1; }
BASE=$B node tools/fin2_guard.js > ../w7/guard.txt 2>&1; G=$?; tail -n 1 ../w7/guard.txt | cut -c1-200; [ $G = 0 ] || { echo "守門沒過，停"; exit 1; }
[ "$DRY" = 1 ] && { echo "只試到這裡（沒有推）"; exit 0; }
git push -q origin HEAD:main && echo "main 推好 $(git rev-parse --short HEAD)" || exit 1
git -c core.quotepath=off diff --name-only --diff-filter=d HEAD~1 HEAD | grep -v "/_\|\.md$\|\.py$" > ../w7/list.txt; C=$(git rev-parse --short=8 HEAD)
nohup bash ../w7/pg2.sh $C ../w7/list.txt > ../w7/pg_$C.txt 2>&1 &
cd /home/user/AI-Agent-Open-Code && git fetch -q origin main && git merge -q --no-edit origin/main && BASE=origin/$BR node tools/fin2_guard.js | tail -n 1 | cut -c1-120 && git push -q origin HEAD:$BR && echo "工作分支合併好 $(git rev-parse --short HEAD)"
