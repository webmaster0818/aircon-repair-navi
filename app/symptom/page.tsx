import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import symptoms from "@/data/symptoms.json";

export const metadata: Metadata = {
  title: "エアコンの故障・症状から原因と対処法を探す｜症状別ガイド【2026年】",
  description:
    "エアコンが冷えない・水漏れ・異音・ガス漏れ・動かないなど、症状別に原因と自分でできる対処法、業者に頼むべきサイン、修理費用の目安（要見積もり）を解説しています。該当する症状を選択すると、原因と対処法をご確認いただける症状別ガイドの一覧です。",
  alternates: { canonical: "/symptom" },
};

// アイコンは2026-10-04に8点を同一スタイルで作り直した（512px/背景透過）。
// カードの色は変えず、全症状で同じ見た目に統一する（施主指示④）。
const iconMap: Record<string, string> = {
  "not-cooling": "/images/icons/icon-not-cooling.png",
  "water-leak": "/images/icons/icon-water-leak.png",
  noise: "/images/icons/icon-noise.png",
  "bad-smell": "/images/icons/icon-bad-smell.png",
  "not-starting": "/images/icons/icon-not-starting.png",
  "gas-leak": "/images/icons/icon-gas-leak.png",
  "remote-error": "/images/icons/icon-remote-error.png",
  "error-code": "/images/icons/icon-error-code.png",
};

const order = [
  "not-cooling",
  "water-leak",
  "noise",
  "gas-leak",
  "bad-smell",
  "not-starting",
  "remote-error",
  "error-code",
];

export default function SymptomHubPage() {
  const sorted = order
    .map((slug) => symptoms.find((s) => s.slug === slug))
    .filter((s): s is (typeof symptoms)[number] => Boolean(s));

  return (
    <>
      <Breadcrumb items={[{ name: "症状から探す", href: "/symptom" }]} />

      {/* Hero */}
      <section className="bg-[var(--color-brand)] text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">エアコンの症状から原因と対処法を探す</h1>
          <p className="text-[var(--color-brand-wash)] max-w-2xl text-sm md:text-base leading-[2]">
            エアコンの故障・トラブルは症状ごとに原因と対処法が異なります。該当する症状を選択すると、考えられる原因、ご自身でできる対処、業者への依頼を検討すべき症状、修理費用の目安をご確認いただけます。
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* Symptom grid */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">症状から探す（全{sorted.length}種類）</h2>
          <p className="text-sm text-gray-500 mb-6">該当する症状を選択してください。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sorted.map((s) => {
              const icon = iconMap[s.slug];
              return (
                <Link
                  key={s.slug}
                  href={`/symptom/${s.slug}`}
                  className="ac-card flex items-start gap-4 p-5 hover:border-[var(--color-brand)] hover:bg-[var(--color-brand-wash)] transition-colors"
                >
                  {icon && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={icon} alt="" width={80} height={80} className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
                  )}
                  <span className="flex-1">
                    <span className="block font-bold mb-1">{s.title}</span>
                    <span className="block text-xs text-[var(--color-ink-2)] line-clamp-2 leading-relaxed">{s.description}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Guides */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">関連ガイド</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/guide/heating-not-working/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">暖房が効かない原因と故障の見分け方</span>
              <span className="block text-xs text-gray-500">霜取り運転など故障ではない場合の確認手順</span>
            </Link>
            <Link href="/guide/error-code-mitsubishi/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">三菱(霧ヶ峰)のランプ点滅・エラー表示の意味</span>
              <span className="block text-xs text-gray-500">メーカー公式の情報にもとづく表示の意味と対処</span>
            </Link>
            <Link href="/guide/error-code-daikin/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">ダイキンのエラーコード一覧</span>
              <span className="block text-xs text-gray-500">メーカー公式の情報にもとづくエラーコードの意味と対処</span>
            </Link>
            <Link href="/cost/repair-price/"className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン修理費用の相場ガイド</span>
              <span className="block text-xs text-gray-500">症状・修理内容別の費用相場と見積もりのポイント</span>
            </Link>
            <Link href="/guide/noise" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの異音の原因と対処ガイド</span>
              <span className="block text-xs text-gray-500">ガガガ・カラカラなど音の種類別の原因と対処法</span>
            </Link>
            <Link href="/guide/louver-not-closing/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">ルーバー（風向板）が閉まらない原因</span>
              <span className="block text-xs text-gray-500">故障ではない場合の見分け方とリセット方法</span>
            </Link>
            <Link href="/guide/stops-midway/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンが途中で止まる原因</span>
              <span className="block text-xs text-gray-500">タイマー・霜取り・保護停止と故障の見分け方</span>
            </Link>
            <Link href="/guide/gas-overcharge/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">冷媒ガスの入れすぎ（過充填）</span>
              <span className="block text-xs text-gray-500">メーカー説明書の記載と規定量の決まり方</span>
            </Link>
            <Link href="/cost/fan-motor/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">ファンモーター交換の費用</span>
              <span className="block text-xs text-gray-500">日立・東芝・ダイキンの公式修理料金目安</span>
            </Link>
            <Link href="/guide/repair-scam/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン修理の詐欺・高額請求の対策</span>
              <span className="block text-xs text-gray-500">国民生活センターの相談事例と依頼前の確認点</span>
            </Link>
            <Link href="/guide/fire-insurance/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの故障と火災保険</span>
              <span className="block text-xs text-gray-500">落雷・台風・電気的事故の補償と対象外の条件</span>
            </Link>
            <Link href="/guide/installation-trouble/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">取り付け工事のトラブルの対処</span>
              <span className="block text-xs text-gray-500">室内機の脱落・施工不良の紛争事例と依頼前の確認点</span>
            </Link>
            <Link href="/guide/ten-years-no-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンを10年掃除していない場合</span>
              <span className="block text-xs text-gray-500">業者5社の受付条件とクリーニングか買い替えかの判断</span>
            </Link>
            <Link href="/guide/cleaning-failure/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンクリーニングの失敗を防ぐ方法</span>
              <span className="block text-xs text-gray-500">国民生活センターの相談事例と業者5社の補償規定</span>
            </Link>
            <Link href="/guide/error-code-hitachi/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">日立(白くまくん)のランプ点滅の意味</span>
              <span className="block text-xs text-gray-500">タイマーランプ・みはりランプの回数別一覧と公式の修理料金</span>
            </Link>
            <Link href="/guide/error-code-toshiba/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">東芝(大清快)のエラー表示の意味</span>
              <span className="block text-xs text-gray-500">公式が公表している表示と故障ではない点滅</span>
            </Link>
            <Link href="/guide/error-code-panasonic/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">パナソニック(エオリア)のエラーコード一覧</span>
              <span className="block text-xs text-gray-500">H11・F91など公式FAQの18コードと確認方法</span>
            </Link>
            <Link href="/guide/error-code-sharp/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">シャープのエラー番号の確認方法</span>
              <span className="block text-xs text-gray-500">ランプ点滅の読み方と公式の故障診断ナビの内容</span>
            </Link>
            <Link href="/guide/error-code-fujitsu/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">富士通（ゼネラル）のランプ点滅の意味</span>
              <span className="block text-xs text-gray-500">点滅回数の一覧と形名からの生産年度の調べ方</span>
            </Link>
            <Link href="/guide/iris-ohyama-repair/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">アイリスオーヤマのエアコン修理</span>
              <span className="block text-xs text-gray-500">申し込み方法・訪問点検の費用・エラーコード</span>
            </Link>
            <Link href="/cost/installation/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン取り付け費用の目安</span>
              <span className="block text-xs text-gray-500">量販店4社の標準工事費・追加工事費と総額試算</span>
            </Link>
            <Link href="/guide/weak-airflow/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの風が弱い原因</span>
              <span className="block text-xs text-gray-500">メーカー7社の確認項目と修理が必要な場合</span>
            </Link>
            <Link href="/guide/compressor-failure/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">コンプレッサー（圧縮機）の故障</span>
              <span className="block text-xs text-gray-500">症状の見分け方とメーカー5社の修理料金</span>
            </Link>
            <Link href="/guide/fire-risk/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの発火・火災の原因と予防</span>
              <span className="block text-xs text-gray-500">NITEの事故データと異常時の対処</span>
            </Link>
            <Link href="/guide/broken-heat-measures/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンが壊れたときの暑さ対策</span>
              <span className="block text-xs text-gray-500">修理までの過ごし方と救急車を呼ぶ目安</span>
            </Link>
            <Link href="/guide/online-purchase-installation/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">通販で買う場合の取り付け工事</span>
              <span className="block text-xs text-gray-500">通販4社の標準工事の範囲と追加料金の払い方</span>
            </Link>
            <Link href="/guide/parts-names/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの部品の名称と役割</span>
              <span className="block text-xs text-gray-500">室内機・室外機の各部とメーカー別の呼び方</span>
            </Link>
            <Link href="/guide/outdoor-unit-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの室外機の掃除方法</span>
              <span className="block text-xs text-gray-500">メーカー7社が案内する自分でできる範囲</span>
            </Link>
            <Link href="/guide/internal-clean/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの内部クリーンとは</span>
              <span className="block text-xs text-gray-500">メーカー7社の運転時間・電気代</span>
            </Link>
            <Link href="/guide/piping-cover/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの配管カバーは必要か</span>
              <span className="block text-xs text-gray-500">テープ巻きとの違いと料金</span>
            </Link>
            <Link href="/guide/vacuum-pumping/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの真空引きとは</span>
              <span className="block text-xs text-gray-500">メーカー5社の据付説明書の時間と真空度</span>
            </Link>
            <Link href="/guide/subsidy/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの補助金（2026年度）</span>
              <span className="block text-xs text-gray-500">国・東京都・市区5件の金額と条件</span>
            </Link>
            <Link href="/guide/2027-problem/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの2027年問題とは</span>
              <span className="block text-xs text-gray-500">新しい省エネ基準と今のエアコンへの影響</span>
            </Link>
            <Link href="/guide/installation-time/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの取り付け時間</span>
              <span className="block text-xs text-gray-500">公式の目安と長くなる条件</span>
            </Link>
            <Link href="/guide/dedicated-outlet/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの専用コンセントは必要か</span>
              <span className="block text-xs text-gray-500">100V・200Vの形状と延長コードの禁止</span>
            </Link>
            <Link href="/guide/insect-cap/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの防虫キャップは必要か</span>
              <span className="block text-xs text-gray-500">ドレンホースの虫対策と注意点</span>
            </Link>
            <Link href="/guide/kurashi-market-installation/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">くらしのマーケットでエアコン取り付け</span>
              <span className="block text-xs text-gray-500">相場表示・キャンセル料・補償</span>
            </Link>
            <Link href="/guide/installation-license/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン取り付けに資格は必要か</span>
              <span className="block text-xs text-gray-500">電気工事士が必要な作業・不要な作業</span>
            </Link>
            <Link href="/guide/free-collection/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの無料回収は大丈夫か</span>
              <span className="block text-xs text-gray-500">無許可業者の見分け方と正しい処分方法</span>
            </Link>
            <Link href="/guide/rental-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">賃貸のエアコンクリーニングは誰が負担するか</span>
              <span className="block text-xs text-gray-500">ガイドラインの目安と特約の確認点</span>
            </Link>
            <Link href="/guide/cockroach/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンからゴキブリが入る経路と対策</span>
              <span className="block text-xs text-gray-500">配管穴・ドレンホース・殺虫剤の注意</span>
            </Link>
            <Link href="/guide/moving-cost/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの引っ越し（移設）費用</span>
              <span className="block text-xs text-gray-500">取り外し・取り付けの料金と頼み先</span>
            </Link>
            <Link href="/guide/breaker-trips/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンでブレーカーが落ちる原因と対処</span>
              <span className="block text-xs text-gray-500">契約アンペア・セーブ運転・漏電の見分け方</span>
            </Link>
            <Link href="/guide/heating-smell/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの暖房が臭い原因と対処</span>
              <span className="block text-xs text-gray-500">においの種類別の見分け方と試運転</span>
            </Link>
            <Link href="/guide/cleaning-detergent/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン掃除に使える洗剤</span>
              <span className="block text-xs text-gray-500">メーカー5社の取扱説明書で比較</span>
            </Link>
            <Link href="/guide/kurashi-market-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">くらしのマーケットのエアコンクリーニング料金</span>
              <span className="block text-xs text-gray-500">相場表示・掲載価格の分布・キャンセル料</span>
            </Link>
            <Link href="/guide/mold-prevention/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンのカビ予防</span>
              <span className="block text-xs text-gray-500">乾燥運転の時間とフィルター掃除の目安</span>
            </Link>
            <Link href="/guide/eolia-kabi-mihari/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エオリアのカビみはりとは</span>
              <span className="block text-xs text-gray-500">停止中に動く条件と対応シリーズ</span>
            </Link>
            <Link href="/guide/hitachi-freeze-wash/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">日立の凍結洗浄とは</span>
              <span className="block text-xs text-gray-500">動く条件・時間・電気代と使い方</span>
            </Link>
            <Link href="/guide/pipe-reuse/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの配管は再利用できるか</span>
              <span className="block text-xs text-gray-500">メーカーの条件と洗浄が要る場合</span>
            </Link>
            <Link href="/guide/outdoor-unit-location/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン室外機の設置場所</span>
              <span className="block text-xs text-gray-500">必要なスペースと避ける場所</span>
            </Link>
            <Link href="/guide/outdoor-unit-ceiling/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">室外機の天吊り（公団吊り）の工事費</span>
              <span className="block text-xs text-gray-500">販売店3社の料金と修理費の差</span>
            </Link>
            <Link href="/guide/floor-standing-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">床置きエアコンのクリーニング料金</span>
              <span className="block text-xs text-gray-500">対応する業者と壁掛けとの価格差</span>
            </Link>
            <Link href="/guide/window-aircon-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">窓用エアコンのクリーニング</span>
              <span className="block text-xs text-gray-500">対応業者の料金と自分でできるお手入れ</span>
            </Link>
            <Link href="/guide/panasonic-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">パナソニックのエアコンクリーニング料金</span>
              <span className="block text-xs text-gray-500">2つのコースの違いと対象外の機種</span>
            </Link>
            <Link href="/guide/cainz-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">カインズのエアコンクリーニング料金</span>
              <span className="block text-xs text-gray-500">台数別の料金と申し込みの流れ</span>
            </Link>
            <Link href="/guide/used-aircon-installation/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">中古エアコンの取り付け</span>
              <span className="block text-xs text-gray-500">依頼先・料金の目安と購入前の確認事項</span>
            </Link>
            <Link href="/guide/vent-water-droplets/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの吹き出し口に水滴がつく原因</span>
              <span className="block text-xs text-gray-500">風向板の向き・湿度と試す順番</span>
            </Link>
            <Link href="/guide/pipe-hole-position/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの配管穴の位置と大きさ</span>
              <span className="block text-xs text-gray-500">穴径φ65mmと買い替え時の確認点</span>
            </Link>
            <Link href="/guide/condo-installation/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">マンションでのエアコン取り付け</span>
              <span className="block text-xs text-gray-500">管理規約で申請が要る工事と室外機の置き場所</span>
            </Link>
            <Link href="/guide/installation-timing/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの取り付け時期</span>
              <span className="block text-xs text-gray-500">月別の価格の動きと工事が混み合う時期</span>
            </Link>
            <Link href="/guide/outdoor-unit-rust/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">室外機の錆と塩害対策</span>
              <span className="block text-xs text-gray-500">耐塩害仕様の目安と点検を頼む目安</span>
            </Link>
            <Link href="/guide/r22/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">R22のエアコンは使い続けられるか</span>
              <span className="block text-xs text-gray-500">生産全廃後の修理と買い替えの判断</span>
            </Link>
            <Link href="/guide/leak-after-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンクリーニング後に水漏れした場合</span>
              <span className="block text-xs text-gray-500">確認の手順と依頼先への連絡期限</span>
            </Link>
            <Link href="/guide/smell-after-cleaning/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンクリーニング後も臭いが残る場合</span>
              <span className="block text-xs text-gray-500">業者・メーカーの公式回答と連絡前の確認</span>
            </Link>
            <Link href="/guide/mold-health/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンのカビによる健康被害</span>
              <span className="block text-xs text-gray-500">関係するとされる病気と掃除の目安</span>
            </Link>
            <Link href="/guide/pokopoko-noise/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンのポコポコ音の原因と止め方</span>
              <span className="block text-xs text-gray-500">メーカー5社の説明と逆流防止弁</span>
            </Link>
            <Link href="/guide/outdoor-unit-water/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの室外機から水が出る原因</span>
              <span className="block text-xs text-gray-500">冷房・暖房別の見分け方</span>
            </Link>
            <Link href="/guide/test-run/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコンの試運転のやり方</span>
              <span className="block text-xs text-gray-500">冷房の設定温度と時間をメーカー4社で比較</span>
            </Link>
            <Link href="/guide/rental-hole-drilling/" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">賃貸でエアコンの穴あけはできるか</span>
              <span className="block text-xs text-gray-500">承諾の取り方と退去時の負担</span>
            </Link>
            <Link href="/ranking" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">エアコン修理業者ランキング</span>
              <span className="block text-xs text-gray-500">編集部が比較した修理業者の一覧</span>
            </Link>
            <Link href="/cost/repair-price" className="block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-sky-300 hover:shadow-md transition-all">
              <span className="block font-bold text-slate-900 mb-1">修理費用の詳細</span>
              <span className="block text-xs text-gray-500">部位別の修理価格と買い替え判断の目安</span>
            </Link>
          </div>
        </section>

        <p className="text-xs text-gray-400">
          ※掲載している原因・対処法は一般的な知見にもとづくもので、すべてのケースに当てはまるものではありません。費用は目安であり、実際の金額は症状・機種・地域・業者によって変動します。正確な金額は見積もりにてご確認ください。
        </p>
      </div>
    </>
  );
}
