#!/bin/bash
# 12/27 焼津市（1/29まで）・草津市エコ・アクション・ポイント（停止中→再開の確認）を追加
# 12/26 前橋市は12/25で受付終了のため外した。三鷹市・立川市・中央区を追加
# 12/25 伊勢崎市を追加
# 12/23 24市区（奈良は12/20で終了のため外した）＋カジタク
# 12/17 町田市を追加 / 12/16 中野区を追加・船橋は12/15受付終了のため監視から外す / 12/15 奈良市・大田区・練馬区を追加 / 12/14 P2 監視：期限つき補助の行の市ページ＋カジタクを取得し、終了・締切系の語を抜き出す
O=$(dirname "$0")
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
while read n u; do
  curl -sL -A "$UA" --max-time 40 "$u" -o "$O/mon-$n.html"; echo "$n rc=$? $(wc -c <"$O/mon-$n.html")"
done <<L
hamamatsu https://www.city.hamamatsu.shizuoka.jp/shin-ene/hojokin/eirconhojo.html
shinagawa https://www.city.shinagawa.tokyo.jp/kankyo/kankyo/1004110/1004154.html
oyama https://www.city.oyama.tochigi.jp/kurashi/sumai-hikkoshi/sumai/page011886.html
kasukabe https://www.city.kasukabe.lg.jp/kurashi/kankyoshisaku/ondankataisaku/33421.html
matsumoto https://www.city.matsumoto.nagano.jp/soshiki/62/194432.html
toshima https://www.city.toshima.lg.jp/164/kenko/sekatsu/2605191116.html
amagasaki https://www.city.amagasaki.hyogo.jp/kurashi/kankyo/hozen/1033780/index.html
odawara https://www.city.odawara.kanagawa.jp/field/welfare/s-support/topics/aircon-support.html
kajitaku https://www.kajitaku.com/house-cleaning/airconditioner/
kyoto https://www.city.kyoto.lg.jp/kankyo/page/0000357107.html
kyotoshoene https://kyoto-shoene.jp/
saitama https://www.city.saitama.lg.jp/006/014/008/003/015/005/p133069.html
kumamoto https://www.city.kumamoto.jp/kiji00369554/index.html
odawara2 https://www.city.odawara.kanagawa.jp/field/welfare/handic-s/topics/p41229.html
arakawa https://www.city.arakawa.tokyo.jp/a026/fukushisuishin/airconjyosei/eakonnjyoseikinkaisi.html
arakawa2 https://www.city.arakawa.tokyo.jp/a024/kankyou/ekojyosei.html
itabashi https://www.city.itabashi.tokyo.jp/bousai/kankyo/carbon/1065216.html
sapporo https://www.city.sapporo.jp/s076/180654.html
ota https://www.city.ota.tokyo.jp/seikatsu/fukushi/shien/eaconjosei.html
nakano https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/hogo/teishotokueakonnjoseiR8.html
nerima https://www.city.nerima.tokyo.jp/kurashi/jinken/komatta/airconjosei.html
isesaki https://www.city.isesaki.lg.jp/kurashi_tetsuzuki/sumai_seikatsu/hojokin_joseikin/22129.html
machida https://www.city.machida.tokyo.jp/kurashi/kurashisoudan/engo/eakonnzyosei.html
mitaka https://www.city.mitaka.lg.jp/c_service/119/119612.html
tachikawa https://www.city.tachikawa.lg.jp/kenko/seikatsu/1026874.html
chuo https://www.city.chuo.lg.jp/a0019/kenkouiryou/fukushiippan/seikatsushien/airconjosei.html
yaizu https://www.city.yaizu.lg.jp/health-welfare/nursing-care/senior/aircon-hojo.html
kusatsu https://www.city.kusatsu.shiga.jp/kurashi/kankyo/ondanka/ecoactionpoint.html
L
# 12/14 追加: カジタクは静的HTMLに終了済みキャンペーンの文言・価格が残る（JS で非表示）。表示どおりの価格は headless の DOM で見る
H=$(ls -d ~/.cache/puppeteer/chrome-headless-shell/*/*/chrome-headless-shell | tail -1)
perl -e 'alarm 90; exec @ARGV' "$H" --headless --disable-gpu --virtual-time-budget=15000 --dump-dom https://www.kajitaku.com/house-cleaning/airconditioner/ > "$O/mon-kajitaku-dom.html" 2>/dev/null
python3 - "$O/mon-kajitaku-dom.html" <<'PY'
import re,sys
t=re.sub(r'<[^>]+>',' ',open(sys.argv[1],encoding='utf-8').read())
for k in ['9,700','10,780','11,880','14,300','11,550','25,080','18,900','25,300','36,080','今だけ']: print('kajitaku-dom',k,t.count(k))
PY
