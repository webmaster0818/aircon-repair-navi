#!/bin/bash
# fetchh.sh name url -> headless dump-dom (Incapsula 403 のサイト用)
D=/Users/saburo.hasegawa/.openclaw/workspace/aircon-repair-navi/research/verify-2026-12-26/cf1226
H=$(ls -d ~/.cache/puppeteer/chrome-headless-shell/*/*/chrome-headless-shell | tail -1)
echo "$2" > $D/$1.url
perl -e 'alarm 90; exec @ARGV' "$H" --headless --disable-gpu --virtual-time-budget=15000 --user-agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0 Safari/537.36" --dump-dom "$2" > $D/$1.html 2>/dev/null; echo "$1 $(wc -c <$D/$1.html)"
python3 -I - $D/$1 <<'P'
import re,sys,html
p=sys.argv[1]; t=open(p+'.html','rb').read().decode('utf-8','replace')
t=re.sub(r'(?s)<!--.*?-->|<(script|style|noscript)\b.*?</\1>',' ',t)
L=[re.sub(r'[ 　​\xa0\t\r]+',' ',x).strip() for x in html.unescape(re.sub(r'(?i)<(br|/p|/li|/td|/th|/tr|/h\d|/div|/dt|/dd|/a|/title|p|li|td|th|div|dd|dt)\b[^>]*>','\n',t)).split('\n')]
L=[re.sub(r'<[^>]+>','',x).strip() for x in L]
open(p+'.txt','w').write('\n'.join(x for x in L if x))
P
