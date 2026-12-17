import json
W='/Users/saburo.hasegawa/.openclaw/workspace/'
p=W+'sites-okina.md'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('次の候補（GSC 9/15〜12/14）は浦安・生駒・町田・上尾・松山。','12/17 浦安市・生駒市・町田市・上尾市（クリック0・表示回数の多い順。浦安・生駒・上尾は市の家庭向けエアコン補助が見当たらず＝補助の行なし。生駒は相談窓口の階が市ページ間で食い違うため階を書かない。町田は低所得世帯等助成〈購入は10/31まで・申請 R9/1/31消印有効〉を行に＝下の期限つき行で追う）。**12/17〜 事実の無い地域ページは noindex（okina 12/16 案A）。事実を足すと自動で index に戻るが、sitemap は research/verify-2026-12-17/noindex-areas.py で必ず同期する。新しい地域ページは作らない**。次の候補（GSC 9/15〜12/14）は松山。')
r('／奈良市は12/16 に「12/15時点 残153件」へ更新（1日34件減。残りわずかのため毎朝必ず見る） |','／奈良市は12/16 に「12/15時点 残153件」、**12/17 に「12/16時点 残132件」**へ更新（残りわずかのため毎朝必ず見る）／町田市「低所得世帯等エアコン購入費用助成」（12/17掲載・購入期間は10/31で終了）は申請 令和9年1月31日（消印有効）まで → 2/1に受付終了へ |')
a='|---|---|---|---|\n'; i=s.index('## 残アクション'); j=s.index(a,i)+len(a)
s=s[:j]+'| P1 | aircon-maintenance-navi.com | 表示急落（11/26〜）の対策：okina 12/16 10:58 に案A「その市だけの情報が無い地域ページを noindex＋sitemap から外す・地域ページの追加を止める」を選択（サイト ch msg 1582577755675955323・急ぎ）→ **12/17 実施済み**（92ページ→同日4市に事実を足し88ページ）。残り：①表示の回復を毎日確認 ②残す地域ページの「全国業者の同じ並び」をやめるか（12/14・12/16 の案Aに含めたが、okina の返事は11/30の文面のためこの部分は未承認＝回答待ち）③GSC 手動対策の画面確認（人） | 回復待ち・②③は回答待ち |\n'+s[j:]
s=s.rstrip('\n')+'''
- 2026-12-17 朝ルーチン：メールはこのMacの対象外（pending-inquiries.py もこのMacに無い）。**見落とし：okina さんがサイト ch（1489807682499252355）で12/16 10:58 に案A「急ぎで」と返信していたのに、12/16 12:00・16:00 の回が #okina だけを見て回答待ちのままにしていた（約22時間）。以後は必ずサイト ch も見る**。お詫びと着手の返信 msg 1582913723213811723・棚卸し報告 msg 1582913735813496864
- 2026-12-17 案A 実施：data/city-facts.json に事実の無い地域92ページ（46都道府県・46市区）を noindex,follow にし sitemap から外した（362→270URL）。/area/osaka/ は府内の業者・支社・大阪市の相談窓口を載せた手書きページのため残した。src 1c16f7e・deploy ecca1efb3。本番の地域214ページを全件取得して robots を照合＝不一致0。報告 msg 1582914339910852662
- 2026-12-17 監視（research/verify-2026-12-17/monitor.sh）：奈良市 残153→132件（12/16時点）に更新。ほか23ページは補助の内容に変更なし（中野区は前日ファイルが無いため、更新日11/19のまま・受付終了の表示なしを確認）。カジタク DOM は通常価格のまま。町田市を監視に追加
- 2026-12-17 116市ページ 31日目：浦安市・生駒市・町田市・上尾市（公式ページを自分で取得し全トークン照合。city-facts-add-and-verify.py・cf1217/）。4市は index に戻し sitemap に追加（274URL）。src 63f70d0・deploy d7cda51b7
- 2026-12-17 是正（P1・表示の不具合）：市公式情報の表がスマホで見出し列に幅を取られ、本文が画面外に出ていた（11/16 の作成時から・事実のある市ページ全部。長い見出しほどひどい）→ スマホは縦積みに。業者比較表に最小幅を設定。表示確認の撮影で発見。src 9fde2f1・deploy eef3db487・本番確認済み（CF ビルド約7分）
- 2026-12-17 公開前チェックは3回のデプロイとも全項目OK（初回は sitemap の1行形式の記述が残り [6e] で不合格→直して再ビルド）。GSC に sitemap を1件再送信（204）
- 2026-12-17 GSC 表示（速報含む）：12/12 19・12/13 23・12/14 23・12/15 22＝回復なし
- 2026-12-17 失敗：パナソニックFAQ は1回だけ200で、ブラウザのUAで取り直すと5件とも401（照合できず・12/2確認の掲載のまま）。ksdenki.co.jp は rc=92、lifeqq.info は接続拒否（rc=7・36日連続）
'''
open(p,'w',encoding='utf-8').write(s)
B='https://aircon-maintenance-navi.com'
facts=json.load(open(W+'aircon-repair-navi/data/city-facts.json'))['cities']
import glob
no=sorted(x.split('/')[-2] for x in glob.glob(W+'aircon-repair-navi/out/area/*/index.html') if x.split('/')[-2] not in facts and '/osaka/' not in x)
assert len(no)==88
rows=[(f'/area/{c}/','noindex','okina 12/16 案A：市だけの情報が無い地域ページを noindex,follow＋sitemap から外す。src 1c16f7e deploy ecca1efb3') for c in no]
rows+=[(f'/area/{c}/','section','市公式の事実（処分・相談窓口ほか）12/17確認・index に戻し sitemap に追加。src 63f70d0 deploy d7cda51b7') for c in ['urayasu','ikoma','machida','ageo']]
rows+=[('/area/nara-city/','fact','省エネ家電補助の残件数を12/16時点132件に。src 1c16f7e deploy ecca1efb3'),('/area/','layout','型全体：市公式情報の表をスマホで縦積みに（本文が画面外に出ていた不具合）・業者比較表の最小幅。src 9fde2f1 deploy eef3db487')]
q=W+'growth/okina/changes.jsonl'; b=open(q,'rb').read()
with open(q,'a',encoding='utf-8') as f:
    if b and not b.endswith(b'\n'): f.write('\n')
    for u,t,n in rows: f.write(json.dumps({"date":"2026-12-17","url":B+u,"type":t,"note":"朝ルーチン："+n},ensure_ascii=False)+'\n')
with open(W+'growth/okina/log.md','a',encoding='utf-8') as f: f.write('''
## 2026-12-17（朝ルーチン）
- 急落対策 案A（okina 12/16 10:58・サイト ch）を実施：事実の無い地域ページを noindex（88ページ・4市は事実を足して index）。12/21・12/28 の効果判定ではこの変更を考慮する
- 「判断待ち1」は A に回答済み（残す地域ページの業者の並びの変更だけ未承認）。**回答の確認は #okina とサイト ch 1489807682499252355 の両方を見る**。詳細は sites-okina.md
''')
with open(W+'kw-expansion/aircon-maintenance-navi/site.md','a',encoding='utf-8') as f: f.write('\n- 12/17 okina 12/16 案A により、地域ページ（/area/）の新規追加は停止。事実の無い地域88ページは noindex・sitemap 外（12/14 の「回答まで変えない」は解除）。地域ページへ内部リンクを新しく張らない\n')
print('ok',len(rows))
