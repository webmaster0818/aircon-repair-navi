import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンクリーニングを安く頼む方法｜8社の公式料金を総額で比較（複数台割引・追加料金・駐車料金）【2026年12月確認】",
  description:
    "エアコンクリーニングを安く頼む方法を、クリーニング事業者8社の公式料金（壁掛けタイプ・税込・2026年12月22日確認）で比較しました。お掃除機能の有無による料金差、複数台割引、キャンペーン、防カビコート・室外機の追加料金、出張費・駐車料金まで含めた総額の比べ方と、2台依頼時の当サイト試算を掲載しています。",
  alternates: { canonical: "/guide/cheap-cleaning/" },
};

const UPDATED = "2026年12月22日";

const faqs = [
  {
    q: "エアコンクリーニングを安く頼むには、どうすればよいですか？",
    a: "当サイトが2026年12月22日に8社の公式料金を確認したところ、料金を下げる方法として有効だったのは、①2台以上をまとめて依頼する（複数台割引）、②お掃除機能の有無を正しく伝えて見積もる、③防カビコート・室外機・駐車料金を含めた総額で比べる、④キャンペーン・初回割引・閑散期を利用する、の4点です。たとえばおそうじ本舗は、お掃除機能なしの壁掛けタイプが1台14,300円、2台以上の注文で1台12,100円（いずれも税込）です。",
  },
  {
    q: "壁掛けタイプのエアコンクリーニングはいくらくらいですか？",
    a: "8社の公式ページに2026年12月22日時点で表示されていた1台目の料金（税込）は、お掃除機能なしが9,680〜15,400円、お掃除機能付きが18,000〜26,400円でした（初回限定価格を除く）。最も低い9,680円はアールクリーニングの期間限定の特別価格（1月10日受付分まで・2027年1月1日確認）です。ご依頼の際は各社の公式サイトで最新の料金をご確認ください。",
  },
  {
    q: "お掃除機能付きエアコンはなぜ高いのですか？",
    a: "お掃除機能付きエアコンは内部にお掃除ユニットがあり、分解に時間がかかるためです。おそうじ本舗はサービス時間をお掃除機能なしで約2時間／台、お掃除機能付きで3〜4時間／台としています。8社の公式料金では、お掃除機能付きはお掃除機能なしより1台あたり5,500〜11,000円高く設定されていました（2026年12月22日確認・税込）。",
  },
  {
    q: "表示価格以外にかかる費用はありますか？",
    a: "各社の公式ページでは、防カビ・抗菌コートや室外機洗浄などのオプション料金、駐車スペースがない場合の駐車料金が案内されています。たとえば清風は駐車料金を2,000円を上限に実費、ベアーズはコインパーキング利用時に1,018円〜2,037円の負担としています。一方、カジタクは駐車場料金を「どの地域でも無料」、おそうじ革命は出張費・駐車場代などの追加料金なしと案内しています（2026年12月22日確認）。",
  },
  {
    q: "安い時期はありますか？",
    a: "おそうじ本舗は、繁忙期を5月中旬〜9月上旬頃と11月中旬〜12月中旬、閑散期を1月〜2月頃とし、閑散期は希望日に予約を取りやすく、割引サービスも多いと案内しています。ベアーズは、12月〜1月は価格が変動するため年末年始を避けた利用をすすめています。また、おそうじ本舗は2027年1月6日〜31日の作業で大掃除キャンペーンのセットがさらに2,200円引きになる「オフピーク割」を案内しています（2026年12月確認）。",
  },
];

type Row = {
  name: string;
  slug?: string;
  normal: string;
  normalMulti: string;
  robot: string;
  robotMulti: string;
  coat: string;
  outdoor: string;
  visit: string;
  campaign: string;
};

const rows: Row[] = [
  {
    name: "おそうじ本舗",
    normal: "14,300円",
    normalMulti: "2台以上で1台12,100円",
    robot: "24,200円",
    robotMulti: "2台以上で1台22,000円",
    coat: "防カビチタンコーティング 3,300円",
    outdoor: "5,500円",
    visit: "ページ内に記載なし",
    campaign: "大掃除キャンペーン：エアコンと室外機のセット（防カビチタンコーティング無料）がお掃除機能なし19,800円・お掃除機能付き29,700円（2026年内の作業分の料金。まとめ割の対象外）。2027年1月6日〜31日の作業は「オフピーク割」でさらに2,200円引きとなり、17,600円・27,500円（当サイトの計算・2026年12月26日確認）",
  },
  {
    name: "ダスキン",
    slug: "duskin-servicemaster",
    normal: "15,400円",
    normalMulti: "2台セット25,300円・3台目から1台12,650円（同一世帯に限る）",
    robot: "26,400円",
    robotMulti: "2台セット47,300円・3台目から1台23,650円",
    coat: "抗菌コート 2,750円",
    outdoor: "6,600円",
    visit: "駐車できない場合は駐車料金の負担あり。土日祝・夜間は追加費用の場合あり",
    campaign: "エアコンクリーニングのページに割引キャンペーンの表示なし",
  },
  {
    name: "カジタク（スタンダード）",
    slug: "kajitaku",
    normal: "14,300円",
    normalMulti: "2台以上で1台11,550円",
    robot: "25,080円",
    robotMulti: "2台以上で1台18,900円",
    coat: "防カビ抗菌コート 無料（全プラン）",
    outdoor: "6,600円",
    visit: "駐車場料金0円（どの地域でも無料と記載）",
    campaign: "毎月19日・20日・29日・30日はクーポンコードの入力で5％OFF（オンラインショップの注文のみ・他のクーポンと併用不可・12月29日確認）",
  },
  {
    name: "ベアーズ",
    slug: "happy-bears",
    normal: "14,190円",
    normalMulti: "ページ内に記載なし",
    robot: "21,780円",
    robotMulti: "ページ内に記載なし",
    coat: "汚れ防止コーティング 2,200円／防カビコーティング 5,500円",
    outdoor: "5,500円",
    visit: "コインパーキング利用時は駐車料金の一部（1,018円〜2,037円）を負担",
    campaign: "「師走を避けて」大掃除キャンペーンを実施中（申込は2027年1月28日まで）。キャンペーンのページに、12月〜1月は価格が変動すると記載",
  },
  {
    name: "おそうじ革命",
    slug: "osouji-kakumei",
    normal: "9,980円",
    normalMulti: "2台目以降1台7,980円〜（最大2,000円引き）",
    robot: "18,700円",
    robotMulti: "2台目以降1台16,700円〜",
    coat: "防カビ抗菌コート 2,750円",
    outdoor: "3,300円（床置きの室外機のみ）",
    visit: "出張費・駐車場代などの追加料金なしと記載。全国一律価格",
    campaign: "確認日時点で掲載なし",
  },
  {
    name: "清風",
    slug: "seifu-ac",
    normal: "13,200円",
    normalMulti: "家庭用は記載なし（業務用のみ2〜3台割引あり）",
    robot: "18,700円",
    robotMulti: "記載なし",
    coat: "防カビ・抗菌コート 2,200円",
    outdoor: "5,500円",
    visit: "駐車場の用意が難しい場合、2,000円を上限に実費",
    campaign: "期間限定キャンペーンは実施せず、2021年からキャンペーン価格を通常価格として提供と記載",
  },
  {
    name: "アールクリーニング",
    slug: "r-cleaning",
    normal: "9,680円（1月10日受付分までの特別価格・通常価格19,350円）",
    normalMulti: "2台目以降1台9,350円（特別価格）",
    robot: "18,700円（特別価格・通常価格24,750円）",
    robotMulti: "ページ内に記載なし",
    coat: "防カビ・抗菌イオンコーティングを作業工程に含むと記載",
    outdoor: "4,510円（通常価格8,800円）",
    visit: "対象エリア内は無料。エリア外は出張料金3,000円〜。駐車スペースがない場合はパーキング料金を負担",
    campaign: "1月10日受付分までの特別価格を表示中（2027年1月1日確認）。12月に告知していた新春早割の案内は、同日の時点で公式トップページに表示なし",
  },
  {
    name: "おそうじLabo",
    slug: "osoji-labo",
    normal: "9,800円（初回限定8,800円）",
    normalMulti: "2台目以降1台7,800円",
    robot: "18,000円（初回限定17,000円）",
    robotMulti: "2台目以降1台16,000円",
    coat: "抗菌・防カビコート 2,200円（キャンペーン適用で0円・終了時期未定）",
    outdoor: "3,300円",
    visit: "対応エリア内は出張費無料・駐車料金は事業者負担と記載",
    campaign: "初回限定で総額から1,000円OFF。電話予約で500円OFFの表示あり",
  },
];

const diffRows = [
  { name: "おそうじ本舗", normal: "14,300円", robot: "24,200円", diff: "9,900円" },
  { name: "ダスキン", normal: "15,400円", robot: "26,400円", diff: "11,000円" },
  { name: "カジタク（スタンダード）", normal: "14,300円", robot: "25,080円", diff: "10,780円" },
  { name: "ベアーズ", normal: "14,190円", robot: "21,780円", diff: "7,590円" },
  { name: "おそうじ革命", normal: "9,980円", robot: "18,700円", diff: "8,720円" },
  { name: "清風", normal: "13,200円", robot: "18,700円", diff: "5,500円" },
  { name: "アールクリーニング", normal: "9,680円", robot: "18,700円", diff: "9,020円" },
  { name: "おそうじLabo", normal: "9,800円", robot: "18,000円", diff: "8,200円" },
];

const simRows = [
  { name: "おそうじ本舗", base: "24,200円", coat: "30,800円", note: "12,100円×2台＋防カビチタンコーティング3,300円×2台" },
  { name: "ダスキン", base: "25,300円", coat: "30,800円", note: "2台セット25,300円＋抗菌コート2,750円×2台" },
  { name: "カジタク（スタンダード）", base: "23,100円", coat: "23,100円", note: "11,550円×2台。防カビ抗菌コートは無料" },
  { name: "ベアーズ", base: "28,380円", coat: "39,380円", note: "14,190円×2台＋防カビコーティング5,500円×2台" },
  { name: "おそうじ革命", base: "17,960円〜", coat: "23,460円〜", note: "9,980円＋7,980円〜（最大割引時）＋防カビ抗菌コート2,750円×2台" },
  { name: "清風", base: "26,400円", coat: "30,800円", note: "13,200円×2台＋防カビ・抗菌コート2,200円×2台" },
  { name: "アールクリーニング", base: "19,030円", coat: "19,030円", note: "特別価格9,680円＋9,350円（1月10日受付分まで）。コーティングは作業工程に含む" },
  { name: "おそうじLabo", base: "17,600円", coat: "17,600円", note: "2台セット17,600円。コートはキャンペーンで0円。初回はさらに1,000円OFF" },
];

const linkCls = "text-sky-700 underline";

export default function CheapCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/cleaning-frequency/" },
          { name: "エアコンクリーニングを安く頼む方法", href: "/guide/cheap-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニングを安く頼む方法
            <br className="hidden md:block" />
            8社の公式料金を総額で比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2027-01-01">最終更新：2027年1月1日</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンクリーニングを安く頼むには、<strong className="font-semibold text-slate-900">2台以上をまとめて依頼する</strong>、<strong className="font-semibold text-slate-900">お掃除機能の有無を正しく伝える</strong>、<strong className="font-semibold text-slate-900">オプションと駐車料金を含めた総額で比べる</strong>の3点が効果的です。
            当サイトでは{UPDATED}に、クリーニング事業者8社の公式ページで壁掛けタイプの料金（税込）を確認し、同じ項目でそろえて比較しました。
            1台目の表示価格だけでなく、複数台割引や追加料金まで含めると、同じ2台の依頼でも総額に差が出ることが分かります。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">壁掛けタイプの料金の目安（{UPDATED}確認・税込）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>お掃除機能なし1台：<strong>9,680〜15,400円</strong>（初回限定価格を除く。9,680円は1月10日受付分までの特別価格）</li>
              <li>お掃除機能付き1台：<strong>18,000〜26,400円</strong>（お掃除機能なしより5,500〜11,000円高い）</li>
              <li>2台以上の依頼：8社中6社が複数台の割引料金を掲載</li>
              <li>防カビ・抗菌コート：0〜5,500円／台、室外機洗浄：3,300〜8,800円／台（通常価格）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">8社の壁掛けタイプの公式料金（{UPDATED}確認・税込）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の公式サイトのエアコンクリーニング（壁掛けタイプ）のページに表示されていた料金を、同じ項目でそろえました。料金はすべて税込です。掲載順は料金の順位ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[960px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">事業者</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能なし（1台）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能なし（複数台）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能付き（1台）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能付き（複数台）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">防カビ・抗菌コート</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">室外機</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">出張費・駐車料金</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">割引・キャンペーン</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">
                        {r.slug ? (
                          <Link href={`/company/${r.slug}/`} className={linkCls}>{r.name}</Link>
                        ) : (
                          r.name
                        )}
                      </td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.normal}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.normalMulti}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.robot}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.robotMulti}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.coat}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.outdoor}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.visit}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.campaign}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。ダスキンは幅120cm未満の料金です。ベアーズの料金は公式ページの料金欄に表示される金額です。アールクリーニングの特別価格は受付期限が何度か延長されており（12月10日→12月20日→12月31日→1月10日。2027年1月1日に再確認し、金額は12月22日と同じでした）、期限や金額が変わる場合があります。
              おそうじLabo（大阪府・兵庫県の一部）、アールクリーニング（東京都・埼玉県・神奈川県・千葉県）、清風（関東・関西・東海）は対応エリアが限られています。料金・キャンペーンは変更される場合があるため、ご依頼前に各社の公式サイトにて最新情報をご確認ください。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              おそうじ本舗とダスキンについては、天井埋め込みタイプやオプションを含む料金表を<Link href="/cost/cleaning-fee/" className={linkCls}>エアコンクリーニング料金の比較</Link>に掲載しています。
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="font-bold text-slate-800 mb-2">参考：上の8社とは別に確認した事業者（税込・確認日は下の出典に記載）</p>
              <p className="text-xs leading-6 text-slate-600 mb-3">
                上の表の8社（2026年12月22日確認）とは確認日が異なるため、8社の料金の範囲・試算には含めず、同じ項目でそろえて参考として掲載しています。
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm min-w-[960px] bg-white">
                  <thead>
                    <tr>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">事業者</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能なし（1台）</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能なし（複数台）</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能付き（1台）</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能付き（複数台）</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">防カビ・抗菌コート</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">室外機</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">出張費・駐車料金</th>
                      <th className="border border-slate-300 bg-slate-100 px-3 py-2">割引・キャンペーン</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">
                        {/* ASP: もしも 7744 承認後に設置 */}
                        <Link href="/company/osouji-nikotto/" className={linkCls}>おそうじニコッと</Link>
                      </td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">11,000円〜</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">エアコン単品の複数台割引は記載なし。好きな4か所を選べるニコッとプラン27,610円の施工事例に「エアコン4台」の掲載あり（台数条件はプランのページに記載なし）</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">16,500円〜（基本料金＋5,500円）</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">エアコンクリーニングのページに記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">エアコンクリーニングのページに記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">出張費・見積もり費用0円。駐車スペースがない場合は近隣コインパーキング代を負担</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">確認日時点で掲載なし</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">
                        <Link href="/company/house-cleaning-110/" className={linkCls}>ハウスクリーニング110番</Link>
                      </td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">15,200円〜（エアコン分解洗浄）</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">料金表に記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">19,600円〜（自動おそうじ付き）</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">料金表に記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">料金表に記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">料金表に記載なし</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">現地調査・見積もり無料（エリア・加盟店・現場状況により費用の場合あり）。一部地域で出張費用あり</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">確認日時点で掲載なし</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-400 break-all">
                ※出典：おそうじニコッと「エアコンクリーニング」https://osoujinikotto.site/service/aircon-cleaning/ ・「ニコッとプラン」https://osoujinikotto.site/service/nikotto-plan/ （2026年12月2日確認）。担当する加盟店により対応地域が異なります。名前の似た別の事業者がある点は<Link href="/company/osouji-nikotto/" className={linkCls}>おそうじニコッとのページ</Link>でご説明しています。ハウスクリーニング110番（運営：シェアリングテクノロジー株式会社・作業は加盟店）は「料金のご案内」https://www.hoycambiomibombilla.com/price/ （2026年12月14日確認）。
              </p>
            </div>
          </section>

          <section id="how" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">安く頼むための4つの方法</h2>

            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">1. 2台以上をまとめて依頼する</h3>
            <p className="text-sm leading-7 text-slate-700">
              8社のうち6社が、家庭用の壁掛けタイプで複数台の割引料金を掲載していました。お掃除機能なしの場合、1台あたりの値引き額はダスキンが2台セットで計5,500円（同社は「2台ご注文で5,500円おトク！」と記載）、おそうじ本舗が1台2,200円、おそうじLaboとおそうじ革命が2台目以降1台最大2,000円です。
              寝室とリビングなど、時期をそろえて同時に依頼すると総額を抑えやすくなります。なお、ダスキンは複数台料金を同一世帯でのサービスに限るとしています。
            </p>

            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">2. お掃除機能の有無を確認してから見積もる</h3>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              お掃除機能付きエアコンは、分解に時間がかかるため料金が高く設定されています。各社の1台目の料金差は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">事業者</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能なし</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">お掃除機能付き</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">差額</th>
                  </tr>
                </thead>
                <tbody>
                  {diffRows.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">{r.name}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.normal}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.robot}</td>
                      <td className="border border-slate-300 px-3 py-2 font-semibold">{r.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認・税込。当サイトが各社の公式料金から算出しました。アールクリーニングは特別価格（1月10日受付分まで）、おそうじLaboは初回割引前の価格で計算しています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              見分け方として、おそうじLabo・カジタク・ベアーズは、リモコンに「フィルターおそうじ」「手動掃除」などのボタンがあるかどうかを案内しています。おそうじLaboとカジタクは、本体の奥行きが30cm以上の場合もお掃除機能付きの可能性が高いとしています。
              また、おそうじ本舗は富士通のノクリアXシリーズとシャープのAirestシリーズを、お掃除機能の有無に関わらずお掃除機能付きと同じ価格で案内しています。おそうじLaboは、富士通のノクリアXなど一部の機種を一律27,000円とし、シャープのエアレストなど対応できない機種も挙げています（2026年12月23日確認）。申込み前に型番を確認しておくと、当日の料金変更を避けられます。
            </p>

            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">3. オプション・出張費・駐車料金を含めた総額で比べる</h3>
            <p className="text-sm leading-7 text-slate-700">
              1台目の価格が近くても、防カビ・抗菌コートの扱いは各社で異なります。カジタクは全プランで無料、アールクリーニングは作業工程に含むと記載し、おそうじLaboもキャンペーンで0円としている一方、ほかの事業者では2,200〜5,500円の有料オプションです。
              駐車料金も、清風は2,000円を上限に実費、ベアーズは1,018円〜2,037円の一部負担としているのに対し、カジタク・おそうじ革命・おそうじLaboは追加の負担なしと案内しています。
              集合住宅などで駐車スペースがない場合は、この差も総額に含めて比較することをおすすめします。
            </p>

            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">4. キャンペーン・初回割引・閑散期を利用する</h3>
            <p className="text-sm leading-7 text-slate-700">
              アールクリーニングの特別価格（「1月10日までの受付」と表示・2027年1月1日確認）のほか、{UPDATED}の確認時点では、おそうじLaboの初回限定価格（総額から1,000円OFF）、おそうじ本舗の大掃除キャンペーンが掲載されていました。おそうじ本舗のエアコンと室外機のセット（お掃除機能なし・2026年内の作業で19,800円）は、単品の合計（14,300円＋5,500円）と同額で、単品では3,300円の防カビチタンコーティングが無料で付きます。2027年1月6日〜31日の作業では、オフピーク割によりセットが17,600円になる計算です。カジタクは、毎月19日・20日・29日・30日にオンラインショップでクーポンコード「thanksday5」を入力すると5％OFFになると案内しています（天井埋め込み型は対象外・2026年12月29日確認）。
              時期については、おそうじ本舗が閑散期（1月〜2月頃）を、予約を取りやすく割引サービスも多い時期として案内しています。急ぎでない場合は、同社の「オフピーク割」（2027年1月6日〜31日の作業で、大掃除キャンペーンのセットがさらに2,200円引き）など、年明けの割引も比較の対象になります。ただし、ベアーズは12月〜1月に価格が変動すると案内しているため、年明けの依頼でも申込み時の金額をご確認ください。依頼時期の考え方は<Link href="/guide/cleaning-frequency/" className={linkCls}>エアコンクリーニングの頻度</Link>もあわせてご覧ください。
              なお、清風は期間限定キャンペーンを実施せず、2021年からキャンペーン価格を通常価格として提供していると記載しています。
            </p>
          </section>

          <section id="simulation" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">当サイトの試算：お掃除機能なし2台を依頼した場合の総額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              上の公式料金をもとに、壁掛けタイプ（お掃除機能なし）2台を同時に依頼した場合の総額を当サイトで計算しました。室外機洗浄・駐車料金・初回割引は含めていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">事業者</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">クリーニングのみ</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">防カビ系コート込み</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">計算の内訳</th>
                  </tr>
                </thead>
                <tbody>
                  {simRows.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.name}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.base}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top font-semibold">{r.coat}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs text-slate-600">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}時点の公式料金（税込。アールクリーニングは2027年1月1日に再確認）による当サイトの試算です。キャンペーン価格・特別価格は終了する場合があります。ベアーズは「防カビコーティング」（5,500円）で計算しています。各社のコーティングは名称・施工範囲が異なります。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              クリーニングのみの総額は17,600〜28,380円でしたが、コーティングを加えると30,800円で並ぶ事業者が3社ありました。コーティングを希望する場合は、無料または作業に含む事業者を選ぶと総額を抑えられます。
              ただし、洗浄の範囲は各社のプランによって異なります。たとえばカジタクには10,780円の「エアコンクリーニングライト」もありますが、本体の分解洗浄は行わず、熱交換器・シロッコファンなど本体内部は対象外とされています。料金を比べる際は、内部の高圧洗浄が含まれるプランどうしで比べることが大切です。
              洗浄範囲の違いは<Link href="/guide/disassembly-cleaning/" className={linkCls}>完全分解洗浄と通常洗浄の違い</Link>で詳しくご説明しています。
            </p>
          </section>

          <section id="market" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">マッチングサイトで個人事業者に依頼する場合</h2>
            <p className="text-sm leading-7 text-slate-700">
              <Link href="/company/kurashi-market/" className={linkCls}>くらしのマーケット</Link>のエアコンクリーニングのページでは、出店している事業者の料金をもとにした相場として、壁掛けタイプ1台¥8,000〜¥9,000、室外機洗浄¥3,000〜¥4,000、消臭抗菌コート¥1,500〜¥2,200、完全分解洗浄¥8,800〜¥15,000が表示されていました（税込・{UPDATED}時点の全国の掲載店舗の料金をもとに同サイトが算出）。「お掃除機能付き」は¥6,600〜¥8,000と1台の料金より低く表示されていますが、追加料金かどうかの説明は見当たりませんでした。
              料金は出店事業者ごとに異なるため、お掃除機能付きの料金や出張費の有無は、各事業者のページでご確認ください。
            </p>
          </section>

          <section id="diy" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご自身でできる範囲で費用を抑える</h2>
            <p className="text-sm leading-7 text-slate-700">
              エアフィルターの掃除はご自身で行うことができ、メーカー各社は約2週間に1回を目安として案内しています（<Link href="/guide/cleaning-frequency/" className={linkCls}>メーカー別の目安</Link>）。日頃のお手入れで汚れの蓄積を抑えておくと、業者に依頼する間隔を検討しやすくなります。
              一方、熱交換器や送風ファンなど内部の洗浄は、メーカー各社がご自身で行わず専門業者へ依頼するよう案内しています。手順と注意点は<Link href="/guide/diy-cleaning/" className={linkCls}>エアコン掃除を自分でできる範囲</Link>に掲載しています。
            </p>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="rounded-xl border border-slate-200 bg-white">
                  <summary className="cursor-pointer px-5 py-4 text-sm font-bold text-slate-800">{f.q}</summary>
                  <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="sources" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>おそうじ本舗「壁掛けタイプエアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/wall/</li>
              <li>おそうじ本舗「エアコンクリーニングの頻度は年１回！」https://www.osoujihonpo.com/guide/aircon/220216-01/</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>カジタク「エアコンクリーニング」https://www.kajitaku.com/house-cleaning/airconditioner/</li>
              <li>カジタク「お客さま感謝デー」https://www.kajitaku.com/lp/lp-00062-thanksday（2026年12月29日確認）</li>
              <li>おそうじ本舗「大掃除キャンペーン」https://www.osoujihonpo.com/campaign/yearend-oosouji/</li>
              <li>ベアーズ「エアコンクリーニング・お掃除」https://www.happy-bears.com/houseclean/aircon/</li>
              <li>ベアーズ「『師走を避けて』大掃除キャンペーン」https://www.happy-bears.com/campaign/105/</li>
              <li>おそうじ革命「エアコンクリーニング」https://www.osoujikakumei.jp/aircon-cleaning/</li>
              <li>エアコンクリーニング清風「料金一覧」https://seifu-ac.jp/menu/pricelist.html</li>
              <li>エアコンクリーニング清風「キャンペーン」https://seifu-ac.jp/campaign/</li>
              <li>アールクリーニング「エアコン（壁掛けタイプ）」https://r-cleaning.com/air-conditioner/（2027年1月1日確認）</li>
              <li>アールクリーニング「今年も開催！新春早割キャンペーン2027！」https://r-cleaning.com/news/detail.php?slug=new-year-campaign-2027（2026年12月22日確認。2027年1月1日の時点で公式トップページの案内は表示なし）</li>
              <li>おそうじLabo 公式サイト https://osojilabo.com/</li>
              <li>くらしのマーケット「エアコンクリーニング」https://curama.jp/aircon/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニング料金の比較" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度" },
                { href: "/guide/disassembly-cleaning/", label: "完全分解洗浄と通常洗浄の違い" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/ranking/", label: "エアコン修理・クリーニング業者の比較" },
                { href: "/guide/smell/", label: "エアコンの臭いの原因と対処" },
                { href: "/guide/auto-clean-function/", label: "お掃除機能付きエアコンは必要か" },
                { href: "/guide/cleaning-effect/", label: "エアコンクリーニングの効果と依頼の判断" },
                { href: "/company/osouji-honpo/", label: "おそうじ本舗の口コミ・評判" },
                { href: "/guide/casy-cleaning/", label: "CaSy（カジー）の口コミ・評判と料金" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-500 hover:text-sky-700 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
