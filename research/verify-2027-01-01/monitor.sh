#!/bin/bash
# 12/29 松本市・荒川区（低所得）は 12/28 で受付期間終了のため外した（次回以降）
# 12/27 焼津市（1/29まで）・草津市エコ・アクション・ポイント（停止中→再開の確認）を追加
# 12/26 前橋市は12/25で受付終了のため外した。三鷹市・立川市・中央区を追加
# 12/25 伊勢崎市を追加
# 12/23 24市区（奈良は12/20で終了のため外した）＋カジタク
# 12/17 町田市を追加 / 12/16 中野区を追加・船橋は12/15受付終了のため監視から外す / 12/15 奈良市・大田区・練馬区を追加 / 12/14 P2 監視：期限つき補助の行の市ページ＋カジタクを取得し、終了・締切系の語を抜き出す
# 12/31 ブラウザUA の curl と カジタクの headless 取得をやめた（12/30 の取得の決まり）。取得は monitor.py（safe_fetch＝既定UA・robots 確認）で行う。
# 京都市・草津市は robots.txt が既定UA に 403 を返すため 12/31 から取得不可（monitor.py が止める）
# 下の一覧は monitor.py が読む（URL 一覧の正本）
exec python3 "$(dirname "$0")/monitor.py"
: <<L
hamamatsu https://www.city.hamamatsu.shizuoka.jp/shin-ene/hojokin/eirconhojo.html
shinagawa https://www.city.shinagawa.tokyo.jp/kankyo/kankyo/1004110/1004154.html
oyama https://www.city.oyama.tochigi.jp/kurashi/sumai-hikkoshi/sumai/page011886.html
kasukabe https://www.city.kasukabe.lg.jp/kurashi/kankyoshisaku/ondankataisaku/33421.html
toshima https://www.city.toshima.lg.jp/164/kenko/sekatsu/2605191116.html
amagasaki https://www.city.amagasaki.hyogo.jp/kurashi/kankyo/hozen/1033780/index.html
odawara https://www.city.odawara.kanagawa.jp/field/welfare/s-support/topics/aircon-support.html
kajitaku https://www.kajitaku.com/house-cleaning/airconditioner/
kyoto https://www.city.kyoto.lg.jp/kankyo/page/0000357107.html
kyotoshoene https://kyoto-shoene.jp/
saitama https://www.city.saitama.lg.jp/006/014/008/003/015/005/p133069.html
kumamoto https://www.city.kumamoto.jp/kiji00369554/index.html
odawara2 https://www.city.odawara.kanagawa.jp/field/welfare/handic-s/topics/p41229.html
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
