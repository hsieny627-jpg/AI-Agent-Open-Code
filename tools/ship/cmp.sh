f=$1; a=$(curl -s --max-time 20 "https://hsieny627-jpg.github.io/AI-Agent-Open-Code/$f?x=$RANDOM" | md5sum | cut -c1-32); b=$(md5sum < "$f" | cut -c1-32); [ "$a" = "$b" ] && echo OK || echo "不一樣 $f"
