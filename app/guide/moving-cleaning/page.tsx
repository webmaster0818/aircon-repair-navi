import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "引っ越しとエアコンクリーニング｜引越し会社5社の対応・料金と退去時の負担（国交省ガイドライン）を公式で確認【2026年12月確認】",
  description:
    "引っ越しに合わせたエアコンクリーニングについて、引越し大手5社のオプションの有無と料金、ダスキン・おそうじ本舗の料金、退去時のエアコン内部洗浄の負担（国交省ガイドライン）を公式資料で確認して整理しました。",
  alternates: { canonical: "/guide/moving-cleaning/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "引越し会社にエアコンクリーニングを頼めますか？",
    a: "2026年12月5日に引越し大手5社の公式サイトを確認したところ、サカイ引越センター・アート引越センター・日本通運・ハート引越センターの4社がエアコンのクリーニング（洗浄）をオプションとして案内していました。料金を公式に掲載していたのは、ダスキンの案内資料を載せているサカイ引越センターだけで、ほかの3社は見積もりでの確認になります。アリさんマークの引越社のオプション一覧には、エアコンクリーニングの記載はありませんでした。",
  },
  {
    q: "賃貸の退去時に、エアコンクリーニング代を払う必要はありますか？",
    a: "国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」では、エアコンの内部洗浄は、喫煙等による臭いなどが付着していない限り賃貸人（貸主）の負担とすることが妥当とされています。ただし、同省の参考資料（令和5年3月）は、実務ではエアコンクリーニング特約が締結されることが多いとしています。契約書の特約の内容をご確認ください。",
  },
  {
    q: "引越し会社経由とクリーニング専門業者では、どちらが安いですか？",
    a: "サカイ引越センターのオプションはダスキンの資料で案内されており、壁掛け（お掃除機能なし）1台15,400円と、ダスキンの標準料金と同じ金額です。おそうじ本舗の壁掛け（お掃除機能なし）は14,300円です（いずれも税込・2026年12月5日確認）。アート・日本通運・ハートは料金が非公開のため、見積もりを取って比べる必要があります。",
  },
  {
    q: "取り外す前に自分でエアコン内部を洗浄してもよいですか？",
    a: "メーカーは自分での内部洗浄をしないよう案内しています。パナソニックは「お客様ご自身でエアコン内部の洗浄をしないでください」とし、最悪の場合は発煙・発火に至るおそれがあると説明しています。ダイキンの取扱説明書も「エアコン内部の洗浄には、専門技術が必要です」としています。フィルターなど取扱説明書に載っているお手入れの範囲にとどめてください。",
  },
];

const movers = [
  { name: "サカイ引越センター", offer: "あり（オプション一覧に「エアコンのクリーニング」）", price: "壁掛け お掃除機能なし1台15,400円・2台セット25,300円／お掃除機能付き1台26,400円・2台セット47,300円（ダスキンの案内資料・税込参考料金）" },
  { name: "アート引越センター", offer: "あり（壁掛け洗浄と分解洗浄の2コース）", price: "公式ページに記載なし（要見積もり）" },
  { name: "日本通運", offer: "あり（取り外したエアコンを専門工場で分解クリーニング）", price: "公式ページに記載なし（要見積もり）" },
  { name: "ハート引越センター", offer: "あり（分解洗浄をグループ会社で対応）", price: "公式ページに記載なし（要見積もり）" },
  { name: "アリさんマークの引越社", offer: "オプション一覧に記載なし（ハウスクリーニング・電気工事の記載はあり）", price: "—" },
];

const cleaners = [
  { name: "ダスキン", normal: "15,400円", robot: "26,400円", note: "料金は加盟店によって異なる場合あり。1回あたり11,000円以上で受付" },
  { name: "おそうじ本舗", normal: "14,300円", robot: "24,200円", note: "2台以上は1台12,100円（お掃除機能なし）・22,000円（付き）" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function MovingCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/moving-cleaning/" },
          { name: "引っ越しとエアコンクリーニング", href: "/guide/moving-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            引っ越しに合わせたエアコンクリーニング
            <br className="hidden md:block" />
            引越し会社の対応・料金と退去時の負担
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            引っ越しに合わせてエアコンクリーニングを頼む方法は、<strong className="font-semibold text-slate-900">引越し会社のオプションを使う方法と、クリーニング専門業者に別に頼む方法</strong>の2つです。
            当サイトでは{UPDATED}に引越し大手5社の公式サイトを確認し、エアコンクリーニングの案内の有無と料金を一覧にしました。あわせて、クリーニング専門業者の料金と、賃貸の退去時にエアコン内部洗浄の費用を誰が負担するか（国土交通省のガイドライン）を整理しています。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>引越し大手5社のうち4社がエアコンのクリーニングをオプションで案内</li>
              <li>料金を公式に載せているのはサカイ引越センター（ダスキンの資料：壁掛け15,400円〜）のみ</li>
              <li>アート・日本通運・ハートは料金非公開で要見積もり</li>
              <li>国交省ガイドラインでは、退去時のエアコン内部洗浄は喫煙等の臭いがなければ貸主負担が妥当</li>
              <li>ただし実務ではエアコンクリーニング特約が多い（国交省 参考資料）＝契約書の確認が必要</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="movers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">引越し大手5社のエアコンクリーニングの対応</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className={th}>引越し会社</th>
                    <th className={th}>エアコンクリーニングの案内</th>
                    <th className={th}>公式に掲載されている料金</th>
                  </tr>
                </thead>
                <tbody>
                  {movers.map((m) => (
                    <tr key={m.name}>
                      <td className={`${td} font-semibold`}>{m.name}</td>
                      <td className={td}>{m.offer}</td>
                      <td className={td}>{m.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式サイトのオプションページ（{UPDATED}確認）。サカイ引越センターの料金は、同社サイトに掲載されているダスキン作成の資料「新生活はダスキンで快適にスタート」の標準料金（家庭用壁掛けタイプ・幅120cm未満）です。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              サカイ引越センターは「お引っ越しは、エアコンを取り外せる数少ないチャンス」、日本通運は「引越しの時こそクリーニングのチャンスです」と案内しています。日本通運の分解クリーニングは、取り外したエアコンを持ち帰り、専門の工場でパーツ単位まで分解して洗浄する方式と説明されています。
              引越し会社経由で頼むと、取り外し・取り付けとクリーニングの日程を1回の申し込みでまとめられます。料金を比べたい場合は、引越しの見積もりの際にクリーニングの料金も書面で出してもらうと判断しやすくなります。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              国民生活センターには、エアコンの脱着などの附帯サービスが引越料金に含まれていると思っていたら別途請求された、という相談が寄せられています（<Link href="/guide/installation-trouble/" className="text-sky-700 underline">エアコン取り付け工事のトラブル</Link>でご紹介しています）。クリーニングを付ける場合も、引越料金とは別の費用かどうかを見積もりの段階でご確認ください。
            </p>
          </section>

          <section id="cleaners" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニング専門業者に頼む場合の料金（壁掛け1台・税込）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>依頼先</th>
                    <th className={th}>お掃除機能なし</th>
                    <th className={th}>お掃除機能付き</th>
                    <th className={th}>補足</th>
                  </tr>
                </thead>
                <tbody>
                  {cleaners.map((c) => (
                    <tr key={c.name}>
                      <td className={`${td} font-semibold`}>{c.name}</td>
                      <td className={td}>{c.normal}</td>
                      <td className={td}>{c.robot}</td>
                      <td className={td}>{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：ダスキン「エアコンクリーニング（壁掛けタイプ）」、おそうじ本舗「壁掛けタイプエアコンクリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダスキン・おそうじ本舗とも、引越し前後の部屋の清掃メニュー（ダスキンの引越し清掃、おそうじ本舗の「お引越し前・後まるごとクリーニング」）にはエアコンが含まれておらず、エアコンクリーニングは別メニューで申し込む形です。おそうじ本舗は、引越し前の部屋と引越し後の部屋の両方を頼む場合は2回の注文になると案内しています。
              ほかの事業者の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>に掲載しています。
            </p>
          </section>

          <section id="rental" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">賃貸の退去時：エアコン内部洗浄の費用は誰が負担するか</h2>
            <p className="text-sm leading-7 text-slate-700">
              国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」は、エアコンの内部洗浄を「通常の使用でも発生するもの」に分類し、次のように考え方を示しています。
            </p>
            <blockquote className="mt-3 border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">
              喫煙等による臭い等が付着していない限り、通常の生活において必ず行うとまでは言い切れず、賃借人の管理の範囲を超えているので、賃貸人負担とすることが妥当と考えられる。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」別表1（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              一方で、同省の「『原状回復をめぐるトラブルとガイドライン』に関する参考資料」（令和5年3月）は、令和4年のアンケートで、実務で締結されることが多い特約としてハウスクリーニング特約とエアコンクリーニング特約が挙げられたとしています。
              退去時にクリーニング代を請求された場合は、まず賃貸借契約書にエアコンクリーニングの特約があるかをご確認ください。賃貸住宅のエアコンの扱いは<Link href="/guide/rental-cleaning/" className="text-sky-700 underline">賃貸のエアコンクリーニングは誰が負担するか</Link>と<Link href="/guide/rental-hole-drilling/" className="text-sky-700 underline">賃貸でエアコンの穴あけはできるか</Link>でもご説明しています。
            </p>
          </section>

          <section id="diy" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">取り外し・移設の前に自分でしてよいこと・しないこと</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>取り外し・移設</strong>：ダイキンの取扱説明書は「お客様自身でエアコンの据付けや移動、修理、再設置はしない」としています。パナソニックも、引越しや別室への移設は販売店に相談するよう案内しています</li>
              <li><strong>内部の洗浄</strong>：ダイキンは「エアコン内部の洗浄には、専門技術が必要です」、パナソニックは「お客様ご自身でエアコン内部の洗浄をしないでください」としています</li>
              <li><strong>自分でできる範囲</strong>：フィルターなど、取扱説明書のお手入れのページに載っている部品の掃除</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              移設の費用と工事の流れは<Link href="/guide/moving-cost/" className="text-sky-700 underline">エアコンの移設費用</Link>で、配管を使い回せるかどうかは<Link href="/guide/pipe-reuse/" className="text-sky-700 underline">エアコンの配管は再利用できるか</Link>でご説明しています。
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
              <li>サカイ引越センター「オプションサービス」https://www.hikkoshi-sakai.co.jp/plan/option/index.html</li>
              <li>サカイ引越センター掲載資料（ダスキン）「新生活はダスキンで快適にスタート」https://www.hikkoshi-sakai.co.jp/plan/option/r2mrro00000016pg-att/cleanservice.pdf</li>
              <li>アート引越センター「エアコン」https://www.the0123.com/option/option/aircon.html</li>
              <li>日本通運「エアコン工事」https://www.nipponexpress.com/jp/ja/site/hikkoshi/optional/airconditioner/</li>
              <li>ハート引越センター「クリーニング」https://www.hikkoshi8100.com/service/option/cleaning/</li>
              <li>アリさんマークの引越社「便利なプラン」https://www.2626.co.jp/convenient_plan/</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>ダスキン「引越し清掃」https://www.duskin.jp/servicemaster/campaign/hikkoshi/</li>
              <li>おそうじ本舗「壁掛けタイプエアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/wall/</li>
              <li>おそうじ本舗「お引越し前・後まるごとクリーニング」https://www.osoujihonpo.com/house-cleaning/pack/move/</li>
              <li>国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」https://www.mlit.go.jp/common/001016469.pdf</li>
              <li>国土交通省「『原状回復をめぐるトラブルとガイドライン』に関する参考資料」（令和5年3月）https://www.mlit.go.jp/jutakukentiku/house/content/001611293.pdf</li>
              <li>パナソニック「エアコン サポート」https://panasonic.jp/aircon/support.html</li>
              <li>ダイキン工業 ルームエアコン取扱説明書（AN255AEBKSW ほか）</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/moving-cost/", label: "エアコンの移設費用" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/rental-cleaning/", label: "賃貸のエアコンクリーニングの負担" },
                { href: "/guide/pipe-reuse/", label: "エアコンの配管は再利用できるか" },
                { href: "/guide/cleaning-estimate/", label: "エアコンクリーニングの見積もりで確認すること" },
                { href: "/guide/casy-cleaning/", label: "CaSy（カジー）のエアコンクリーニング料金" },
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
