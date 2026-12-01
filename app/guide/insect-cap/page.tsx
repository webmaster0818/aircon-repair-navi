import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの防虫キャップは必要か｜ドレンホースの虫対策と逆流防止部品をメーカー公式で確認【2026年12月確認】",
  description:
    "エアコンのドレンホースの防虫キャップについて、パナソニック・三菱電機・日立・シャープの公式情報を確認しました。パナソニックは防虫キャップやネットをすすめ、詰まりの点検も案内しています。ポコポコ音の対策部品（三菱電機 MAC-852GB 1,320円）と、ホースの先端をふさがない注意点も掲載しています。",
  alternates: { canonical: "/guide/insect-cap/" },
};

const UPDATED = "2026年12月1日";

const faqs = [
  {
    q: "エアコンの防虫キャップは必要ですか？",
    a: "必須ではありませんが、メーカーがすすめている例があります。パナソニックは、ドレンホースは細くて砂ボコリや虫の巣で詰まりやすいとしたうえで「虫やゴミが入り込むのを防ぐなら、防虫用のキャップやネットをかぶせておくのもおすすめです」と案内しています（2026年12月1日確認）。",
  },
  {
    q: "防虫キャップを付けるときの注意点はありますか？",
    a: "排水をさまたげないことです。シャープの取扱説明書は「ドレンホースの先端は、ふさがないようにしてください」としています。パナソニックは、ドレンホースが詰まっていないか時々のぞき込み、詰まっている場合は掃除するよう案内しています（2026年12月1日確認）。キャップを付けた後も、先端から水が出ているかを時々ご確認ください。",
  },
  {
    q: "メーカー純正の防虫キャップはありますか？",
    a: "当サイトが2026年12月1日に主要メーカーの公式サイト・部品ページを確認した範囲では、純正の防虫キャップは見つかりませんでした。三菱電機はポコポコ音の対策部品として「ドレンエア逆流防止部品」（MAC-852GB・希望小売価格1,320円・税込）を掲載しています。",
  },
  {
    q: "エアコンからポコポコ音がするのは虫と関係がありますか？",
    a: "ポコポコ音は、日立の説明では冷房・除湿運転中や停止中にドレンホースから外気が流入することで発生する音で、換気扇の使用中や風が強い日に発生しやすいとされています（2026年12月1日確認）。虫とは別の現象です。シャープは、エアコン用逆流防止弁を取り付けると改善することがあるとしています。",
  },
];

const makers = [
  { maker: "パナソニック", text: "ドレンホースは「細くて砂ボコリや虫の巣で詰まりやすい」。防ぐなら「防虫用のキャップやネットをかぶせておくのもおすすめ」。時々のぞき込み、詰まっていれば掃除", src: "UP LIFE（パナソニック公式）" },
  { maker: "シャープ", text: "「ドレンホースの先端は、ふさがないようにしてください」。ポコポコ音は「エアコン用逆流防止弁を取り付けると改善することがあります（ホームセンターなどで販売されています）」", src: "取扱説明書（AC-N22ATC ほか）" },
  { maker: "三菱電機", text: "ポコポコ音の対策部品「ドレンエア逆流防止部品」（MAC-852GB）。取付けは「お買上げの販売店」へ相談", src: "公式FAQ No.723・部品ページ" },
  { maker: "日立", text: "ポコポコ音は「ドレンホースから外気が流入することで発生する音」。換気扇の使用中や風が強い日に発生しやすい", src: "公式FAQ「室内機の音の原因を知りたいです。」" },
];

export default function InsectCapPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/insect-cap/" },
          { name: "エアコンの防虫キャップは必要か", href: "/guide/insect-cap/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの防虫キャップは必要か
            <br className="hidden md:block" />
            ドレンホースの虫対策と注意点
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-01">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの防虫キャップは、室外に出ているドレンホース（結露水の排水ホース）の先端に付けて、虫やゴミの侵入を防ぐ部品です。
            <strong className="font-semibold text-slate-900">必須の部品ではありませんが、パナソニックは防虫キャップやネットをすすめています</strong>。
            一方で、ホースの先端をふさぐと排水がさまたげられるため、付けた後の点検が大切です。
            本記事では、当サイトが{UPDATED}に確認したメーカー4社の公式情報をもとにご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">防虫キャップについての公式情報の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>必要性：<strong>必須ではない</strong>。パナソニックは虫・ゴミ対策として<strong>キャップやネットをすすめている</strong></li>
              <li>注意点：<strong>ホースの先端をふさがない</strong>（シャープ）、<strong>詰まりを時々点検</strong>（パナソニック）</li>
              <li>純正品：当サイトが確認した範囲では<strong>見つからず</strong></li>
              <li>ポコポコ音：虫とは別の現象。<strong>逆流防止部品で改善することがある</strong>（三菱電機・シャープ）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="makers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー4社のドレンホースについての記載</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">記載の内容</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">資料</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.text}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">※{UPDATED}確認。東芝・ダイキン・富士通ゼネラルについては、防虫キャップに関する公式の記載を確認できなかったため掲載していません。</p>
          </section>

          <section id="howto" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">防虫キャップを付けるときの確認点</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              メーカーの記載をもとに、当サイトで確認点をまとめました。製品ごとの取り付け方は、各製品の説明書に従ってください。
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>排水をさまたげない形のものを選ぶ</strong>：シャープはホースの先端をふさがないよう求めています</li>
              <li><strong>ホースの太さに合うものを選ぶ</strong>：合わないと外れたり、すき間から虫が入ったりします</li>
              <li><strong>付けた後も時々点検する</strong>：パナソニックは、ドレンホースが砂ボコリや虫の巣で詰まりやすいとして、のぞき込んで詰まりを掃除するよう案内しています</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ドレンホースが詰まると、排水できない結露水が室内機から漏れることがあります。室内機から水が漏れる場合の原因と対処は<Link href="/guide/water-leak/" className="text-sky-700 underline">エアコンの水漏れ</Link>に、室外機まわりのお手入れは<Link href="/guide/outdoor-unit-cleaning/" className="text-sky-700 underline">エアコンの室外機の掃除方法</Link>に掲載しています。
            </p>
          </section>

          <section id="pokopoko" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ポコポコ音と逆流防止部品</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              ドレンホースに付ける部品には、防虫キャップのほかに、ポコポコ音を抑える逆流防止部品があります。
              日立は、ポコポコ音は冷房・除湿運転中や停止中にドレンホースから外気が流入することで発生する音で、換気扇の使用中や風が強い日に発生しやすいと説明しています。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>三菱電機</strong>：対策部品「ドレンエア逆流防止部品」（MAC-852GB・希望小売価格1,320円・税込・全シリーズ）。取付けは購入した販売店へ相談するよう案内しています。あわせて、ドレンホースの先端を風があたらない方向へ向けるよう案内しています</li>
              <li><strong>シャープ</strong>：エアコン用逆流防止弁を取り付けると改善することがあり、ホームセンターなどで販売されていると記載しています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ポコポコ以外の音も含めた異音の原因は<Link href="/guide/noise/" className="text-sky-700 underline">エアコンの異音の原因と対処</Link>に掲載しています。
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
              <li>パナソニック UP LIFE「エアコンの室外機は掃除が必要！」https://panasonic.jp/life/air/170005.html</li>
              <li>シャープ ルームエアコン 取扱説明書（AC-N22ATC ほか）https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf</li>
              <li>三菱電機 よくあるご質問 No.723 https://faq01.mitsubishielectric.co.jp/faq/show/723?site_domain=default</li>
              <li>三菱電機 霧ヶ峰 別売部品 https://www.mitsubishielectric.co.jp/home/kirigamine/product/parts/index.html</li>
              <li>日立 よくあるご質問「室内機の音の原因を知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-65.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/water-leak/", label: "エアコンの水漏れ" },
                { href: "/guide/noise/", label: "エアコンの異音の原因と対処" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除方法" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/parts-names/", label: "エアコンの部品の名称と役割" },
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
