#!/bin/bash
# fetch.sh name url -> cf1220/name.html .txt .url
D=/Users/saburo.hasegawa/.openclaw/workspace/aircon-repair-navi/research/verify-2026-12-20/cf1220
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
echo "$2" > $D/$1.url
curl -sL -A "$UA" -m 40 "$2" -o $D/$1.html -w "$1 %{http_code} %{size_download} %{url_effective}\n"
python3 -I - $D/$1 <<'P'
import re,sys,html
p=sys.argv[1]; t=open(p+'.html','rb').read().decode('utf-8','replace')
t=re.sub(r'(?s)<!--.*?-->|<(script|style|noscript)\b.*?</\1>',' ',t)
L=[re.sub(r'[ 　​\xa0\t\r]+',' ',x).strip() for x in html.unescape(re.sub(r'(?i)<(br|/p|/li|/td|/th|/tr|/h\d|/div|/dt|/dd|/a|/title|p|li|td|th|div|dd|dt)\b[^>]*>','\n',t)).split('\n')]
L=[re.sub(r'<[^>]+>','',x).strip() for x in L]
open(p+'.txt','w').write('\n'.join(x for x in L if x))
P
