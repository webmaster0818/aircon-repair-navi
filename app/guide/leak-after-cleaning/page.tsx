import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンクリーニング後に水漏れした場合の対処｜日立公式の確認手順と、依頼先ごとの申し出期限（7日・1週間・30日）【2026年12月確認】",
  description:
    "エアコンクリーニング後に室内機から水漏れした場合の対処を、日立の公式FAQの確認手順と、パナソニック・パルシステム・おそうじ本舗・くらしのマーケットの補償条件（申し出期限・対象範囲）で整理しました。",
  alternates: { canonical: "/guide/leak-after-cleaning/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "クリーニング後に水漏れしたら、まず何をすればよいですか？",
    a: "日立は、エアコンから水が漏れている場合はいったん使用を控え、スイッチを切って電源プラグを抜くよう案内しています。水漏れしたまま使い続けると、壁や家具を傷めるおそれがあるためです。そのうえで屋外のドレンホースを確認し、改善しない場合は作業した依頼先に連絡してください（2026年12月5日確認）。",
  },
  {
    q: "いつまでに連絡すればよいですか？",
    a: "依頼先によって異なります。パナソニックは作業実施後7日以内、パルシステムは作業終了日から1週間を過ぎた指摘には対応できない場合があるとし、おそうじ本舗は補償期間を作業後30日間としています（2026年12月5日確認）。気づいた時点ですぐに連絡することをおすすめします。",
  },
  {
    q: "水で濡れた床や家具は補償されますか？",
    a: "依頼先の補償の内容によって異なります。くらしのマーケットの損害賠償補償制度は、作業中に内装や家具が濡れた場合を対象の例に挙げていますが、2026年12月31日午後4時で終了すると告知されています（2026年12月23日確認）。1月以降に受ける作業は対象外のため、店舗が独自に加入している保険をご確認ください。ご自身の火災保険・家財保険の対象となる場合もあります。",
  },
  {
    q: "賃貸住宅で水漏れを放置するとどうなりますか？",
    a: "国土交通省の「原状回復をめぐるトラブルとガイドライン（再改訂版）」では、賃借人所有のクーラーから水漏れし、放置したため壁が腐食した場合は、善管注意義務違反と判断されることが多いとしています。賃貸人所有のエアコンでも、水漏れを放置したり手入れを怠ったりした場合は、通常の使用による損耗を超えると判断されることが多いとされています。水漏れに気づいたら早めに対処し、管理会社にも連絡してください。",
  },
];

const terms = [
  { name: "パナソニック", limit: "作業実施後7日以内", content: "作業が原因と推測される不具合は指定の連絡先へ連絡。作業が原因の場合は無償で点検・対応" },
  { name: "パルシステム", limit: "作業終了日から1週間", content: "作業前後に立ち会いで動作などを確認。1週間を過ぎた指摘は対応できない場合あり" },
  { name: "おそうじ本舗", limit: "作業後30日間", content: "責任保険に加入。担当店舗が対応し、連絡がつかない場合は本部のフリーダイヤル（0120-24-1000）" },
  { name: "くらしのマーケット", limit: "制度は2026年12月31日午後4時で終了", content: "同じ時刻までに店舗から届出があった事故だけが対象になり得る。1月以降の作業は対象外のため、店舗独自の保険を確認（2026年12月23日確認）" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function LeakAfterCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/leak-after-cleaning/" },
          { name: "エアコンクリーニング後の水漏れ", href: "/guide/leak-after-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニング後に水漏れした場合の対処
            <br className="hidden md:block" />
            確認の手順と依頼先への連絡期限
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンクリーニングの後に室内機から水が漏れた場合は、<strong className="font-semibold text-slate-900">運転を止めて電源プラグを抜き、屋外のドレンホースを確認したうえで、作業した依頼先に期限内に連絡</strong>してください。
            申し出の期限は依頼先によって7日・1週間・30日と異なります。当サイトでは{UPDATED}に、日立の公式FAQと4つの依頼先の補償条件を確認して整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>まず使用を控え、スイッチを切って電源プラグを抜く（日立）</li>
              <li>ドレンホースの折れ・持ち上がり・ゴミ詰まり・先端の水没を確認する</li>
              <li>吹き出し口以外からの水漏れは内部の不具合の可能性があり、自分での対処は難しい（日立）</li>
              <li>連絡期限：パナソニック7日以内・パルシステム1週間・おそうじ本舗30日間</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">水漏れに気づいたときの確認手順</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-2">
              <li><strong>運転を止め、電源プラグを抜く</strong>：日立は、水漏れしたまま使い続けると家の壁や家具を傷めるおそれがあるとして、使用を控えるよう案内しています。</li>
              <li><strong>水漏れの状況を記録する</strong>：漏れている場所（吹き出し口・本体の下・配管の付け根など）、濡れた範囲を写真や動画で残します。依頼先への説明や補償の申請に役立ちます。</li>
              <li><strong>屋外のドレンホースを確認する</strong>：日立は、ホースが折れ曲がったり持ち上がったりしている、ゴミが詰まっている、先端が水に浸かっている場合に、室内機側に水があふれることがあるとしています。</li>
              <li><strong>エアフィルターを確認する</strong>：フィルターが汚れていると吹出し口が結露しやすくなり、水滴が落ちることがあります（日立）。クリーニング直後であれば、フィルターが正しく取り付けられているかを確認します。</li>
              <li><strong>作業した依頼先に連絡する</strong>：吹き出し口以外から漏れている場合は、本体内部の部品や排水経路の不具合の可能性があり、自分での対処は難しいと日立は案内しています。分解はせず、作業した依頼先に点検を依頼してください。</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              クリーニングとは関係なく起きる水漏れの原因と修理費用は<Link href="/guide/water-leak/" className="text-sky-700 underline">エアコンの水漏れを自分で直す方法</Link>に、吹き出し口に水滴がつく場合は<Link href="/guide/vent-water-droplets/" className="text-sky-700 underline">エアコンの吹き出し口に水滴がつく原因</Link>に掲載しています。
            </p>
          </section>

          <section id="terms" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼先ごとの申し出期限と補償</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className={th}>依頼先</th>
                    <th className={th}>申し出の期限</th>
                    <th className={th}>補償・対応の内容</th>
                  </tr>
                </thead>
                <tbody>
                  {terms.map((t) => (
                    <tr key={t.name}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{t.name}</td>
                      <td className={td}>{t.limit}</td>
                      <td className={td}>{t.content}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式ページ（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              4つの依頼先を比べると、最も短いパナソニックの7日と最も長いおそうじ本舗の30日では、約4倍の差があります。作業の当日中に冷房または暖房を運転し、水漏れ・冷え方・音を確認しておくと、短い期限でも申し出に間に合います。
              くらしのマーケットの損害賠償補償制度は2026年12月31日午後4時で終了すると告知されています（2026年12月23日確認）。12月に予約した場合でも、1月以降に受ける作業は対象外です。
            </p>
          </section>

          <section id="rental" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">賃貸住宅で水漏れした場合</h2>
            <p className="text-sm leading-7 text-slate-700">
              国土交通省の「原状回復をめぐるトラブルとガイドライン（再改訂版）」では、クーラーの保守は所有者が行うものとしたうえで、水漏れを放置して壁を腐食させた場合は、通常の使用による損耗を超える、または善管注意義務違反と判断されることが多いとしています。
              賃貸住宅で水漏れに気づいた場合は、クリーニングの依頼先に加えて、管理会社や賃貸人にも早めに連絡してください。
              退去時のクリーニング費用の負担は<Link href="/guide/rental-cleaning/" className="text-sky-700 underline">賃貸のエアコンクリーニングは誰が負担するか</Link>でご説明しています。
            </p>
          </section>

          <section id="prevent" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼前に確認しておくこと</h2>
            <p className="text-sm leading-7 text-slate-700">
              国民生活センターは、クリーニングが原因の故障や、作業中に壁や床、家具などを傷つけた場合に備え、契約前に補償の内容や保険への加入を確認するよう助言しています（2025年2月28日公表）。
              申し出の期限と補償の範囲は、見積もりの段階で確認しておくと安心です。確認項目は<Link href="/guide/cleaning-estimate/" className="text-sky-700 underline">エアコンクリーニングの見積もりで確認すること</Link>に、トラブルの事例は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐには</Link>にまとめています。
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
              <li>日立 よくあるご質問「エアコン（室内機）から水が漏れています。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-130.html</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>パルシステム「エアコンクリーニング」https://www.pal-system.co.jp/house-and-life/aircon-cleaning/</li>
              <li>おそうじ本舗 よくあるご質問「サービスの不備や事故があった場合には、補償をしてもらえますか？」https://www.osoujihonpo.com/house-cleaning/faq/42/</li>
              <li>くらしのマーケット「損害賠償補償制度」https://curama.jp/guarantee/</li>
              <li>くらしのマーケット「損害賠償補償制度」終了のお知らせ（2026年12月17日付・2026年12月23日確認）https://faq.curama.jp/docs/user/trouble-and-compensation/compensation-policy-end</li>
              <li>国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」https://www.mlit.go.jp/common/001016469.pdf</li>
              <li>国民生活センター「ハウスクリーニングのトラブルにご注意」（2025年2月28日）https://www.kokusen.go.jp/news/data/n-20250228_1.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/water-leak/", label: "エアコンの水漏れを自分で直す方法" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐには" },
                { href: "/guide/cleaning-estimate/", label: "エアコンクリーニングの見積もりで確認すること" },
                { href: "/guide/vent-water-droplets/", label: "吹き出し口に水滴がつく原因" },
                { href: "/symptom/water-leak/", label: "症状別：水漏れ" },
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
