import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの取り付け時間は何時間？｜販売店・メーカー3社の公式の目安（1〜2時間）と長くなる条件【2026年12月確認】",
  description:
    "エアコンの取り付けにかかる時間を、ノジマ・アイリスオーヤマ・パナソニックの公式ページで確認しました。標準的な工事は1〜2時間程度が目安で、追加工事があるとプラス1〜2時間以上、古いエアコンの取り外しはさらに30分程度かかるとされています。真空引きなど作業ごとの時間と当日の準備も掲載しています。",
  alternates: { canonical: "/guide/installation-time/" },
};

const UPDATED = "2026年12月1日";

const faqs = [
  {
    q: "エアコンの取り付けは何時間かかりますか？",
    a: "標準的な工事で1〜2時間程度が目安です。ノジマは1台あたり「1時間半～2時間程度が一般的」、アイリスオーヤマは標準的な設置条件であれば「1～2時間程度が目安」としています（2026年12月1日確認）。",
  },
  {
    q: "取り付け時間が長くなるのはどのような場合ですか？",
    a: "ノジマは、追加工事が発生するとプラス1時間～2時間もしくはそれ以上かかることがあり、古いエアコンの取り外しにはさらに30分程度必要としています。パナソニックの記事では、室外機を戸建ての2階に設置する場合などはさらに時間がかかると説明されています（2026年12月1日確認）。",
  },
  {
    q: "取り付け工事に立ち会う必要はありますか？",
    a: "パナソニックの記事では、室内機の位置決めはとても大切なので、家主は立ち会いたいと説明されています（2026年12月1日確認）。配管の通し方や室外機の置き場所も当日に確認することがあるため、在宅して立ち会うことをおすすめします。",
  },
  {
    q: "訪問の時間帯は指定できますか？",
    a: "依頼先によって異なります。ノジマは、配送日前日の19時から遅くとも21時頃までにSMSで配送時間を知らせると案内しており、時間帯を指定できるのは設置を伴わない宅配便の場合としています（2026年12月1日確認）。依頼の際に各社の案内をご確認ください。",
  },
];

const sources = [
  { who: "ノジマ", time: "1台あたり1時間半～2時間程度", extra: "追加工事でプラス1時間～2時間もしくはそれ以上。古いエアコンの取り外しはさらに30分程度" },
  { who: "アイリスオーヤマ", time: "1～2時間程度（標準的な設置条件）", extra: "記載なし" },
  { who: "パナソニック（UP LIFE の記事）", time: "スムーズに行けば1.5時間ほど", extra: "室外機を戸建ての2階に設置する場合などはさらに時間がかかる" },
];

export default function InstallationTimePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/installation-time/" },
          { name: "エアコンの取り付け時間", href: "/guide/installation-time/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの取り付け時間は何時間？
            <br className="hidden md:block" />
            公式の目安と長くなる条件
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-01">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの取り付けは、<strong className="font-semibold text-slate-900">標準的な工事で1〜2時間程度</strong>が目安です。
            追加工事がある場合や、古いエアコンの取り外しを同時に行う場合は、さらに時間がかかります。
            本記事では、当サイトが{UPDATED}に販売店・メーカー3社の公式ページで確認した目安と、時間が長くなる条件、当日の準備をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">取り付け時間の目安（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>標準工事：<strong>1〜2時間程度</strong>（ノジマ・アイリスオーヤマ）</li>
              <li>追加工事あり：<strong>プラス1〜2時間もしくはそれ以上</strong>（ノジマ）</li>
              <li>古いエアコンの取り外し：<strong>さらに30分程度</strong>（ノジマ）</li>
              <li>真空引き：<strong>10〜15分以上</strong>（メーカーの据付説明書の指定）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">販売店・メーカー3社の公式の目安</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">掲載元</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">標準的な工事の時間</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">長くなる場合の記載</th>
                  </tr>
                </thead>
                <tbody>
                  {sources.map((r) => (
                    <tr key={r.who}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold align-top">{r.who}</td>
                      <td className="border border-slate-300 px-3 py-2 align-top">{r.time}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。エディオンの取付工事のページには所要時間の記載がありませんでした。ヤマダデンキ・ケーズデンキ・ビックカメラ・ヨドバシカメラ・ジョーシン・コジマについては、所要時間を記載した公式ページを確認できなかったため掲載していません。
            </p>
          </section>

          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">工事の流れと時間がかかる作業</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              パナソニックの記事では、取り付けは次の流れで進むと説明されています。
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li>既存の室内機・室外機・配管を外す（交換の場合）</li>
              <li>新しい室内機の位置を決めて取り付ける</li>
              <li>配管を通し、室外機と接続する</li>
              <li>真空引きを行う</li>
              <li>試運転をして完了</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              このうち真空引きは、メーカーの据付説明書で時間が指定されている作業です。当サイトが確認した5社の据付説明書では「10〜15分間」または「15分以上」で、その後にも数分そのままにして漏れがないことを確かめる手順があります。詳しくは<Link href="/guide/vacuum-pumping/" className="text-sky-700 underline">エアコンの真空引きとは</Link>に掲載しています。
            </p>
          </section>

          <section id="longer" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">時間が長くなる主な条件</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>追加工事がある</strong>：ノジマは、配管穴あけや専用コンセントの増設などの追加工事が発生する場合があり、その場合はプラス1時間～2時間もしくはそれ以上かかることがあるとしています</li>
              <li><strong>古いエアコンの取り外し</strong>：ノジマは、さらに30分程度必要としています</li>
              <li><strong>室外機の設置場所</strong>：パナソニックの記事では、室外機を戸建ての2階に設置する場合などはさらに時間がかかると説明されています</li>
              <li><strong>作業スペース</strong>：ノジマは、部屋が散らかっている場合は作業スペースの確保に時間がかかるとしています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              追加工事の種類と家電量販店の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に、専用コンセントが必要かどうかは<Link href="/guide/dedicated-outlet/" className="text-sky-700 underline">エアコンの専用コンセントは必要か</Link>に掲載しています。
            </p>
          </section>

          <section id="prepare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">当日を短く終えるための準備</h2>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>室内機の下と室外機の置き場所を片付ける</strong>：作業スペースの確保に時間がかからないようにします</li>
              <li><strong>立ち会う</strong>：パナソニックの記事では、室内機の位置決めはとても大切なので、家主は立ち会いたいと説明されています</li>
              <li><strong>追加工事の有無を事前に伝える</strong>：配管の長さ、壁の材質、コンセントの形状を伝えておくと、当日の判断が早くなります</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              訪問の時間帯の決まり方は依頼先によって異なります。ノジマは、配送日前日の19時から遅くとも21時頃までにSMSで配送時間を知らせると案内しています。
              工事後に不具合があった場合の対処は<Link href="/guide/installation-trouble/" className="text-sky-700 underline">取り付け工事のトラブルの対処</Link>に掲載しています。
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
              <li>ノジマ 家電小ネタ帳「エアコンを取り付けするには？費用やおすすめ業者、自分でできるのかも解説」https://www.nojima.co.jp/support/koneta/157575/</li>
              <li>ノジマ よくあるご質問「商品の配送・設置・工事について教えてください」https://www.nojima.co.jp/support/faq/10287/</li>
              <li>アイリスオーヤマ ＋1 Day「エアコンの取り付け工事にはいくらかかる？」https://www.irisohyama.co.jp/plusoneday/electronics/567</li>
              <li>パナソニック UP LIFE「エアコン購入に最適な時期は？ 取付けや工事の確認ポイントも紹介」https://panasonic.jp/life/air/170033.html</li>
              <li>真空引きの時間：当サイト「エアコンの真空引きとは」（2026年11月30日にメーカー5社の据付説明書で確認）</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/vacuum-pumping/", label: "エアコンの真空引きとは" },
                { href: "/guide/dedicated-outlet/", label: "エアコンの専用コンセントは必要か" },
                { href: "/guide/installation-trouble/", label: "取り付け工事のトラブルの対処" },
                { href: "/guide/kurashi-market-installation/", label: "くらしのマーケットでエアコン取り付けを頼む場合" },
                { href: "/guide/insect-cap/", label: "ドレンホースの防虫キャップは必要か" },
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
