import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンクリーニング後も臭いが残る原因と対処｜ダスキン・おそうじ専科・ダイキンの公式回答と、連絡前に確認すること【2026年12月確認】",
  description:
    "エアコンクリーニングの後も臭いが残る・しばらくして臭いが戻る場合の原因と対処を、ダスキン・おそうじ専科のよくある質問とダイキンの公式FAQで整理しました。本体以外が原因の例と、依頼先に連絡する前の確認事項をまとめています。",
  alternates: { canonical: "/guide/smell-after-cleaning/" },
};

const UPDATED = "2026年12月6日";

const answers = [
  {
    org: "ダスキン",
    removable: "ニオイの原因は多岐にわたるため、必ず取れるとは限らない。主な原因となる熱交換器やファンを高圧洗浄するので効果は期待できる",
    after: "クリーニング後にカビの臭いがする場合は、状況確認のためクリーニング実施店に連絡する（できる限りの対応をする）",
  },
  {
    org: "おそうじ専科",
    removable: "臭いの元の多くは冷却フィン・本体内部で、クリーニングで取り除ける。ただし本体裏側（本体と壁の隙間）や電装部品の中が発生元の場合はクリーニングでは対応できず、オーバーホールを勧める",
    after: "生乾き・雑巾・どぶのような臭いが後から出る場合は、部屋に浮遊する雑菌がエアコン内部で増えたもので、再度クリーニングしてもすぐに再発すると考えられる",
  },
  {
    org: "ダイキン（メーカー）",
    removable: "ニオイが気になる場合はエアコンクリーニングを勧める（販売店またはダイキンに依頼）",
    after: "すでに発生したニオイやカビを取り除くことはできないが、クリーニング後にフィルター清掃・送風での乾燥・換気を行うことで発生を抑えられる",
  },
];

const checks = [
  { item: "臭いの種類", detail: "カビ臭・酸っぱい臭い・下水のような臭い・焦げ臭いのどれに近いか。焦げ臭い場合は運転を止め、プラグを抜いてください" },
  { item: "臭いが出る場面", detail: "運転開始の直後だけか、運転中ずっとか、冷房と暖房のどちらか、作業の直後からか日数がたってからか" },
  { item: "ドレンホースの先", detail: "室外のホースの先が排水口・下水口の近くにないか、ホースがたるんで水がたまっていないか" },
  { item: "部屋の中の発生源", detail: "エアコン近くのカーテン、ペット、喫煙、芳香剤など、エアコンが吸い込んでいる臭いがないか" },
  { item: "作業内容", detail: "見積書・作業報告で、熱交換器と送風ファンの洗浄が含まれていたか、お掃除機能付きの分解の有無" },
];

const faqs = [
  {
    q: "エアコンクリーニングをしたのに臭いが取れません。やり直してもらえますか？",
    a: "まずはクリーニングを行った業者に連絡してください。ダスキンは、クリーニング後にカビの臭いがする場合は状況確認のため実施店に申し付けるよう案内しています（2026年12月6日確認）。やり直しや補償の条件、連絡の期限は業者ごとに異なるため、エアコンクリーニングの失敗を防ぐ方法のページで各社の規定を比較しています。",
  },
  {
    q: "クリーニングで臭いは必ず取れますか？",
    a: "必ず取れるとは限りません。ダスキンは「ニオイの原因は多岐に渡るため、必ずニオイが取れるとは限りません」としています。おそうじ専科も、本体裏側や電装部品の中、ドレンホース、部屋のカーテンなど、エアコン内部以外が発生元の場合があると説明しています。",
  },
  {
    q: "クリーニングから数日たって臭いが戻ったのはなぜですか？",
    a: "おそうじ専科は、生乾きや雑巾のような臭いが後から出る場合について、部屋に浮遊する雑菌がエアコン内部で繁殖する際に発生する臭いと説明しています。ダイキンは、冷房を止めたあと1〜2時間送風で内部を乾燥させる、フィルターを2週間に1回を目安に掃除するといった方法で、クリーニング後の臭いの発生を抑えられるとしています。",
  },
  {
    q: "市販の消臭スプレーや洗浄スプレーを使ってもよいですか？",
    a: "ダイキンは、市販の洗浄スプレーは使用しないよう案内しています。誤った方法でクリーニングをすると部品の破損による水漏れや電気部品の故障を引き起こし、最悪の場合は発煙・発火につながるおそれがあるためです。",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2 text-left";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function SmellAfterCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/smell-after-cleaning/" },
          { name: "エアコンクリーニング後も臭いが残る場合", href: "/guide/smell-after-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングのガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニング後も臭いが残る原因と対処
            <br className="hidden md:block" />
            業者・メーカーの公式回答で確認
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-06">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンクリーニングの後も臭いが残る場合は、<strong className="font-semibold text-slate-900">まずクリーニングを行った業者に連絡し、状況を確認してもらう</strong>のが基本です。
            臭いの発生元がエアコン内部以外（ドレンホース・本体裏側・部屋の中）にある場合や、作業後に雑菌が増えて臭いが戻る場合もあります。
            当サイトでは{UPDATED}に、ダスキンとおそうじ専科のよくある質問、ダイキンの公式FAQを確認し、原因と対処を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>ダスキンは「必ずニオイが取れるとは限りません」とし、臭いが残る場合は実施店への連絡を案内</li>
              <li>本体裏側・電装部品の中・ドレンホース・カーテンなどが発生元の例がある（おそうじ専科）</li>
              <li>後から出る生乾き臭は、部屋の雑菌が内部で増えたものとの説明がある（おそうじ専科）</li>
              <li>クリーニング後は、冷房停止後1〜2時間の送風乾燥とフィルター清掃で臭いを抑える（ダイキン）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="answers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">業者・メーカーの公式回答の比較</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>回答元</th>
                    <th className={th}>クリーニングで臭いは取れるか</th>
                    <th className={th}>クリーニング後に臭う場合</th>
                  </tr>
                </thead>
                <tbody>
                  {answers.map((a) => (
                    <tr key={a.org}>
                      <td className={`${td} font-semibold`}>{a.org}</td>
                      <td className={td}>{a.removable}</td>
                      <td className={td}>{a.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：ダスキン よくあるご質問 FAQ番号931・762（最終更新2024年5月22日）、おそうじ専科「クリーニング後はカビ臭は、完全に取れるのですか？」（2017年5月2日）、ダイキン「室内機からニオイがする（ルームエアコン）」（{UPDATED}確認）。表は当サイトが要約して並べたものです。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              3社とも、臭いの主な発生元は熱交換器（冷却フィン）や送風ファンなど本体内部であり、クリーニングで効果が期待できるとしています。一方で、ダスキンは必ず取れるとは限らないこと、おそうじ専科は通常のクリーニングでは対応できない場所があることを明記しています。依頼前の見積もりの段階で、臭いが気になっていることを伝えておくと、作業範囲の相談がしやすくなります。見積もりで確認する項目は<Link href="/guide/cleaning-estimate/" className="text-sky-700 underline">エアコンクリーニングの見積もりで確認すること</Link>にまとめています。
            </p>
          </section>

          <section id="causes" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコン内部以外が原因の例</h2>
            <p className="text-sm leading-7 text-slate-700">おそうじ専科のよくある質問では、クリーニング後も臭う場合の発生元として次の例を挙げています。</p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>本体裏側・電装部品の中</strong>：本体と壁の隙間などは通常のクリーニングでは対応できず、より本格的なオーバーホールを勧めるとしています。</li>
              <li><strong>ドレンホースの先端付近</strong>：近くにある下水口の臭いが室内に入り込んだ例があったとしています。</li>
              <li><strong>ドレンホースの勾配</strong>：勾配がとれていないとホース内に水がたまり、カビの発生や腐敗の原因になると説明しています。</li>
              <li><strong>部屋の中の臭い</strong>：エアコン近くのカーテンなどの臭いを、エアコンが吸い込んで吐き出している場合があるとしています。</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              ダイキンも、エアコンは部屋の空気と一緒にホコリや生活臭を吸い込み、内部に付いた臭いと冷房時の結露水によるカビの臭いが混ざって独特の臭いになる場合があると説明しています。臭いの種類ごとの見分け方は<Link href="/symptom/bad-smell/" className="text-sky-700 underline">エアコンが臭い原因と対策</Link>をご覧ください。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">業者に連絡する前に確認しておくこと</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[520px]">
                <thead>
                  <tr>
                    <th className={th}>確認すること</th>
                    <th className={th}>内容</th>
                  </tr>
                </thead>
                <tbody>
                  {checks.map((c) => (
                    <tr key={c.item}>
                      <td className={`${td} font-semibold`}>{c.item}</td>
                      <td className={td}>{c.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">上の公式回答で挙げられている発生元をもとに、当サイトが確認項目として整理したものです。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              やり直しや補償を受けられるかどうか、連絡の期限は業者ごとに異なります。各社の規定は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐ方法</Link>で比較しています。作業後に水が垂れてくる場合は<Link href="/guide/leak-after-cleaning/" className="text-sky-700 underline">エアコンクリーニング後に水漏れした場合</Link>をご覧ください。
            </p>
          </section>

          <section id="prevent" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニング後に臭いを戻さないための使い方</h2>
            <p className="text-sm leading-7 text-slate-700">ダイキンは、クリーニング後に次のことを行うと臭いの発生を抑えられると案内しています。</p>
            <ol className="mt-3 text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-1">
              <li>エアフィルターを2週間に1回を目安に掃除する（自動おそうじ機能付きの機種は設定を「入」にする）</li>
              <li>冷房を止めたあと1〜2時間、送風でエアコン内部を乾燥させる（内部クリーン運転の機能があれば自動に設定する）</li>
              <li>こまめに換気をして、部屋の臭いを吸い込ませない</li>
            </ol>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              また、設定温度に達した後に室内ファンが回り続けると、内部の結露水が蒸発するときにこもった臭いも出るため、ダイキンの一部機種（L型・2009年モデル以降の一部）では「ドライキープ」でファンを止めて臭いを抑えられるとしています。機能の有無は取扱説明書でご確認ください。内部を乾かす運転の詳しい使い方は<Link href="/guide/internal-clean/" className="text-sky-700 underline">エアコンの内部クリーンとは</Link>と<Link href="/guide/mold-prevention/" className="text-sky-700 underline">エアコンのカビ予防</Link>で説明しています。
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
              <li>ダスキン よくあるご質問「エアコンクリーニングをしたら、ニオイは取れるの？」（FAQ番号931）https://www.duskin.jp/faq/detail.aspx?id=931</li>
              <li>ダスキン よくあるご質問「エアコンクリーニングをしてもらったエアコンからカビの臭いがする。どうしたらいいですか？」（FAQ番号762）https://www.duskin.jp/faq/detail.aspx?id=762</li>
              <li>おそうじ専科「クリーニング後はカビ臭は、完全に取れるのですか？」https://souji.com/ufaqs/クリーニング後はカビ臭は、完全に取れるのです</li>
              <li>ダイキン「室内機からニオイがする（ルームエアコン）」https://www.daikincc.com/faq/customer/web/knowledge3012.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐ方法" },
                { href: "/guide/leak-after-cleaning/", label: "エアコンクリーニング後の水漏れ" },
                { href: "/guide/cleaning-estimate/", label: "エアコンクリーニングの見積もりで確認すること" },
                { href: "/guide/mold-health/", label: "エアコンのカビによる健康被害" },
                { href: "/symptom/bad-smell/", label: "エアコンが臭い原因と対策" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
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
