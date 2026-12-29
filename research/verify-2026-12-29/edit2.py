import json,re
def rd(p): return open(p,encoding='utf-8').read()
def wr(p,t): open(p,'w',encoding='utf-8').write(t)
def sub(p,pairs):
    t=rd(p)
    for a,b in pairs:
        assert t.count(a)>=1,(p,a[:60]); 
        if t.count(a)>1: print('multi',t.count(a),a[:40])
        t=t.replace(a,b)
    wr(p,t)
def cut(p,start,end,new):
    t=rd(p); assert t.count(start)==1,(start,t.count(start)); i=t.index(start); j=t.index(end,i); wr(p,t[:i]+new+t[j:])
# arakawa source
p='data/city-facts.json'; raw=rd(p); d=json.loads(raw)
f=[x for x in d['cities']['arakawa'] if 'エコ助成事業' in x['text']][0]
f['source']='荒川区「令和8年度エコ助成事業」（更新日 2026年12月17日）・同「低所得世帯向けエアコン購入費助成」（更新日 2026年12月16日）'
f['url']='https://www.city.arakawa.tokyo.jp/a024/kankyou/ekojyosei.html'
wr(p,json.dumps(d,ensure_ascii=False,indent=2 if raw.startswith('{\n  "') else 1)+('\n' if raw.endswith('\n') else ''))
# duskin
p='app/company/duskin-servicemaster/page.tsx'
cut(p,'ダスキンのエアコンクリーニングは、大手ならではの安心感や2名体制','\n            </p>',
'ダスキンのエアコンクリーニングの評価は、調べる先によって異なります。口コミサイト「みん評」のエアコンクリーニング関連の口コミは126件・平均3.33(2026年11月17日確認)で、エアコンクリーニングのカテゴリ平均3.05を上回っています。セレクトラの利用者口コミは3件・平均4.0、オリコン顧客満足度調査のエアコンクリーニング部門(2026年版)は80.8点で2位、比較サイト「mybest」の検証は総合3.66で11サービス中10位です。なお、みん評は当サイトから直接閲覧できないため、検索結果に表示された件数・平均で確認しており、星の数ごとの内訳は確認できていません。')
cut(p,'否定的な声の中心は、','当サイトが検索結果に表示された','')
cut(p,'Yahoo!知恵袋でも評判を尋ねる','\n            </p>',
'みん評のダスキン全体の口コミ422件(2026年8月1日確認)は、モップレンタル・家事代行なども含む全サービスの数字です。エアコンクリーニングの評価を見る場合は、エアコンクリーニングで絞り込んだページをご確認ください。作業は地域の加盟店が担当するため、依頼時は担当店の対応と保証条件を個別に確認することをおすすめします。')
sub(p,[('当サイトの口コミの傾向(大手の体制は評価され、料金は割高と受け止められやすい)とおおむね一致します。なお、同ページ','なお、同ページ')])
cut(p,'口コミサイトの平均点（みん評3.33）とは集計方法が異なるため','\n            </p>','口コミサイトの平均点（みん評3.33）とは集計方法が異なるため、数字を直接比べず、それぞれの調査対象を踏まえてご覧ください。')
cut(p,'                <li>みん評のエアコンクリーニング関連の口コミでは、2名体制','                <li>「オリコン','')
t=rd(p); m=re.search(r'参照元: <a href="https://minhyo\.jp/duskin/tags/aircon"[^>]*>みん評\(ダスキンのエアコンクリーニング関連口コミ・127件\)</a>では、.*?\(2026年8月1日確認\)。',t); assert m
t=t.replace(m.group(0),'参照元: '); wr(p,t)
cut(p,'また、口コミサイトでは水漏れやルーバー破損','\n            </p>',
'みん評には、作業後にエアコンが運転しなくなった、作業後の不具合の申し出が保証の期限を過ぎていたため対応されなかった、という個別の投稿があります（確認日と内容は<a href="#review-summary" className="text-sky-600 underline underline-offset-2">口コミ総評</a>の表に掲載しています）。同じ内容の投稿が全体の何件にあたるかは確認できていません。古い機種を依頼する際は、作業の可否と保証の条件を事前にご確認ください。')
t=rd(p); m=re.search(r'みん評\(エアコンクリーニング関連の口コミ・127件\)</a> ／ <a href="https://detail\.chiebukuro.*?</a>\(いずれも2026年8月1日確認\)。.*?</p>',t); assert m
t=t.replace(m.group(0),'みん評(ダスキンのエアコンクリーニング関連の口コミ)</a>（検索結果の表示で確認・最終確認 2026年11月17日）</p>'); wr(p,t)
cut(p,'「やばい」という検索は、みん評など','ダスキンには不備があれば','検索される理由は公表されていないため、確かなことは分かりません。みん評には、作業後にエアコンが運転しなくなった、作業後の不具合に保証の期限切れで対応されなかったという個別の投稿がある一方、作業後の不具合に担当店がすぐ対応し、修理費用も担当店側で負担したという投稿もあります(2026年10月27日〜11月17日確認)。')
sub(p,[('2026年12月26日','2026年12月29日'),('2026-12-26','2026-12-29')])
# seifu
p='app/company/seifu-ac/page.tsx'
sub(p,[('                  <li>作業員の丁寧な対応・手際の良さを評価する声が多数</li>\n','')])
t=rd(p); m=re.search(r'利用者の声では、作業員の丁寧で誠実な対応.*?見られます。',t); assert m; print(m.group(0))
wr(p,t.replace(m.group(0),'件数を確認できた第三者の口コミは、ユアマイスターの2店舗で計24件（2017〜2020年の投稿）とエキテンの1件です。'))
sub(p,[('const UPDATED = "2026年12月25日"','const UPDATED = "2026年12月29日"'),('dateModified: "2026-12-25"','dateModified: "2026-12-29"'),('dateTime="2026-12-25"','dateTime="2026-12-29"')])
# area
sub('app/area/[slug]/page.tsx',[('大手の品質管理・サポート体制を評価する声が多く見られます。離れて','仕上がりに満足できない場合にやり直す「満足の保証」があります（申し出は実施日を含む3日以内・土日祝を除く）。離れて')])
sub('app/area/osaka/page.tsx',[('地域密着の業者より高めの設定ですが、",\n        { em: "大手の品質管理・サポート体制" },\n        "を評価する声が多く見られます。ご実家','このページで紹介している清風（13,200円）より高めの設定です。仕上がりに満足できない場合にやり直す",\n        { em: "「満足の保証」" },\n        "があります（申し出は実施日を含む3日以内・土日祝を除く）。ご実家')])
# kajitaku
p='app/company/kajitaku/page.tsx'
sub(p,[('壁掛けタイプ・税込・2026年12月14日確認)','壁掛けタイプ・税込・2026年12月29日確認)'),
('              割引やキャンペーンは時期によって変わります。','              公式サイトでは、毎月19日・20日・29日・30日の「お客さま感謝デー」に、注文画面でクーポンコード「thanksday5」を入力すると対象サービスが5％OFFになると案内しています（2026年12月29日確認）。スタンダード14,300円の場合は、当サイトの計算で13,585円です。対象はカジタクのオンラインショップでの注文で、イオン等の店舗では使えません。天井埋め込み型のエアコンクリーニングは対象外で、ほかのクーポンとの併用もできません。\n            </p>\n            <p className="mt-4 leading-8 text-slate-700">\n              割引やキャンペーンは時期によって変わります。'),
('const UPDATED = "2026年12月14日"','const UPDATED = "2026年12月29日"'),('2026-12-14','2026-12-29')])
# cheap
p='app/guide/cheap-cleaning/page.tsx'
sub(p,[('campaign: "エアコンクリーニングのページにキャンペーン価格の表示なし"','campaign: "毎月19日・20日・29日・30日はクーポンコードの入力で5％OFF（オンラインショップの注文のみ・他のクーポンと併用不可・12月29日確認）"'),
('新春早割キャンペーン2027（先着100名様）も告知しています。\n','新春早割キャンペーン2027（先着100名様）も告知しています。カジタクは、毎月19日・20日・29日・30日にオンラインショップでクーポンコード「thanksday5」を入力すると5％OFFになると案内しています（天井埋め込み型は対象外・2026年12月29日確認）。\n'),
('              <li>おそうじ本舗「大掃除キャンペーン」','              <li>カジタク「お客さま感謝デー」https://www.kajitaku.com/lp/lp-00062-thanksday（2026年12月29日確認）</li>\n              <li>おそうじ本舗「大掃除キャンペーン」'),
('dateTime="2026-12-22">最終更新：{UPDATED}','dateTime="2026-12-29">最終更新：2026年12月29日')])
# sitemap
p='public/sitemap.xml'; t=rd(p)
for u in ['company/duskin-servicemaster','company/seifu-ac','company/kajitaku','guide/cheap-cleaning','area/osaka','area/matsumoto','area/arakawa']:
    l=f'<loc>https://aircon-maintenance-navi.com/{u}/</loc>'; assert t.count(l)==1,u
    t=re.sub(re.escape(l)+r'\n(    <lastmod>[^<]*</lastmod>\n)?',l+'\n    <lastmod>2026-12-29</lastmod>\n',t)
wr(p,t)
