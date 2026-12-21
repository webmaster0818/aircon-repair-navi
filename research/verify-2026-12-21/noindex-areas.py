# 12/17 okina 指示（12/16 10:58 msg 1582577755675955323・案A）：その市だけの情報が無い地域ページを noindex＋sitemap から外す。
# 条件＝data/city-facts.json に事実の無い地域ページ（手書きで大阪の拠点・窓口がある /area/osaka/ は残す）。
# 事実を足した市は [slug]/page.tsx の条件で自動的に index に戻る → sitemap もこのスクリプトで同期する（何度実行してもよい）。
import json,re
R='/Users/saburo.hasegawa/.openclaw/workspace/aircon-repair-navi/'
facts={k for k,v in json.load(open(R+'data/city-facts.json'))['cities'].items() if v}
keep=facts|{'osaka'}
p=R+'public/sitemap.xml'; s=open(p,encoding='utf-8').read()
B='https://aircon-maintenance-navi.com/area/'
blocks=re.findall(r'[ \t]*<url>(?:(?!</url>).)*</url>[ \t]*\n?',s,re.S); rm=[]
for b in blocks:
    m=re.search(re.escape(B)+r'([^/<]+)/</loc>',b)
    if m and m[1] not in keep: s=s.replace(b,''); rm.append(m[1])
have=set(re.findall(re.escape(B)+r'([^/<]+)/</loc>',s)); add=sorted(keep-have)
for a in add: s=s.replace('</urlset>',f'  <url>\n    <loc>{B}{a}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n</urlset>')
open(p,'w',encoding='utf-8').write(s)
print('removed',len(rm),rm); print('added',add); print('urls',s.count('<loc>'),'area',s.count(B))
