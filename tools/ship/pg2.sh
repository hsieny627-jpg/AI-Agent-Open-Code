#!/bin/bash
# bash pg2.sh 提交前8碼 檔案清單.txt：等 Pages 做完，再一次 8 個同時比對線上的檔
C=$1; L=$2; cd ${SP}/wtm
for k in $(seq 1 60); do s=$(gh api 'repos/hsieny627-jpg/ai-agent-open-code/actions/runs?per_page=6' --jq ".workflow_runs[]|select(.head_sha[0:8]==\"$C\")|\"\(.status) \(.conclusion)\"" 2>/dev/null | head -1); echo "$(TZ=Asia/Taipei date +%H:%M) $s"; case "$s" in completed*) break;; esac; sleep 30; done
sleep 15
one() { f="$2"; a=$(git show "$1:$f" | md5sum | cut -c1-32); for t in 1 2 3; do b=$(curl -s --max-time 60 "https://hsieny627-jpg.github.io/AI-Agent-Open-Code/$f?x=$RANDOM" | md5sum | cut -c1-32); [ "$a" = "$b" ] && exit 0; sleep 6; done; echo "不一樣 $f"; }
export -f one
xargs -d '\n' -P 8 -I{} bash -c 'one "$0" "$1"' "$C" {} < "$L"
echo "比對 $(wc -l < "$L") 個檔完成"
