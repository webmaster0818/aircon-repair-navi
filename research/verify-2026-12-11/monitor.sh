#!/bin/bash
# 12/11 P2 監視：期限つき補助の行の市ページ＋カジタクを取得し、終了・締切系の語を抜き出す
O=$(dirname "$0")
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
while read n u; do
  curl -sL -A "$UA" --max-time 40 "$u" -o "$O/mon-$n.html"; echo "$n rc=$? $(wc -c <"$O/mon-$n.html")"
done <<L
nagoya https://www.city.nagoya.jp/kurashi/kankyou/1012424/1012425/1047120.html
oita https://www.city.oita.oita.jp/o258/machizukuri/kankyo/syouenekadenhojo.html
funabashi https://www.city.funabashi.lg.jp/kurashi/gomi/004/p001526.html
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
maebashi https://www.city.maebashi.gunma.jp/soshiki/fukushibu/chojuhokatsukea/gyomu/2/4/50852.html
arakawa https://www.city.arakawa.tokyo.jp/a026/fukushisuishin/airconjyosei/eakonnjyoseikinkaisi.html
arakawa2 https://www.city.arakawa.tokyo.jp/a024/kankyou/ekojyosei.html
itabashi https://www.city.itabashi.tokyo.jp/bousai/kankyo/carbon/1065216.html
L
