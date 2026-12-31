# 12/31 monitor.sh（ブラウザUA の curl・カジタクは headless）を、12/30 の取得の決まりに合わせて safe_fetch 経由（既定UA・robots 確認）に置き換えた
import sys,os; sys.path.insert(0,'/Users/saburo.hasegawa/.openclaw/workspace/kw-expansion')
import safe_fetch; safe_fetch.install()
import urllib.request,re
O=os.path.dirname(os.path.abspath(__file__))
L=[l.split() for l in open(os.path.join(O,'monitor.sh')).read().split('<<L\n')[1].split('\nL\n')[0].splitlines() if l.strip()]
for n,u in L:
    try:
        b=urllib.request.urlopen(u,timeout=40).read()
        open(f'{O}/mon-{n}.html','wb').write(b); print(n,'ok',len(b))
    except Exception as e: print(n,'取得不可',type(e).__name__,str(e)[:120])
t=re.sub(r'<[^>]+>',' ',open(f'{O}/mon-kajitaku.html',encoding='utf-8',errors='replace').read()) if os.path.exists(f'{O}/mon-kajitaku.html') else ''
for k in ['9,700','10,780','11,880','14,300','今だけ']: print('kajitaku-static',k,t.count(k))
