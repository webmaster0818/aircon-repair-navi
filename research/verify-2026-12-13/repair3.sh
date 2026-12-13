#!/bin/bash
D=$(dirname "$0")/repair3; mkdir -p $D
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
while read n u; do curl -sL -A "$UA" --max-time 40 "$u" -o $D/$n.html; echo "$n rc=$? $(wc -c <$D/$n.html)"
python3 -c "
import re,sys,html
t=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
t=re.sub(r'(?s)<(script|style)[^>]*>.*?</\1>','',t);t=re.sub(r'<[^>]+>','\n',t);t=html.unescape(t)
print('\n'.join(l.strip() for l in t.splitlines() if l.strip()))" $D/$n.html > $D/$n.txt; done <<L
atc https://aircon-troubleone.com/
take https://aircon.assist-life-service.com/
denki https://denki-koji.work/
L
