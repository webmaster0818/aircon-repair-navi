import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの室外機から水が出る原因｜冷房・暖房別にメーカー4社の公式説明で確認【2026年12月確認】",
  description:
    "エアコンの室外機から水が出る原因を、日立・シャープ・富士通ゼネラル・パナソニックの公式情報で冷房・暖房別に確認しました。霜取り運転や配管の結露による水は故障ではありません。排水で困る場合の相談先と、寒冷地での凍結の注意点も掲載しています。",
  alternates: { canonical: "/guide/outdoor-unit-water/" },
};

const UPDATED = "2026年12月7日";

const faqs = [
  {
    q: "エアコンの室外機から水が出るのは故障ですか？",
    a: "メーカー各社は故障や異常ではないと説明しています。暖房時は霜取り運転で溶けた霜が水や湯気になって室外機の底から出ます。冷房時は冷えた配管や接続部分に付いた水滴が落ちることがあります（日立・シャープ・富士通ゼネラル、2026年12月7日確認）。",
  },
  {
    q: "暖房中に室外機から湯気が出ていますが大丈夫ですか？",
    a: "霜取り運転によるものです。日立は、寒い時期に暖房運転すると室外機から白い煙のようなものが見えることがあり、霜が溶けて水や蒸気になったものと説明しています。シャープも、霜取り運転で溶けた霜が白い煙（湯気）となって出たり、水となって室外機の底から出たりすることは異常ではないとしています（2026年12月7日確認）。",
  },
  {
    q: "室外機から出る水で床やベランダがぬれて困ります。どうすればよいですか？",
    a: "シャープは、ぬれて困る場合は購入した販売店に排水工事を相談するよう案内しています。ただし一部の寒冷地域では室外機が凍結するおそれがあり、工事できない場合があるとしています（2026年12月7日確認）。",
  },
  {
    q: "寒冷地で室外機の排水口にパイプを付けてもよいですか？",
    a: "日立は、寒冷地ではドレンパイプ内や室外機の底面で水が凍って排水しづらくなり、室外機内部（モーターなど）が凍結して故障につながるおそれがあるため、ブッシュやドレンパイプを使用しないよう案内しています。寒冷地向けの暖房エアコンにはブッシュ・ドレンパイプが付属していないとしています（2026年12月7日確認）。",
  },
];

const rows = [
  { mode: "暖房", where: "室外機の底（排水口・ドレン穴）", why: "暖房中は室外機の熱交換器が外気より冷たくなり、霜が付く。霜を溶かす霜取り運転で水や湯気が出る", judge: "故障ではない" },
  { mode: "冷房・除湿", where: "配管や配管接続部（接続バルブ）", why: "冷えた配管・接続部に水滴が付き、落ちる", judge: "故障ではない" },
  { mode: "冷房・除湿", where: "室外機の近くのドレンホースの先端", why: "室内機で出た結露水がドレンホースから排水されている。室外機からの水ではない", judge: "正常な排水" },
];

const makers = [
  { maker: "日立", text: "暖房時の水は「室外機内部に付着した霜が溶けて排水されたもの」で「室外機の異常ではありません」。溶けた水は室外機底面の「ドレン穴」から排水。寒冷地ではブッシュ・ドレンパイプを使用しない", src: "公式FAQ「暖房運転時、室外機から水が出ています。」" },
  { maker: "シャープ", text: "暖房時は霜取り運転でとけた霜が白い煙（湯気）や水となって室外機の底から出る。冷房時は冷えた配管や配管接続部に水滴が付き、滴下することがある。ぬれて困る場合は販売店に排水工事を相談", src: "取扱説明書（AC-N22ATC ほか）" },
  { maker: "富士通ゼネラル", text: "暖房・除湿（再熱）時は自動霜取り運転で溶けた水や冷えた熱交換器に付いた水が出る。冷房・除湿時は冷えた接続バルブに水が付いて流れ出る。寒冷地では凍結するため排水口をふさがない", src: "取扱説明書（AS-ZN253N ほか）" },
  { maker: "パナソニック", text: "暖房運転時、室外機の熱交換器は外気温より低くなり、空気中の水分が結露・凍結して霜が付く。霜が付くと霜取り運転を行い、その間は暖房が止まる", src: "公式サイト「霜取り運転について解説」" },
];

export default function OutdoorUnitWaterPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/outdoor-unit-water/" },
          { name: "エアコンの室外機から水が出る原因", href: "/guide/outdoor-unit-water/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの室外機から水が出る原因
            <br className="hidden md:block" />
            冷房・暖房別の見分け方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-07">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの室外機から水が出ていても、
            <strong className="font-semibold text-slate-900">多くの場合は故障ではありません</strong>。
            暖房中は霜取り運転で溶けた霜が、冷房中は冷えた配管に付いた水滴が、室外機から出ます。
            本記事では、当サイトが{UPDATED}に確認したメーカー4社の公式情報をもとに、運転の種類ごとの原因と、排水で困る場合の相談先をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">室外機から出る水についての要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>暖房中：<strong>霜取り運転で溶けた水・湯気</strong>が室外機の底から出る（故障ではない）</li>
              <li>冷房中：<strong>冷えた配管・接続部の水滴</strong>が落ちる（故障ではない）</li>
              <li>ぬれて困る場合：<strong>販売店に排水工事を相談</strong>（シャープ）。寒冷地は凍結のため工事できない場合がある</li>
              <li>室内機から水が垂れる場合は別の症状です。<Link href="/guide/water-leak/" className="text-sky-700 underline">エアコンの水漏れ</Link>をご確認ください</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="types" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運転の種類と水が出る場所の見分け方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              メーカー各社の説明をもとに、水が出ている場所から原因を見分けられるよう当サイトで整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">運転</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">水が出る場所</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">原因</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">判断</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.mode}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.where}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.why}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top whitespace-nowrap">{r.judge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              室外機の近くまで伸びているドレンホースから出る水は、室内機で出た結露水です。ホースの先端が詰まっていたり、持ち上がっていたり、たまり水に浸かっていたりすると、水が流れずに室内機から水漏れすることがあると日立は説明しています。
            </p>
          </section>

          <section id="makers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー4社の室外機の水についての記載</h2>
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
            <p className="mt-2 text-xs leading-6 text-slate-400">※{UPDATED}確認。お使いの機種の詳細は取扱説明書をご確認ください。</p>
          </section>

          <section id="trouble" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">排水で困る場合・点検を依頼したほうがよい場合</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>ベランダや通路がぬれて困る</strong>：シャープは購入した販売店に排水工事を相談するよう案内しています。富士通ゼネラルは、室内機・室外機からの排水が隣家などの迷惑にならないよう、水はけの良い所に設置するよう取扱説明書に記載しています</li>
              <li><strong>寒冷地で排水が凍る</strong>：日立は、寒冷地ではブッシュやドレンパイプを使用しないよう案内しています。富士通ゼネラルは、室外機の排水口をふさがないよう記載しています</li>
              <li><strong>暖房が止まる時間が長い・暖まらない</strong>：霜取り運転の間は暖房が止まります。暖まらない場合の確認点は<Link href="/guide/heating-not-working/" className="text-sky-700 underline">エアコンの暖房が効かない原因</Link>に掲載しています</li>
              <li><strong>室外機のファンや圧縮機が動かない</strong>：<Link href="/guide/outdoor-unit-not-working/" className="text-sky-700 underline">エアコンの室外機が動かない原因</Link>をご確認ください</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              台風や大雨で室外機が浸水・冠水した場合は、日立はエアコンを使用せず、ブレーカーを切ってから電源プラグを抜くよう案内しています。浸水が浅くても泥や砂が入り込むと内部部品に不具合が生じる可能性があるとしています。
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
              <li>日立 よくあるご質問「暖房運転時、室外機から水が出ています。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/a16.html</li>
              <li>日立 よくあるご質問「夏季になる前に行う、エアコンの試運転の方法を知りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-101.html</li>
              <li>日立「エアコンの室外機が浸水・冠水したときの対処方法」https://www.kadenova.global/ja-jp/hitachi/ra/contents/ra_qa/contents15.html</li>
              <li>シャープ ルームエアコン 取扱説明書（AC-N22ATC ほか）https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf</li>
              <li>富士通ゼネラル ルームエアコン 取扱説明書（AS-ZN253N ほか）https://fujitsu-general.com/datafiles/W9322864420-0301_OM_Ja_AS-ZN253N-W.pdf</li>
              <li>パナソニック「冬の暖房時、エアコンが勝手に止まる原因は？ 霜取り運転について解説」https://panasonic.jp/aircon/contents/defrosting.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/water-leak/", label: "エアコンの水漏れ" },
                { href: "/guide/outdoor-unit-not-working/", label: "エアコンの室外機が動かない原因" },
                { href: "/guide/heating-not-working/", label: "エアコンの暖房が効かない原因" },
                { href: "/guide/pokopoko-noise/", label: "エアコンのポコポコ音の原因と止め方" },
                { href: "/guide/test-run/", label: "エアコンの試運転のやり方" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除方法" },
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
