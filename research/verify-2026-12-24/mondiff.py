import re,html,glob,os,difflib
R='/Users/saburo.hasegawa/.openclaw/workspace/aircon-repair-navi/research/'
def T(p):
    t=open(p,'rb').read().decode('utf-8','replace')
    t=re.sub(r'(?s)<!--.*?-->|<(script|style|noscript)\b.*?</\1>',' ',t)
    t=re.sub(r'(?i)<(br|/?p|/?li|/?td|/?th|/tr|/?h\d|/?div|/?dt|/?dd|/a|/title)\b[^>]*>','\n',t)
    L=[re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',x)).strip() for x in html.unescape(t).split('\n')]
    return [x for x in L if x]
for f in sorted(glob.glob(R+'verify-2026-12-24/mon-*.html')):
    n=os.path.basename(f); L=T(f); open(f[:-5]+'.t2','w').write('\n'.join(L))
    y=R+'verify-2026-12-23/'+n
    if not os.path.exists(y): print('##',n,'no prev'); continue
    d=[x for x in difflib.unified_diff(T(y),L,lineterm='',n=0) if not x.startswith(('---','+++','@@'))]
    print('##',n,len(L),'diff',len(d)); [print('  ',x[:200]) for x in d[:14]]
