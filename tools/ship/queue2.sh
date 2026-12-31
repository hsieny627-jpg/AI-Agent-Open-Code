#!/bin/bash
# queue.sh 同時幾個 清單檔 結果檔 ：一行一個指令，做完一個補一個；結果只留最後幾行
P=$1; L=$2; O=$3; : > "$O"; export NODE_PATH=/opt/node22/lib/node_modules
i=0; while IFS= read -r c; do [ -z "$c" ] && continue; while [ "$(jobs -rp | wc -l)" -ge "$P" ]; do sleep 1; done; i=$((i+1)); ( t0=$(date +%s); r=$(timeout ${QT:-400} bash -c "$c" 2>&1 < /dev/null); k=$?; { echo "── $c"; echo "$r" | grep -v "^$" | tail -n ${TAILN:-12} | cut -c1-420; echo "結束碼 $k，$(( $(date +%s) - t0 )) 秒"; } >> "$O" ) & done < "$L"; wait; echo "全部做完" >> "$O"
