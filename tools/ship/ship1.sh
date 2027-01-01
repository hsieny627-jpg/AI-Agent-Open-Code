#!/bin/bash
# 第 1 段：存檔、推工作分支、準備正式版資料夾、印出要上線的檔案清單。FIN2P 用環境變數給（不寫進檔案）
set -o pipefail
S=${SP:?先設定 SP（這個對話的暫存資料夾）}; cd /home/user/AI-Agent-Open-Code || exit 1
git add -A -- . ':!g3sent/audio/_todo.json'; git diff --cached --quiet || git commit -q -F $S/w7/cm.txt
BASE=origin/claude/vigilant-noether-22d1ke node tools/fin2_guard.js | tail -n 1 | cut -c1-200 || exit 1
git push -q origin HEAD:claude/vigilant-noether-22d1ke && echo "工作分支推好 $(git rev-parse --short HEAD)"
cd $S/wtm && git fetch -q origin main && git checkout -q --detach origin/main && git fetch -q /home/user/AI-Agent-Open-Code claude/vigilant-noether-22d1ke
(git -c core.quotepath=off diff --name-only HEAD FETCH_HEAD | grep -v "${EX:-^@@@}" | grep -v "^review2/_gram_wip\|^review2/_demo_wip\|_wpclash_ref\|^listen/2026-12-27_RANK\|^listen/2026-12-25_W1\|world1/") > ../w7/plist.txt
echo "正式版現在 $(git rev-parse --short HEAD)；要上線 $(wc -l < ../w7/plist.txt) 個檔："; head -n ${N:-60} ../w7/plist.txt
