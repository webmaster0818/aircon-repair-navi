import sys,re,html
sys.path.insert(0,'/Users/saburo.hasegawa/.openclaw/workspace/kw-expansion')
import safe_fetch; safe_fetch.install()
import urllib.request,time,os
O=os.path.dirname(os.path.abspath(__file__))
for a in sys.argv[1:]:
    n,u=a.split('=',1)
    try:
        b=urllib.request.urlopen(u,timeout=40).read()
        t=b.decode('utf-8','replace'); open(f'{O}/{n}.html','wb').write(b)
        t=re.sub(r'(?s)<!--.*?-->|<(script|style|noscript)\b.*?</\1>',' ',t)
        t=re.sub(r'(?i)<(br|/p|/li|/td|/th|/tr|/h\d|/div|/dt|/dd)\b[^>]*>','\n',t)
        t='\n'.join(x for x in (re.sub(r'\s+',' ',y).strip() for y in html.unescape(re.sub(r'<[^>]+>','',t)).split('\n')) if x)
        open(f'{O}/{n}.txt','w').write(t); print('##',n,'ok',len(t))
    except Exception as e: print('##',n,'取得不可',str(e)[:150])
    time.sleep(2)
