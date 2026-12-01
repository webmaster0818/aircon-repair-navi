import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの2027年問題とは｜新しい省エネ基準の内容と今のエアコンの使用・修理への影響を資源エネルギー庁の資料で確認【2026年12月確認】",
  description:
    "エアコンの2027年問題を資源エネルギー庁の公式ページで確認しました。2027年4月から壁掛形の新しい省エネ基準が始まりますが、今のエアコンは引き続き使え、修理ができなくなることもないとされています。区分ごとの目標APFと価格への影響も掲載しています。",
  alternates: { canonical: "/guide/2027-problem/" },
};

const UPDATED = "2026年12月1日";

const faqs = [
  {
    q: "エアコンの2027年問題とは何ですか？",
    a: "省エネ法（省エネ・非化石転換法）のトップランナー制度により、2027年4月から家庭用エアコン（壁掛形）の新しい省エネ基準（2027年度基準）が始まり、基準が引き上げられることを指して使われている言葉です。壁掛形以外とマルチタイプは2029年度基準です（資源エネルギー庁、2026年12月1日確認）。",
  },
  {
    q: "2027年以降、今使っているエアコンは使えなくなりますか？",
    a: "使えなくなりません。資源エネルギー庁は、トップランナー制度はメーカーなどに適用される制度であり「ご家庭において現在使用しているエアコンを買い替える必要はありません。引き続き、ご使用になれます」としています（2026年12月1日確認）。",
  },
  {
    q: "2027年以降は今のエアコンの修理ができなくなりますか？",
    a: "資源エネルギー庁は「2027年度基準により、現在お使いのエアコンの修理ができなくなることはありません」としています。メーカーごとに製造完了後の部品保有期間（約10年間）が設定されており、その期間は修理が可能であることが一般的と説明しています（2026年12月1日確認）。",
  },
  {
    q: "基準を満たさない安いエアコンは販売できなくなりますか？",
    a: "資源エネルギー庁は「2027年度以降に、基準値を満たさない製品の製造・出荷を禁止するものではありません」としています。トップランナー制度は、メーカーが年度ごとに出荷する製品全体で基準値を満たすことを求める制度で、出荷台数を踏まえた平均値で評価されます（2026年12月1日確認）。",
  },
  {
    q: "エアコンの価格は上がりますか？",
    a: "資源エネルギー庁は、メーカーにもよるものの、省エネ性能の向上に伴い販売価格が上がる可能性があるとしています。一方で、6畳用（2.2kW機）では年間約2,760円、14畳向け（4.0kW機）では年間約12,600円の光熱費の削減が期待されると試算しています（2026年12月1日確認）。具体的な値上げ幅の公式な発表は、当サイトが確認した範囲では見つかりませんでした。",
  },
];

const targets = [
  { kind: "壁掛形", year: "2027年度", apf: "2.2〜3.6kW：6.6／4.0kW：6.6／4.5kW：6.5／5.0kW：6.4／5.6kW：6.3／6.3kW：6.1／7.1kW：5.9／8.0kW：5.7／9.0kW：5.5" },
  { kind: "壁掛形（寒冷地仕様）", year: "2027年度", apf: "2.2〜3.6kW：6.2／4.0kW：6.2／4.5kW：6.1／5.0kW：6.0／5.6kW：5.9／6.3kW：5.7／7.1kW：5.5／8.0kW：5.3／9.0kW：5.1" },
  { kind: "壁掛形以外", year: "2029年度", apf: "区分Ⅴ：5.4／区分Ⅵ：5.0／区分Ⅶ：4.5" },
  { kind: "マルチタイプ", year: "2029年度", apf: "区分Ⅷ：5.6／区分Ⅸ：5.6／区分Ⅹ：5.5" },
];

export default function Problem2027Page() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/2027-problem/" },
          { name: "エアコンの2027年問題とは", href: "/guide/2027-problem/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">買い替えガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの2027年問題とは
            <br className="hidden md:block" />
            新しい省エネ基準と今のエアコンへの影響
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-01">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの2027年問題とは、<strong className="font-semibold text-slate-900">2027年4月から家庭用エアコン（壁掛形）の新しい省エネ基準が始まること</strong>を指して使われている言葉です。
            資源エネルギー庁は、今お使いのエアコンは引き続き使え、修理ができなくなることもないと説明しています。
            本記事では、当サイトが{UPDATED}に資源エネルギー庁の公式ページとメーカーの資料で確認した内容をもとに、基準の中身と、修理・買い替えを考えるときの目安をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">2027年度基準の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>開始：<strong>2027年4月</strong>（壁掛形）。壁掛形以外・マルチタイプは2029年度基準</li>
              <li>今のエアコン：<strong>買い替える必要はなく、引き続き使える</strong></li>
              <li>修理：<strong>基準により修理ができなくなることはない</strong>（部品保有期間は約10年間が一般的）</li>
              <li>販売：<strong>基準未満の製品の製造・出荷を禁止するものではない</strong>（メーカーごとの平均で評価）</li>
              <li>価格：<strong>上がる可能性がある</strong>。光熱費は2.2kW機で年間約2,760円の削減の試算</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="what" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2027年度基準の内容</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              資源エネルギー庁によると、省エネ・非化石転換法に基づく「トップランナー制度」により、2027年4月からエアコンの新たな省エネ基準（2027年度基準）が始まり、基準が引き上げられます。
              エアコンの省エネ性能は「通年エネルギー消費効率（APF）」で表され、値が大きいほど省エネ性能が高いことを意味します。
            </p>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              6畳用（2.2kW機）では、2010年度基準のAPF5.8から2027年度基準のAPF6.6に引き上げられます。日立が公開している資料の目標基準値は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">種類</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">目標年度</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">目標APF（代表的な冷房能力）</th>
                  </tr>
                </thead>
                <tbody>
                  {targets.map((r) => (
                    <tr key={r.kind}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.kind}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.year}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.apf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典：日立「家庭用エアコンディショナーの省エネ目標基準値について」（{UPDATED}確認）。区分Ⅲ・Ⅳ（4.0kW以上の壁掛形）は算定式から算出した値として記載されています。区分の定義は資源エネルギー庁の資料をご確認ください。
            </p>
          </section>

          <section id="impact" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">今のエアコンの使用・修理への影響</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>使用</strong>：トップランナー制度は製品を製造・出荷するメーカーなどに適用される制度で、資源エネルギー庁は「ご家庭において現在使用しているエアコンを買い替える必要はありません」としています</li>
              <li><strong>修理</strong>：「2027年度基準により、現在お使いのエアコンの修理ができなくなることはありません」とされています。修理できる期間は、メーカーが製造完了後に設けている部品保有期間（約10年間）が目安です</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              つまり、2027年度基準の開始そのものは、修理か買い替えかの判断を急ぐ理由にはなりません。判断の目安は、使用年数と部品保有期間、修理費用です。
              修理と買い替えの費用の比べ方は<Link href="/cost/replace-vs-repair/" className="text-sky-700 underline">修理と買い替えの比較</Link>に、寿命の考え方は<Link href="/guide/lifespan/" className="text-sky-700 underline">エアコンの寿命</Link>に掲載しています。
            </p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">販売と価格への影響</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              資源エネルギー庁は、2027年度以降に基準値を満たさない製品の製造・出荷を禁止するものではないとしています。トップランナー制度は、メーカーが年度ごとに出荷する製品全体の平均（出荷台数を踏まえた平均値）で評価されるためです。
            </p>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              価格については、メーカーにもよるものの、省エネ性能の向上に伴い販売価格が上がる可能性があるとしています。一方で、資源エネルギー庁の試算では、2027年度基準を満たした製品は次のように光熱費が下がるとされています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[480px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">機種</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">年間の光熱費の削減</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">使用期間全体（約14年）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2">6畳用（2.2kW機）</td>
                    <td className="border border-slate-300 px-3 py-2">約2,760円</td>
                    <td className="border border-slate-300 px-3 py-2">約4万円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2">14畳向け（4.0kW機）</td>
                    <td className="border border-slate-300 px-3 py-2">約12,600円</td>
                    <td className="border border-slate-300 px-3 py-2">約18万円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※資源エネルギー庁の試算（現行の2010年度基準との比較・2023〜2025年の電力料金の平均31.75円/kWhで算出）。使用期間は内閣府「消費動向調査」の平均使用年数（約14年）によるものと説明されています。具体的な値上げ幅の公式な発表は、当サイトが{UPDATED}に確認した範囲では見つかりませんでした。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              買い替えの費用は、国や自治体の補助金で抑えられる場合があります。2026年度の制度は<Link href="/guide/subsidy/" className="text-sky-700 underline">エアコンの補助金</Link>に掲載しています。
            </p>
          </section>

          <section id="decide" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">故障したときの考え方</h2>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>製造年を確認する</strong>：資源エネルギー庁は、お使いのエアコンの製造年月を確認し、メーカーなどに問い合わせるよう案内しています。室内機の銘板などで確認できます</li>
              <li><strong>部品保有期間内なら修理の見積もりを取る</strong>：修理費用の目安は<Link href="/cost/repair-price/" className="text-sky-700 underline">エアコン修理費用の相場</Link>に掲載しています</li>
              <li><strong>修理費が高い・部品がない場合は買い替えを検討する</strong>：取り付け費用は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に掲載しています</li>
            </ol>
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
              <li>資源エネルギー庁 27年４月からエアコンの新たな省エネ基準がスタート！ https://www.enecho.meti.go.jp/about/special/johoteikyo/air_conditioner_2026.html</li>
              <li>資源エネルギー庁 省エネ法に基づくエアコン告示の改正概要について（消費者委員会 資料）https://www.cao.go.jp/consumer/iinkai/2022/379/doc/20220916_shiryou2-6.pdf</li>
              <li>日立 家庭用エアコンディショナーの省エネ目標基準値について https://kadenfan.hitachi.co.jp/support/ra/q_a/image/air_a21_kizyun2027.pdf</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの比較" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
                { href: "/guide/subsidy/", label: "エアコンの補助金（2026年度）" },
                { href: "/cost/repair-price/", label: "エアコン修理費用の相場" },
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/warranty/", label: "エアコンの保証" },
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
