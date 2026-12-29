import json,re
def sub(p,pairs):
    t=open(p,encoding='utf-8').read()
    for a,b,n in pairs:
        assert t.count(a)==n,(p,a[:50],t.count(a)); t=t.replace(a,b)
    open(p,'w',encoding='utf-8').write(t)
D='2026年12月29日'
# 1-2 city facts
p='data/city-facts.json'; raw=open(p,encoding='utf-8').read(); d=json.loads(raw)
ind=2 if raw.startswith('{\n  "') else 1
f=[x for x in d['cities']['matsumoto'] if 'エアコン設置促進事業補助金' in x['text']][0]
f['label']='エアコン設置の補助（受付期間は終了）'
f['text']='松本市の「エアコン設置促進事業補助金」（令和8年度）は、申請の受付期間が令和8年4月13日から令和8年12月28日まで（当初の9月30日から延長）で、当サイトの確認日（2026年12月29日）時点で受付期間が過ぎています。同日時点で、市のページに再延長の案内はありません。住む住宅にエアコンが1台も設置されていない住民税非課税世帯・生活保護世帯・中国残留邦人等支援給付世帯の世帯主を対象に、本体購入費・配送費・設置費を補助する制度で、補助は住民税非課税世帯が費用の2/3（上限48,000円）、生活保護世帯・中国残留邦人等支援給付世帯が10/10（上限73,000円）でした。'
f['checkedAt']=D
f=[x for x in d['cities']['arakawa'] if 'エコ助成事業' in x['text']][0]
a,b=f['text'].split('(2)')
f['text']='荒川区で現在受付期間中のエアコンの助成は、エコ助成事業の省エネエアコンです。'+b.replace('エコ助成事業の省エネエアコン：','').replace('12月17日現在で予算に対して53%','12月17日現在で予算に対して53%・2026年12月29日確認')+'もう1つの「低所得世帯向けエアコン購入費助成」（使えるエアコンが1台もない住民税所得割非課税世帯など・最大10万円）は、申請期間が令和8年12月28日までで、受付期間が過ぎています。12月28日までに手続きをした場合は、令和9年2月末までに設置を完了する必要があります。2つの助成は併用できません。'
f['checkedAt']=D
print(f['text'])
new=json.dumps(d,ensure_ascii=False,indent=ind)+('\n' if raw.endswith('\n') else '')
open(p,'w',encoding='utf-8').write(new)
