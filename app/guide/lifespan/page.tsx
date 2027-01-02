import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの寿命は何年？標準使用期間10年と平均使用年数13.4年の違い【2026年】",
  description:
    "エアコンの寿命を、公的統計とメーカー公式の情報でご説明します。設計上の標準使用期間は多くのメーカーで10年、内閣府消費動向調査（2026年3月）の平均使用年数は13.4年（買替え理由は故障が66.6%）です。修理と買い替えの判断、部品保有期間の終了で修理できなくなる時期、寿命の兆候を出典とあわせて掲載しています。",
  alternates: { canonical: "/guide/lifespan/" },
};

const UPDATED = "2027年1月2日";

// 内閣府 消費動向調査 2026年3月実施分 時系列表（ルームエアコン）2027-01-02 に PDF で照合
const trend: [string, string, string][] = [
  ["2005年", "10.3年", "57.7%"],
  ["2010年", "11.7年", "61.8%"],
  ["2015年", "10.7年", "58.4%"],
  ["2017年", "13.6年", "65.2%"],
  ["2018年", "13.5年", "70.2%"],
  ["2019年", "14.1年", "70.5%"],
  ["2020年", "13.7年", "68.1%"],
  ["2021年", "13.2年", "65.3%"],
  ["2022年", "13.7年", "67.9%"],
  ["2023年", "13.6年", "65.1%"],
  ["2024年", "14.1年", "70.8%"],
  ["2025年", "14.2年", "72.1%"],
  ["2026年", "13.4年", "66.6%"],
];

const faqs = [
  {
    q: "エアコンの寿命は何年ですか？",
    a: "目安は2つあります。安全に使用できる設計上の目安である「標準使用期間」は、多くのメーカーで10年とされています（本体のシールに表示・パナソニック公式解説、2027年1月2日確認）。一方、実際の使用年数は、内閣府の消費動向調査（2026年3月調査）で平均13.4年です。公的統計と公式の情報からは、10年が点検・買い替えを検討する目安であり、平均では13年以上使用されているといえます。",
  },
  {
    q: "10年を超えたエアコンは修理できますか？",
    a: "修理できる場合とできない場合があります。メーカーは修理用部品の保有期間（製造打ち切り後おおむね10年）を定めており、この期間を過ぎると部品の在庫がなく、修理を受け付けてもらえない場合があります（パナソニック公式「補修用性能部品の保有期間」でエアコンは10年・2027年1月2日確認）。製造から10年前後の機種は、修理を依頼する前にメーカーの部品の保有状況をご確認ください。",
  },
  {
    q: "寿命のサインにはどんな症状がありますか？",
    a: "パナソニックは、故障のサインとして、冷えない・暖まらない、気になる異音、嫌なニオイ、室内機からの水漏れ、ブレーカーが落ちることを挙げています（2027年1月2日確認）。ただし、霜取り運転、エアフィルターの目詰まり、室外機まわりの障害物でも似た症状が出るため、修理や買い替えの前にご確認ください。当サイトの症状別ページでは、確認手順と修理費用の目安をご説明しています。",
  },
  {
    q: "修理と買い替えは、どちらを選ぶべきですか？",
    a: "当サイトでは、「修理費と買い替え費用の比較」と「製造から10年を超えているかどうか」の2点で判断することをおすすめしています（公的な基準ではなく、当サイトの目安です）。10年を超える機種は、部品がなく修理できない場合があるため、先に部品の有無をご確認ください。一方、保証期間内や購入から数年以内であれば、修理が基本となります。詳しくは、修理と買い替えの判断ガイドで、メーカー公式の修理目安額とあわせてご説明しています。",
  },
  {
    q: "エアコンの寿命を延ばす方法はありますか？",
    a: "フィルターのこまめな清掃と、室外機の吹き出し口をふさがない設置が基本です。パナソニックは、フィルターにホコリがつくと風の通りが悪くなり冷暖房の効きに影響すること、室外機のまわりが障害物でふさがれるとムダに電力を消費したり効きが弱くなったりすることを案内しています（2027年1月2日確認）。これらの手入れで寿命が何年延びるかを示した公的な数値は、当サイトでは確認できていません。内部の洗浄には専門知識が必要なため、汚れや臭いが気になる場合は、分解洗浄（エアコンクリーニング）もご検討ください。",
  },
];

export default function LifespanPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/lifespan/" },
          { name: "エアコンの寿命は何年？", href: "/guide/lifespan/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">買い替え・修理ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの寿命は何年？
            <br className="hidden md:block" />
            「10年」と「13.4年」の2つの数字の意味
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2027-01-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            「エアコンの寿命は10年」といわれることが多いものの、実際には<strong className="font-semibold text-slate-900">平均で13年以上使用されています</strong>。
            この差は、<strong className="font-semibold text-slate-900">安全設計上の目安（標準使用期間）と、実際の使用年数（公的統計）という異なる数字</strong>を指していることによるものです。
            本記事では2つの数字の出典をご説明し、修理と買い替えを判断する基準を出典とあわせて掲載します（{UPDATED}確認）。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-800 mb-1">要点</p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1">
              <li>・<strong>設計上の標準使用期間 = 多くのメーカーで10年</strong>（本体のシールで確認可能）</li>
              <li>・<strong>実際の平均使用年数 = 13.4年</strong>（内閣府 消費動向調査・2026年3月調査。買替え理由は「故障」が66.6%）</li>
              <li>・<strong>修理部品の保有期間 = 製造打ち切り後約10年</strong>（終了後は修理自体ができなくなる場合あり）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="standard" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">「10年」の根拠：設計上の標準使用期間</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              エアコンには「設計上の標準使用期間」という安全上の目安が定められています。
              パナソニック公式の解説によると、これは<strong>無償保証期間とは別もの</strong>で、標準的な使用条件（運転時間・温湿度など）にもとづき、
              製造された年から安全上支障なく使用できる標準的な期間を指します。<strong>多くのメーカーで壁掛け形エアコンは「10年」に設定</strong>されており、
              エアコン本体に貼ってあるシールなどの表示で確認できます（{UPDATED}確認）。
            </p>
            <p className="text-sm leading-7 text-slate-700">
              この期間を超えてすぐに故障するわけではありませんが、エアコンは長期使用製品安全表示制度の対象で、パナソニックは「長期にわたりお使いいただくと発火・けが等の事故に至るおそれがありますので、音やにおいなど製品の変化にご注意ください」と案内しています（{UPDATED}確認）。そのため、
              10年を超えた機種は、不調の兆候を放置しないことが重要です。
            </p>
          </section>

          <section id="actual" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">「13.4年」の根拠：公的統計の平均使用年数</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">指標</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">数値</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">出典</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">平均使用年数</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap font-semibold text-slate-900">13.4年</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">内閣府「消費動向調査」（2026年3月実施分・買替えをした世帯の平均・{UPDATED}確認）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">買替え理由の1位</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap font-semibold text-slate-900">故障（66.6%）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">同上。上位品目への買替えなど他の理由を大きく上回り、故障が最多です</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-8 mb-3">平均使用年数の推移（2005年〜2026年）</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">調査時期（各年3月）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">平均使用年数</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">買替え理由が「故障」</th>
                  </tr>
                </thead>
                <tbody>
                  {trend.map(([y, n, k]) => (
                    <tr key={y}>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">{y}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap font-semibold text-slate-900">{n}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">{k}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">出典：内閣府「消費動向調査」（令和8（2026）年3月実施分）の時系列表から当サイトが抜粋（二人以上の世帯・{UPDATED}確認）</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              2005年の10.3年と比べると、2026年は3.1年長くなっています。2017年以降は13.2年〜14.2年の範囲で推移し、直近の2026年は前年の14.2年から0.8年短くなりました。
              なお、この平均は<strong>買い替えをした世帯だけを対象に計算された年数</strong>で、現在使用中のエアコンは含まれません。「13.4年までは故障しない」という意味ではないため、ご注意ください。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              買い替えをした世帯の約3分の2は、故障を理由に挙げています。製品評価技術基盤機構（NITE）は、本格的な暑さを迎える頃には点検・修理の依頼が集中し、不具合が見つかってもすぐに対応できない場合があるとして、6月中までに試運転を行うよう呼びかけています。
              10年を超えた機種は、シーズン前の<Link href="/guide/test-run/" className="text-sky-600 underline underline-offset-2">試運転</Link>で不調の兆候がないかを確認しておくことをおすすめします。
            </p>
          </section>

          <section id="parts" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見落とされやすい修理部品の保有期間</h2>
            <p className="text-sm leading-7 text-slate-700">
              寿命を考えるうえで見落とされやすいのが、<strong>修理用部品の保有期間</strong>です。
              メーカーは修理部品の保有期間を定めており（パナソニックの場合、エアコンは10年）、これを過ぎると
              <strong>部品の在庫がなく、修理ができない</strong>状態になる場合があります（パナソニック公式「補修用性能部品の保有期間」・{UPDATED}確認）。
              製造から10年前後の機種で故障した場合は、修理の受付時に部品の在庫を必ずご確認ください。
              メーカー別の修理目安額は<Link href="/cost/maker-repair-fee/" className="text-sky-600 underline underline-offset-2">メーカー修理費用の比較</Link>にまとめています。
            </p>
          </section>

          <section id="signs" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">寿命が疑われる場合の症状別の切り分け</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              パナソニックは、故障のサインとして「冷えない、暖まらない」「気になる異音」「嫌なニオイ」「室内機からの水漏れ」「ブレーカーが落ちる」を挙げています。
              一方で、修理や買い替えの前に、<strong>霜取り運転・エアフィルターの目詰まり・室外機まわりの障害物</strong>を確認するよう案内しています（{UPDATED}確認）。これらは故障と間違えやすい症状です。
              ブレーカーが落ちる場合は、ショートや漏電の可能性があるため、使用を中止してください。
              当サイトでは、症状ごとの確認手順を次のページに掲載しています。
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/symptom/not-cooling/", label: "冷えない・効きが悪い" },
                { href: "/guide/water-leak/", label: "水漏れがする" },
                { href: "/symptom/noise/", label: "異音がする" },
                { href: "/symptom/bad-smell/", label: "臭いがする" },
                { href: "/symptom/not-starting/", label: "電源が入らない・動かない" },
                { href: "/symptom/error-code/", label: "エラーコードが出る" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>

          <section id="decision" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">修理か買い替えかの判断基準</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">状況</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">判断の目安</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">保証期間内・購入数年以内</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">修理が基本です。まず保証書と<Link href="/guide/warranty/" className="text-sky-600 underline underline-offset-2">保証の適用範囲</Link>をご確認ください</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">製造から10年未満</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">見積もりを比較し、修理費と買い替え費用を使用年数とあわせてご判断ください（当サイトの目安です）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">製造から10年超</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">部品がなく修理できない場合があるため、先に型番を伝えて部品の有無を確認し、買い替えの見積もりとあわせてご検討ください（当サイトの目安です）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              修理費用の実額データと詳しい判断基準は、<Link href="/cost/replace-vs-repair/" className="text-sky-600 underline underline-offset-2">修理と買い替えの比較</Link>・
              <Link href="/cost/repair-price/" className="text-sky-600 underline underline-offset-2">エアコン修理費用の相場</Link>をご覧ください。
            </p>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="rounded-2xl border border-slate-200 bg-white group">
                  <summary className="px-5 py-4 cursor-pointer font-bold text-[0.95rem] hover:bg-slate-50">Q{i + 1}. {f.q}</summary>
                  <div className="px-5 pb-4 pt-2 text-sm leading-7 text-slate-700 border-t border-slate-100">{f.a}</div>
                </details>
              ))}
            </div>
          </section>

          <section id="last" className="scroll-mt-24 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">出典・注記</h2>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm leading-7 text-slate-600">
              <ul className="space-y-1 break-all">
                <li>・パナソニック公式「エアコンの買い替え時はいつ？」：設計上の標準使用期間10年・故障のサイン・故障と間違えやすい症状（{UPDATED}確認）https://panasonic.jp/aircon/contents/replacement.html</li>
                <li>・内閣府「消費動向調査」（令和8（2026）年3月実施分）：第5表（平均使用年数・買替え理由）と2005年以降の推移（{UPDATED}確認）https://www.esri.cao.go.jp/jp/stat/shouhi/honbun202603.pdf</li>
                <li>・パナソニック公式「補修用性能部品の保有期間」：エアコン10年（{UPDATED}確認）https://panasonic.jp/support/repair/warranty.html</li>
                <li>・パナソニック公式「エアコン サポート」：長期使用製品安全表示制度・経年劣化に係る注意（{UPDATED}確認）https://panasonic.jp/aircon/support.html</li>
                <li>・製品評価技術基盤機構（NITE）「ひと手間で！事故も熱中症も未然防止！」（2026年5月28日発表・{UPDATED}確認）https://www.nite.go.jp/jiko/chuikanki/press/2026fy/prs260528.html</li>
              </ul>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの比較" },
                { href: "/cost/repair-price/", label: "エアコン修理費用の相場" },
                { href: "/cost/maker-repair-fee/", label: "メーカー修理費用の比較" },
                { href: "/ranking", label: "エアコン修理業者ランキング" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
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
