import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン取り付けに資格は必要か｜電気工事士が必要な作業・不要な作業を経済産業省の資料と法令で確認【2026年12月確認】",
  description:
    "エアコンの取り付けに必要な資格を、電気工事士法・同施行令と経済産業省の資料「エアコン設置・修理に係る電気工事士法の対象となる主な作業について」で確認しました。コンセント増設や内外接続電線相互の接続は電気工事士が必要です。資格が不要な作業との違い、無資格工事の罰則、業者の確認点を掲載しています。",
  alternates: { canonical: "/guide/installation-license/" },
};

const UPDATED = "2026年12月2日";

const faqs = [
  {
    q: "エアコンの取り付けに資格は必要ですか？",
    a: "作業によって異なります。経済産業省の資料では、コンセントの増設・専用回路の敷設・電圧切替・ブレーカー交換、内外接続電線相互の接続、内外接続電線を壁等に直接固定する作業などは「電気工事」として電気工事士の資格が必要とされています。一方、室内機・室外機への内外接続電線の差込作業（600V未満）などは資格が不要な「軽微な作業」とされています（2026年12月2日確認）。",
  },
  {
    q: "住宅のエアコン工事にはどの資格が必要ですか？",
    a: "住宅の電気設備（一般用電気工作物等）の電気工事は、第一種または第二種電気工事士でなければ作業に従事できません（電気工事士法第3条第2項）。電気技術者試験センターは、住宅などの屋内配線工事等の作業には第二種電気工事士（もしくは第一種電気工事士）が従事することが義務づけられていると説明しています。",
  },
  {
    q: "資格がない人が電気工事をするとどうなりますか？",
    a: "電気工事士法第14条により、同法第3条第1項から第3項に違反した者は「三月以下の拘禁刑又は三万円以下の罰金」に処するとされています（e-Gov法令検索で2026年12月2日確認）。",
  },
  {
    q: "エアコンを自分で取り付けてもよいですか？",
    a: "資格が必要な電気工事は、電気工事士の資格がなければ行えません。ダイキンは、エアコンの設置工事は「専門知識や専門の工具、特殊な機材をもった、信頼できる工事業者」に依頼するよう案内しています（2026年12月2日確認）。真空引きなどの冷媒配管の作業にも専用の工具が必要です。",
  },
  {
    q: "業者が資格を持っているかはどう確認できますか？",
    a: "電気工事業を営む者は、営業所の所在地に応じて都道府県知事または経済産業大臣の登録を受けなければなりません（電気工事業の業務の適正化に関する法律第3条）。見積もりの際に、電気工事士の資格や登録電気工事業者の登録の有無を業者にご確認ください。",
  },
];

const works = [
  { work: "コンセント増設・専用回路の敷設・電圧切替・ブレーカー交換", need: "必要", note: "電気工事" },
  { work: "内外接続電線相互の接続（電線を途中でつなぐ作業）", need: "必要", note: "電気工事" },
  { work: "内外接続電線を壁等に直接固定する作業", need: "必要", note: "電気工事" },
  { work: "金属製の配管穴を取り付ける作業", need: "必要", note: "電気工事" },
  { work: "配管内部が容易に確認できない配管穴（隠ぺい配管）に接続電線を通す作業", need: "必要", note: "電気工事" },
  { work: "エアコンと接地線の接続（600V超）、接地線相互の接続、接地極の埋設など", need: "必要", note: "電気工事" },
  { work: "室内機・室外機への内外接続電線の差込作業（600V以上は電気工事）", need: "不要", note: "軽微な作業" },
  { work: "他配管と一体化（配管ダクト・化粧テープ巻等）した内外接続電線を壁等に固定する作業", need: "不要", note: "軽微な作業" },
  { work: "金属製以外の配管穴を取り付ける作業", need: "不要", note: "軽微な作業" },
  { work: "配管内部が容易に確認できる配管穴に接続電線を通す作業", need: "不要", note: "軽微な作業" },
  { work: "エアコンと接地線の接続（600V以下）、接地端子の接続", need: "不要", note: "軽微な作業" },
];

export default function InstallationLicensePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/installation-license/" },
          { name: "エアコン取り付けに資格は必要か", href: "/guide/installation-license/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン取り付けに資格は必要か
            <br className="hidden md:block" />
            電気工事士が必要な作業・不要な作業
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの取り付けでは、<strong className="font-semibold text-slate-900">コンセントの増設や電線をつなぐ作業などに電気工事士の資格が必要</strong>です。
            当サイトでは{UPDATED}に、電気工事士法・同施行令の条文と、経済産業省の資料「エアコン設置・修理に係る電気工事士法の対象となる主な作業について」を確認しました。
            本記事では、資格が必要な作業と不要な作業の区分、無資格工事の罰則、業者に依頼するときの確認点をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">エアコン取り付けと資格の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>住宅の電気工事：<strong>第一種または第二種電気工事士</strong>が必要（電気工事士法第3条第2項）</li>
              <li>資格が必要な例：<strong>コンセント増設・専用回路・電圧切替・内外接続電線相互の接続</strong>（経済産業省）</li>
              <li>資格が不要な例：<strong>室内機・室外機への内外接続電線の差込作業（600V未満）</strong>など</li>
              <li>無資格で電気工事をした場合：<strong>三月以下の拘禁刑又は三万円以下の罰金</strong>（同法第14条）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="law" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">電気工事士法で定められている資格</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              電気工事士法は「電気工事の作業に従事する者の資格及び義務を定め、もつて電気工事の欠陥による災害の発生の防止に寄与すること」を目的としています（第1条）。
              住宅の電気設備は「一般用電気工作物等」にあたり、その電気工事について次のように定めています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              第一種電気工事士又は第二種電気工事士免状の交付を受けている者（以下「第二種電気工事士」という。）でなければ、一般用電気工作物等に係る電気工事の作業（一般用電気工作物等の保安上支障がないと認められる作業であつて、経済産業省令で定めるものを除く。）に従事してはならない。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：電気工事士法 第3条第2項（e-Gov法令検索・{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              電気技術者試験センターは、住宅や店舗の電気工作物は使用者が電気保安の知識に乏しく工事を的確に監督できないと想定されるため、住宅などの屋内配線工事等の作業には第二種電気工事士（もしくは第一種電気工事士）が従事することを義務づけていると説明しています。
            </p>
          </section>

          <section id="works" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">資格が必要な作業・不要な作業の一覧</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              経済産業省の資料「エアコン設置・修理に係る電気工事士法の対象となる主な作業について」では、エアコンの設置・修理の作業を、資格が必要な「電気工事」と、資格が不要な「軽微な作業」に分けて図示しています。当サイトで表に整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">作業</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">電気工事士の資格</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">区分</th>
                  </tr>
                </thead>
                <tbody>
                  {works.map((r) => (
                    <tr key={r.work}>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.work}</td>
                      <td className={`border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top ${r.need === "必要" ? "text-red-700" : "text-sky-700"}`}>{r.need}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：経済産業省「エアコン設置・修理に係る電気工事士法の対象となる主な作業について」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              標準工事の範囲で済む場合でも、設置場所に専用コンセントがない、電圧が合わないといった場合は、資格が必要な電気工事が加わります。
              専用コンセントが必要な理由とコンセントの形状は<Link href="/guide/dedicated-outlet/" className="text-sky-700 underline">エアコンの専用コンセントは必要か</Link>に掲載しています。
            </p>
          </section>

          <section id="minor" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">資格が不要な「軽微な工事」とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              電気工事士法では、政令で定める「軽微な工事」は電気工事に含まれません（第2条第3項ただし書）。
              電気工事士法施行令第1条は、軽微な工事の一つとして次の工事を挙げています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              電圧六百ボルト以下で使用する差込み接続器、ねじ込み接続器、ソケット、ローゼットその他の接続器又は電圧六百ボルト以下で使用するナイフスイッチ、カットアウトスイッチ、スナップスイッチその他の開閉器にコード又はキャブタイヤケーブルを接続する工事
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：電気工事士法施行令 第1条第1号（e-Gov法令検索・{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ただし、資格が不要な作業だけでエアコンの取り付けが完了するとは限りません。どの作業が含まれるかは設置場所の状況で変わるため、工事の内容は業者の現地確認や見積もりでご確認ください。
            </p>
          </section>

          <section id="penalty" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">無資格で電気工事をした場合の罰則</h2>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              第三条第一項、第二項又は第三項の規定に違反した者は、三月以下の拘禁刑又は三万円以下の罰金に処する。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：電気工事士法 第14条（e-Gov法令検索・{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              罰則の対象は作業に従事した者です。電気工事の欠陥は火災などの事故につながるおそれがあるため、資格が必要な作業は有資格者に依頼してください。
              エアコンの火災の原因と注意点は<Link href="/guide/fire-risk/" className="text-sky-700 underline">エアコンの火災の危険</Link>に掲載しています。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">業者に依頼するときの確認点</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li>
                <strong>登録電気工事業者かどうか</strong>：電気工事業を営む者は、営業所の所在地に応じて都道府県知事または経済産業大臣の登録を受けなければなりません（電気工事業の業務の適正化に関する法律第3条第1項）。
              </li>
              <li>
                <strong>作業者が電気工事士の資格を持っているか</strong>：ダイキンは業者選びのポイントとして、コンセントの増設などの電気工事が発生する場合には電気工事士の資格が必要となることを挙げています。
              </li>
              <li>
                <strong>真空引きを行うか</strong>：ダイキンは、冷媒ガス配管の接続時に真空ポンプで「真空引き」をきちんと行うかどうかも確認点として挙げています。詳しくは<Link href="/guide/vacuum-pumping/" className="text-sky-700 underline">エアコンの真空引きとは</Link>をご覧ください。
              </li>
              <li>
                <strong>追加工事の有無と料金</strong>：専用コンセントの工事や電圧切替は標準工事に含まれないことが多いため、見積もりで内訳をご確認ください。家電量販店の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に掲載しています。
              </li>
            </ul>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：ダイキン工業「エアコンの標準取付工事とは？追加費用が発生する場合や施工業者選びのポイントを紹介！」（{UPDATED}確認）</p>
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
              <li>電気工事士法（昭和35年法律第139号）第1条・第2条・第3条・第14条 e-Gov法令検索 https://laws.e-gov.go.jp/law/335AC0000000139</li>
              <li>電気工事士法施行令（昭和35年政令第260号）第1条 e-Gov法令検索 https://laws.e-gov.go.jp/law/335CO0000000260</li>
              <li>電気工事業の業務の適正化に関する法律（昭和45年法律第96号）第3条 e-Gov法令検索 https://laws.e-gov.go.jp/law/345AC1000000096</li>
              <li>経済産業省「エアコン設置・修理に係る電気工事士法の対象となる主な作業について」https://www.meti.go.jp/policy/safety_security/industrial_safety/sangyo/electric/files/20210430-5.pdf</li>
              <li>一般財団法人電気技術者試験センター「電気工事士の資格概要」https://www.shiken.or.jp/construction/about/</li>
              <li>ダイキン工業「エアコンの標準取付工事とは？追加費用が発生する場合や施工業者選びのポイントを紹介！」https://www.ac.daikin.co.jp/customercenter/useful/article/22</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/dedicated-outlet/", label: "エアコンの専用コンセントは必要か" },
                { href: "/guide/vacuum-pumping/", label: "エアコンの真空引きとは" },
                { href: "/guide/installation-time/", label: "エアコンの取り付け時間" },
                { href: "/guide/installation-trouble/", label: "取り付け工事のトラブルの対処" },
                { href: "/guide/online-purchase-installation/", label: "通販で買う場合の取り付け工事" },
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
