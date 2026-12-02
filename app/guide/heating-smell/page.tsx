import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの暖房が臭い原因と対処｜においの種類別の見分け方と暖房シーズン前の試運転の手順をメーカー公式FAQで確認【2026年12月確認】",
  description:
    "エアコンの暖房をつけたときに臭う原因と対処を、日立・シャープの公式FAQとパナソニックの公式情報で確認しました。カビ・ホコリ、生活臭、排水、焦げくさいにおいなど、においの種類ごとの対処と、すぐに使用を中止すべきにおい、暖房シーズン前の試運転の手順を掲載しています。",
  alternates: { canonical: "/guide/heating-smell/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "エアコンの暖房をつけると臭いのはなぜですか？",
    a: "日立の公式FAQでは、エアコンに使われているアルミ・銅・プラスチックなどは異臭を発生させることはないとしたうえで、使ううちに付着したホコリや発生したカビ、部屋の生活臭、排水のにおいなどがにおいの原因になると説明しています（2026年12月3日確認）。暖房シーズンの使い始めは、冷房シーズンの後に内部に残った汚れのにおいを感じやすい時期です。",
  },
  {
    q: "焦げくさいにおいがする場合はどうすればよいですか？",
    a: "すぐに使用を中止してください。日立の公式FAQでは、焦げくさいにおいはエアコン内部に不具合が発生している可能性があり、火災のおそれがあるため、すぐに使用を中止して販売店か修理相談窓口に点検を相談するよう案内されています（2026年12月3日確認）。",
  },
  {
    q: "自分でできる対処はありますか？",
    a: "エアフィルターの掃除が基本です。日立はエアフィルターのほこりや汚れを掃除機やスポンジで取り除き、汚れがひどいときは中性洗剤で洗うよう案内しています。パナソニックの公式情報では、運転開始と同時に10分ほど窓を開けて換気することが応急処置として紹介されています。フィルターを洗っても改善しない場合は、内部のクリーニングを専門業者に依頼することがすすめられています。",
  },
  {
    q: "暖房シーズンの前に試運転は必要ですか？",
    a: "日立とシャープは、長期間使っていなかったエアコンを冬に使う前の試運転をすすめています。両社とも、暖房の設定温度を32℃にして約10分間運転する手順を案内しています。日立はこの試運転の際に、室内機から気になるにおいが出ていないかも確認するよう案内しています。",
  },
  {
    q: "においが続く場合、クリーニングと修理のどちらを頼めばよいですか？",
    a: "カビやホコリのにおいはクリーニングで改善が見込めます。日立は自動洗浄機能で改善しない場合や搭載していない機種では、内部洗浄を専門業者に依頼するようすすめています。シャープも試運転で嫌なにおいがする場合はエアコンクリーニングを検討するよう案内しています。焦げくさいにおいや、暖まらない・ランプが点滅するなどの症状を伴う場合は修理の相談が必要です。",
  },
];

const smells = [
  { type: "カビやホコリのにおい", cause: "使ううちに付着したホコリや、内部に発生したカビ", action: "フィルター掃除 → 自動洗浄機能 → 改善しなければ専門業者の内部洗浄", urgent: false },
  { type: "部屋のにおい（生活臭）", cause: "吸い込んだ空気に含まれる汗・食品・家具・ペットなどのにおいが混ざる", action: "部屋を換気し、エアコン周辺ににおいの原因がないか確認", urgent: false },
  { type: "排水のにおい", cause: "ドレンホースの先が排水溝にある、受けバケツの水が古い、集合排水", action: "ドレンホースの位置を変える。集合排水は管理会社に確認", urgent: false },
  { type: "購入直後のにおい", cause: "新品のプラスチックや塗料のにおい", action: "使ううちに軽減。1週間ほどで改善しなければ点検を相談", urgent: false },
  { type: "イオン・カビ抑制運転中の独特なにおい", cause: "搭載機種で微量のオゾンが発生（健康に害はないと案内）", action: "気になる場合は設定を取り消す", urgent: false },
  { type: "焦げくさいにおい", cause: "エアコン内部の不具合の可能性", action: "火災のおそれ。すぐに使用を中止し、販売店・修理窓口に点検を相談", urgent: true },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function HeatingSmellPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/heating-smell/" },
          { name: "エアコンの暖房が臭い原因と対処", href: "/guide/heating-smell/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの暖房が臭い原因と対処
            <br className="hidden md:block" />
            においの種類別の見分け方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            暖房をつけたときのにおいは、<strong className="font-semibold text-slate-900">においの種類によって対処が異なり、焦げくさいにおいだけはすぐに使用を中止する必要があります</strong>。
            当サイトでは{UPDATED}に、日立・シャープの公式FAQとパナソニックの公式情報を確認しました。
            本記事では、においの種類ごとの原因と対処、暖房シーズン前の試運転の手順をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>多い原因：<strong>ホコリ・カビ</strong>、<strong>部屋の生活臭</strong>、<strong>排水のにおい</strong>（日立）</li>
              <li>危険：<strong>焦げくさいにおいは火災のおそれ</strong>。すぐに使用を中止して点検を相談（日立）</li>
              <li>自分でできる対処：<strong>フィルター掃除</strong>、運転開始時に<strong>10分ほど換気</strong>（パナソニック）</li>
              <li>試運転：<strong>暖房32℃で約10分</strong>運転し、温風・ランプ・音・においを確認（日立・シャープ）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="types" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">においの種類別の原因と対処</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              日立の公式FAQは、エアコンに使われているアルミ・銅・プラスチックなどの材料が異臭を発生させることはないとしたうえで、においの種類によって対処方法が異なると説明しています。
              同社の説明をもとに、当サイトで表に整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[620px]">
                <thead>
                  <tr>
                    <th className={th}>におい</th>
                    <th className={th}>原因</th>
                    <th className={th}>対処</th>
                  </tr>
                </thead>
                <tbody>
                  {smells.map((s) => (
                    <tr key={s.type} className={s.urgent ? "bg-rose-50" : undefined}>
                      <td className={`${td} font-semibold`}>{s.type}</td>
                      <td className={td}>{s.cause}</td>
                      <td className={td}>{s.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立 よくあるご質問「エアコン（室内機）のにおいが気になります。」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              冷房のときのカビ臭・酸っぱいにおいについては、<Link href="/guide/smell/" className="text-sky-700 underline">エアコンから変な臭いがする原因と対処</Link>でダイキンの公式FAQをもとにご説明しています。
            </p>
          </section>

          <section id="self" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">自分でできる対処</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-2">
              <li>
                <strong>運転開始時に換気する</strong>：パナソニックの公式情報（UP LIFE）では、運転開始の直後は特ににおいが気になるとして、運転開始と同時に10分ほど窓を開けて換気することを応急処置として紹介しています。
              </li>
              <li>
                <strong>エアフィルターを掃除する</strong>：日立は、掃除機やスポンジでエアフィルターのほこりや汚れを強い力を加えずに取り除き、汚れがひどいときは中性洗剤で洗ってよくすすぎ、室内干しするよう案内しています。掃除機の吸引力は弱めに設定するよう注意しています。
              </li>
              <li>
                <strong>自動洗浄機能を使う</strong>：日立は、搭載機種では凍結洗浄でエアコン内部のホコリを洗い流すよう案内しています。
              </li>
            </ol>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              フィルターの洗い方と使ってよい洗剤は<Link href="/guide/cleaning-detergent/" className="text-sky-700 underline">エアコン掃除に使える洗剤</Link>で、自分で掃除できる範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコン掃除を自分でできる範囲</Link>でご説明しています。
            </p>
          </section>

          <section id="trial" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">暖房シーズン前の試運転の手順</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              日立とシャープは、冬にエアコンを使う前の試運転をすすめています。両社の案内をまとめると、手順は次のとおりです。
            </p>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-1">
              <li>ブレーカーが「入」になっているか、電源プラグがコンセントに差さっているかを確認する（日立はコンセントのホコリも拭き取るよう案内）</li>
              <li>フィルターが汚れていれば掃除する（日立：ホコリなどでにおいが発生する場合がある）</li>
              <li>暖房の設定温度を32℃にして、約10分間運転する（日立・シャープ）</li>
              <li>温風が出るか、ランプが点滅していないか、運転音、室内機からのにおいを確認する</li>
            </ol>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              暖房の開始直後は温風が出るまで時間がかかります。日立は予熱運転のため2〜3分、シャープは約1〜5分としています。
              日立は、室外機周辺の外気温が22℃以上の場合は製品保護のため暖房運転しないことがあるとして、涼しい日の気温が低い時間帯に試運転するよう案内しています。
              シャープは、試運転で嫌なにおいがする場合はエアコンクリーニングを検討するよう案内しています。
              温風が出ない場合は<Link href="/guide/heating-not-working/" className="text-sky-700 underline">エアコンの暖房がつかない・効かない原因</Link>を、暖房を使うとブレーカーが落ちる場合は<Link href="/guide/breaker-trips/" className="text-sky-700 underline">エアコンでブレーカーが落ちる原因と対処</Link>をご覧ください。
            </p>
          </section>

          <section id="cleaning" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニングを依頼する目安</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立は、自動洗浄機能で改善しない場合や搭載していない機種では、エアコンクリーニング（内部洗浄）を専門業者に依頼するようすすめています。
              パナソニックの公式情報でも、フィルターを洗ってもにおいが治まらない場合は内部を洗浄するしかなく、自分で行うと破損につながる可能性が高いため業者に依頼するよう紹介されています。
              フラップの奥などに黒い汚れが見える場合はカビであり、内部にも発生している可能性があるとしています。
              料金の目安は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>で比較しています。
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
              <li>日立 よくあるご質問「エアコン（室内機）のにおいが気になります。」https://kadenfan.hitachi.co.jp/support/ra/q_a/a11.html</li>
              <li>日立 よくあるご質問「冬季になる前に行う、エアコンの試運転の方法を知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-165.html</li>
              <li>シャープ「冬本番に備えて、エアコンのおためし運転をおこないませんか？」https://jp.sharp/support/air_con/doc/trial_check_winter.html</li>
              <li>パナソニック UP LIFE「エアコンのニオイ、気になっていませんか？ 原因と対処法をご紹介」https://panasonic.jp/life/air/170019.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/smell/", label: "エアコンから変な臭いがする原因" },
                { href: "/guide/heating-not-working/", label: "エアコンの暖房がつかない・効かない原因" },
                { href: "/guide/cleaning-detergent/", label: "エアコン掃除に使える洗剤" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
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
