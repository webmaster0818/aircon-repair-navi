import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンのカビによる健康被害｜過敏性肺炎・アレルギー性気管支肺真菌症の症状と掃除の目安を学会・NITE・医療機関の資料で確認【2026年12月確認】",
  description:
    "エアコンのカビが関係するとされる病気（夏型過敏性肺炎・アレルギー性気管支肺真菌症・ぜん息の悪化）を、日本呼吸器学会・NITE・環境再生保全機構・国立病院機構相模原病院の資料で整理し、掃除の頻度の目安を比較しました。",
  alternates: { canonical: "/guide/mold-health/" },
};

const UPDATED = "2026年12月6日";

const diseases = [
  {
    name: "過敏性肺炎",
    cause: "カビなどの有機物の粉じんを繰り返し吸い込むことによるアレルギー反応。原因のカビとしてはトリコスポロンが多い",
    symptom: "乾いたせき（痰を伴わないことが多い）、息切れ、発熱。入院や外出で原因から離れると症状が軽くなる",
    season: "春から秋に多く、特に夏に多い。30〜50代に多い傾向",
    source: "日本呼吸器学会",
  },
  {
    name: "アレルギー性気管支肺アスペルギルス症／真菌症（ABPA／ABPM）",
    cause: "カビ（主にアスペルギルス・フミガーツス）の胞子を吸い込むことによるアレルギー反応",
    symptom: "せき・痰が中心で、ぜん息に似た症状。重症では発熱・血痰・息苦しさ",
    season: "主にぜん息のある人に見られる。ぜん息患者の約2.1％程度と推測",
    source: "日本呼吸器学会",
  },
  {
    name: "ぜん息の悪化（真菌アレルギー）",
    cause: "室内のカビ（真菌）の濃度が高いこと",
    symptom: "ぜん息の症状の悪化。夜間の症状で睡眠の質が下がることも多い",
    season: "ぜん息患者の約10％が真菌アレルギーのぜん息とされる",
    source: "藤田医科大学・NITE",
  },
];

const cleaning = [
  {
    org: "環境再生保全機構（ERCA）",
    target: "ぜん息の方のカビ・ダニ対策",
    filter: "使用開始の直前に掃除し、その後は毎週掃除",
    pro: "一般的には年2回の掃除",
    note: "カビがアレルゲンの場合は、フィルターなどに付いた胞子の飛散を防ぐため、できるだけ使用しない",
  },
  {
    org: "国立病院機構相模原病院 臨床研究センター",
    target: "カビによるアレルギーを防ぐための自宅環境",
    filter: "2週間に1回程度のフィルター清掃",
    pro: "年に1回は専門業者による分解洗浄",
    note: "エアコン内部は湿気がこもりやすく、カビが繁殖しやすい場所。できるだけ使用を控えるのが理想的",
  },
  {
    org: "ダイキン（メーカー）",
    target: "ニオイ・カビの予防",
    filter: "2週間に1回を目安に清掃",
    pro: "ニオイが気になる場合はエアコンクリーニングを勧める",
    note: "冷房を止めたあと1〜2時間、送風で内部を乾燥させる（内部クリーン機能があれば自動設定）",
  },
];

const faqs = [
  {
    q: "エアコンのカビでどのような病気になりますか？",
    a: "日本呼吸器学会は、カビを繰り返し吸い込むことによる過敏性肺炎（原因のカビとしてトリコスポロンが多い）と、カビの胞子に対するアレルギー反応で起きるアレルギー性気管支肺アスペルギルス症／真菌症を説明しています。また、藤田医科大学とNITEの発表では、室内のカビの濃度が高いと真菌アレルギーのあるぜん息の症状が悪くなるとしています（2026年12月6日確認）。",
  },
  {
    q: "エアコンのカビが原因だと分かっていますか？",
    a: "すべてが分かっているわけではありません。藤田医科大学とNITEは2024年3月の発表で、患者宅のエアコンから人に病原性を持つアスペルギルス属を含むカビを分離しましたが、エアコン内のカビと病気との関係は明らかになっていない実態があったとし、因果関係の解明の手掛かりとなる研究と位置づけています。",
  },
  {
    q: "エアコンをつけるとせきが出ます。どうすればよいですか？",
    a: "せき・息切れ・発熱が続く場合は、自己判断せず呼吸器内科などの医療機関を受診してください。日本呼吸器学会は、過敏性肺炎では原因から離れると症状が改善すること、長期間原因にさらされると慢性化し回復が難しくなることがあると説明しています。受診の際は、エアコンを使う部屋で症状が出ることを伝えると、診断の手掛かりになります。",
  },
  {
    q: "エアコンはどのくらいの頻度で掃除すればよいですか？",
    a: "国立病院機構相模原病院の資料では、2週間に1回程度のフィルター清掃と、年に1回の専門業者による分解洗浄を勧めています。環境再生保全機構は、ぜん息の方には一般的には年2回、さらに使用開始の直前に掃除し、その後は毎週掃除するよう案内しています。",
  },
  {
    q: "市販の洗浄スプレーでカビを落としてもよいですか？",
    a: "メーカーは市販の洗浄スプレーの使用を控えるよう案内しています。ダイキンは、誤った方法でクリーニングをすると部品の破損による水漏れや電気部品の故障を引き起こし、最悪の場合は発煙・発火につながるおそれがあるとしています。内部の洗浄は専門業者にご依頼ください。",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2 text-left";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function MoldHealthPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/mold-health/" },
          { name: "エアコンのカビによる健康被害", href: "/guide/mold-health/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">カビ・ニオイのガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンのカビによる健康被害
            <br className="hidden md:block" />
            関係するとされる病気と掃除の目安
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-06">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコン内部のカビは、<strong className="font-semibold text-slate-900">過敏性肺炎やアレルギー性気管支肺真菌症、ぜん息の悪化に関係するとされています</strong>。
            当サイトでは{UPDATED}に、日本呼吸器学会の市民向け解説、製品評価技術基盤機構（NITE）と藤田医科大学の研究発表、環境再生保全機構と国立病院機構相模原病院の資料を確認し、病気の特徴と掃除の頻度の目安を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>過敏性肺炎は夏に多く、原因のカビとしてはトリコスポロンが多い（日本呼吸器学会）</li>
              <li>患者宅のエアコンから、人に病原性を持つアスペルギルス属を含むカビが見つかっている（藤田医科大学・NITE、2024年3月）</li>
              <li>ただし、エアコン内のカビと病気との因果関係は解明の途中とされている</li>
              <li>医療機関の資料では、フィルター清掃は2週間に1回程度、分解洗浄は年1回が目安</li>
              <li>せき・息切れ・発熱が続く場合は、エアコンの掃除より先に医療機関の受診を</li>
            </ul>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-500">
            このページは公的機関・学会の公開資料を整理したもので、診断や治療の代わりになるものではありません。症状がある場合は医師にご相談ください。
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="diseases" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">カビが関係するとされる病気</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className={th}>病気</th>
                    <th className={th}>原因</th>
                    <th className={th}>主な症状</th>
                    <th className={th}>時期・かかりやすい人</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {diseases.map((d) => (
                    <tr key={d.name}>
                      <td className={`${td} font-semibold`}>{d.name}</td>
                      <td className={td}>{d.cause}</td>
                      <td className={td}>{d.symptom}</td>
                      <td className={td}>{d.season}</td>
                      <td className={td}>{d.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日本呼吸器学会「過敏性肺炎」「アレルギー性気管支肺アスペルギルス症／真菌症」、藤田医科大学・NITE 2024年3月28日発表（{UPDATED}確認）。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              日本呼吸器学会によると、過敏性肺炎は病原体ではなく、カビなどを繰り返し吸い込んだことによるアレルギー反応で起きる肺の炎症です。原因を避けると改善しますが、長期間さらされると炎症が慢性化し、完全に回復させることが難しくなる場合があります。治療では、原因を避けることに加えて、再発を防ぐために大掃除や転居などで環境を整えることが必要とされています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              アレルギー性気管支肺アスペルギルス症／真菌症について、同学会は「エアコンなどの空調機器や室内の清掃によって、居住環境からカビを減らすことが推奨されています」と説明しています（十分な科学的根拠はまだ限られているとの注記つき）。
            </p>
          </section>

          <section id="research" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコンから見つかったカビの研究</h2>
            <p className="text-sm leading-7 text-slate-700">
              藤田医科大学とNITEは2024年3月28日、アレルギー性気管支肺アスペルギルス症を発症した患者宅のエアコンからカビやキノコ類を採取して調べた結果を発表しました。発表では、人に対して病原性を持つアスペルギルス属を含む複数のカビがエアコンから分離・同定され、そのうちアスペルギルス・フミガーツス（NBRC 113945）のタンパク質とアレルゲンの情報を公開したとしています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              同じ発表では、日本人の7％ほどがぜん息にかかっており、その約10％が真菌アレルギーのぜん息であること、室内の真菌濃度が高いとぜん息症状が悪くなることを研究の背景として挙げています。一方で、エアコン内のカビやキノコと病気との関係は明らかになっていなかったとしており、今回の情報はその因果関係を解明する手掛かりと位置づけられています。エアコンのカビが病気の原因だと断定できる段階ではない点にご注意ください。
            </p>
          </section>

          <section id="cleaning" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">掃除の頻度の目安（3つの資料の比較）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className={th}>資料</th>
                    <th className={th}>対象</th>
                    <th className={th}>フィルター</th>
                    <th className={th}>内部の洗浄</th>
                    <th className={th}>そのほかの注意</th>
                  </tr>
                </thead>
                <tbody>
                  {cleaning.map((c) => (
                    <tr key={c.org}>
                      <td className={`${td} font-semibold`}>{c.org}</td>
                      <td className={td}>{c.target}</td>
                      <td className={td}>{c.filter}</td>
                      <td className={td}>{c.pro}</td>
                      <td className={td}>{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：環境再生保全機構「室内環境の整え方」、国立病院機構相模原病院 臨床研究センター「自宅環境の整え方 ～カビによるアレルギーを防ぐために～」、ダイキン「室内機からニオイがする（ルームエアコン）」（{UPDATED}確認）。表は当サイトが3つの資料を並べたものです。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              3つの資料に共通するのは、フィルターをこまめに掃除すること、内部に付いたカビは定期的に洗浄することです。医療機関の資料はカビにアレルギーのある方を対象としており、「できるだけ使用を控える」とまで書いている点が、メーカーの案内とは異なります。アレルギーや呼吸器の持病がある方は、主治医の指示を優先してください。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              フィルターや前面パネルなど、自分で掃除できる範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコン掃除を自分でする方法</Link>に、カビを増やさない運転の仕方は<Link href="/guide/mold-prevention/" className="text-sky-700 underline">エアコンのカビ予防</Link>にまとめています。熱交換器や送風ファンに付いたカビは自分では落とせないため、業者による分解洗浄が必要です。料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>で比較できます。
            </p>
          </section>

          <section id="symptom" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">症状がある場合の進め方</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-2">
              <li><strong>医療機関を受診する</strong>：せき・息切れ・発熱が続く場合は、呼吸器内科などを受診してください。エアコンを使う部屋で症状が出る、家を離れると軽くなるといった様子は、診断の手掛かりになります。</li>
              <li><strong>エアコンの使い方を見直す</strong>：医師からカビへのアレルギーを指摘された場合は、環境再生保全機構・相模原病院の資料のとおり、使用を控えることも検討してください。</li>
              <li><strong>内部の洗浄を依頼する</strong>：吹出口の奥や送風ファンに黒い汚れが見える、運転すると臭うといった場合は、内部にカビが付いている状態です。市販の洗浄スプレーは使わず、業者に分解洗浄を依頼してください。</li>
              <li><strong>洗浄後に乾燥運転を習慣にする</strong>：ダイキンは、冷房を止めたあと1〜2時間送風で内部を乾燥させるよう案内しています。内部クリーン機能の使い方は<Link href="/guide/internal-clean/" className="text-sky-700 underline">エアコンの内部クリーンとは</Link>をご覧ください。</li>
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
              <li>日本呼吸器学会「過敏性肺炎」https://www.jrs.or.jp/citizen/disease/c/c-02.html</li>
              <li>日本呼吸器学会「アレルギー性気管支肺アスペルギルス症／真菌症」（2025年9月）https://www.jrs.or.jp/citizen/disease/c/c-04.html</li>
              <li>製品評価技術基盤機構（NITE）・藤田医科大学「エアコンから採取されたカビのアレルゲン情報公開」（2024年3月28日）https://www.nite.go.jp/nbrc/information/release/20240328.html</li>
              <li>環境再生保全機構「室内環境の整え方」https://www.erca.go.jp/yobou/zensoku/basic/adult/control/measures/indoor.html</li>
              <li>国立病院機構相模原病院 臨床研究センター「自宅環境の整え方 ～カビによるアレルギーを防ぐために～」https://sagamihara.hosp.go.jp/rinken/pdf/mold_prevention.pdf</li>
              <li>ダイキン「室内機からニオイがする（ルームエアコン）」https://www.daikincc.com/faq/customer/web/knowledge3012.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/mold-prevention/", label: "エアコンのカビ予防" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でする方法" },
                { href: "/guide/smell-after-cleaning/", label: "エアコンクリーニング後も臭いが残る場合" },
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/symptom/bad-smell/", label: "エアコンが臭い原因と対策" },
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
