import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "お掃除機能付きエアコンの見分け方｜リモコン・ダストボックス・取扱説明書・品番で確認する方法とメーカー8社の対象シリーズ【2026年12月確認】",
  description:
    "お掃除機能付きエアコンかどうかの見分け方を、パナソニック・三菱電機・日立の公式の説明にもとづいて整理しました。メーカー8社の現行シリーズのうちお掃除機能付きのもの、機能の有無によるクリーニング料金の差も掲載しています。",
  alternates: { canonical: "/guide/auto-clean-identify/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "お掃除機能付きかどうかを一番簡単に見分ける方法は？",
    a: "リモコンのボタンを見る方法です。パナソニックは「手動おそうじ」「フィルター掃除」などのボタンがあればお掃除機能あり、三菱電機は「フィルターおそうじメカ運転」「お掃除」ボタンがあればお掃除機能ありと案内しています。ボタンがリモコンのカバーの内側に隠れている場合もあります（2026年12月5日確認）。",
  },
  {
    q: "「内部クリーン」ボタンがあれば、お掃除機能付きですか？",
    a: "いいえ。パナソニックは「内部クリーン」「内部清掃」などのボタンしかない場合はお掃除機能ありエアコンではないとし、三菱電機も「内部クリーンはフィルターお掃除機能と異なる機能です」と説明しています。",
  },
  {
    q: "品番で見分けられますか？",
    a: "パナソニック製は、品番に「X」が含まれていればお掃除機能ありと公式に案内されています（例：CS-※X※※※）。品番は本体の銘板・取扱説明書・保証書に記載されています。他のメーカーには同じ規則は案内されていないため、品番からシリーズを調べ、メーカーの製品ページや機能一覧表で確認してください。",
  },
  {
    q: "お掃除機能付きだとクリーニング料金はいくら高くなりますか？",
    a: "2026年12月5日に確認した公式料金（壁掛け1台・税込）では、ダスキンが15,400円→26,400円、パナソニック（通常分解）が17,600円→22,000円、三菱電機が11,550円→20,900円（別途基本料金3,300円）でした。差額は4,400円〜11,000円です。",
  },
];

const steps = [
  {
    title: "リモコンのボタンを見る",
    body: "「手動おそうじ」「フィルター掃除」「フィルターおそうじメカ運転」「お掃除」などのボタンがあれば、お掃除機能付きです。カバーの内側に隠れている場合もあります。「内部クリーン」「内部清掃」のボタンだけの場合は、お掃除機能付きではありません。",
    src: "パナソニック・三菱電機",
  },
  {
    title: "前面パネルを開けてダストボックスを探す",
    body: "前面パネルを開けたときに、フィルターのホコリをためるダストボックスがあれば、お掃除機能付きです。パネルの開け方は取扱説明書に従ってください。",
    src: "三菱電機",
  },
  {
    title: "取扱説明書の目次とお手入れのページを見る",
    body: "目次に「フィルター掃除」がある、またはお手入れのページに「ダストボックス」の記載がある製品は、自動フィルター掃除運転を搭載しています。",
    src: "日立",
  },
  {
    title: "品番を確認する",
    body: "パナソニック製は、品番に「X」が含まれていればお掃除機能付きです。他社製は、品番からシリーズを調べて次の手順で確認します。",
    src: "パナソニック",
  },
  {
    title: "メーカーの製品一覧・機能一覧表で確認する",
    body: "シリーズ別の機能一覧表で「フィルター自動お掃除」の欄に印があるかを確認します。日立はカタログの最後のページの一覧表でも確認できると案内しています。",
    src: "日立",
  },
];

const series = [
  { maker: "ダイキン", yes: "R（うるさらX）・A・F・C・H", no: "E・D（製品ページに記載なし）" },
  { maker: "パナソニック", yes: "X・EX・GX・UX・TX", no: "—" },
  { maker: "三菱電機（家電量販店モデル）", yes: "FZ・Z・X・R・FD・ZD・XD", no: "FL・S・GE" },
  { maker: "日立", yes: "X・W・G", no: "E・D" },
  { maker: "東芝", yes: "DR-C7・V-DR・V-DZ・V-DX・DRNU", no: "V-X・V-M・E-C5S" },
  { maker: "シャープ", yes: "R・V", no: "E・DG" },
  { maker: "富士通ゼネラル", yes: "X・Z・W・D（2026年度）、ZN・WN（2027年度）", no: "L・C" },
  { maker: "コロナ", yes: "S・SPK・SV・Z", no: "W" },
];

const fees = [
  { name: "ダスキン", no: "15,400円", yes: "26,400円", diff: "11,000円" },
  { name: "パナソニック（通常分解）", no: "17,600円", yes: "22,000円", diff: "4,400円" },
  { name: "三菱電機（別途基本料金3,300円）", no: "11,550円", yes: "20,900円", diff: "9,350円" },
  { name: "CaSy（カジー）", no: "13,200円", yes: "21,780円", diff: "8,580円" },
  { name: "パルシステム", no: "13,200円", yes: "23,100円", diff: "9,900円" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function AutoCleanIdentifyPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/auto-clean-identify/" },
          { name: "お掃除機能付きエアコンの見分け方", href: "/guide/auto-clean-identify/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            お掃除機能付きエアコンの見分け方
            <br className="hidden md:block" />
            リモコン・本体・取扱説明書・品番での確認方法
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンクリーニングの料金は、お掃除機能（フィルター自動お掃除）の有無で大きく変わるため、申し込みの前に確認が必要です。<strong className="font-semibold text-slate-900">最も簡単なのはリモコンのボタンを見る方法で、次に前面パネル内のダストボックスの有無</strong>で確認できます。
            当サイトでは{UPDATED}にパナソニック・三菱電機・日立が公式に案内している見分け方を確認し、5つの手順にまとめました。あわせて、メーカー8社の製品ページでお掃除機能付きの現行シリーズを確認し、一覧にしています。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>リモコンに「手動おそうじ」「フィルター掃除」などのボタンがあればお掃除機能付き</li>
              <li>「内部クリーン」はお掃除機能とは別の機能（パナソニック・三菱電機）</li>
              <li>前面パネルを開けてダストボックスがあればお掃除機能付き</li>
              <li>パナソニック製は品番に「X」が含まれていればお掃除機能付き</li>
              <li>機能の有無によるクリーニング料金の差は、確認した5社で4,400円〜11,000円</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見分け方の5つの手順</h2>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-slate-200 p-4">
                  <p className="font-bold text-slate-900">
                    {i + 1}. {s.title}
                  </p>
                  <p className="mt-1 text-sm leading-7 text-slate-700">{s.body}</p>
                  <p className="mt-1 text-xs text-slate-400">根拠：{s.src}の公式案内（{UPDATED}確認）</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダイキン・東芝・シャープ・富士通ゼネラル・コロナについては、当サイトの確認では見分け方を説明した公式のページは見つかりませんでした。これらのメーカーの機種は、手順1〜3と5で確認してください。
            </p>
          </section>

          <section id="series" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー8社：お掃除機能付きの現行シリーズ</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>メーカー</th>
                    <th className={th}>お掃除機能付きのシリーズ</th>
                    <th className={th}>お掃除機能なしのシリーズ</th>
                  </tr>
                </thead>
                <tbody>
                  {series.map((s) => (
                    <tr key={s.maker}>
                      <td className={`${td} font-semibold`}>{s.maker}</td>
                      <td className={td}>{s.yes}</td>
                      <td className={td}>{s.no}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社の製品一覧・機能一覧ページ（{UPDATED}確認）。現行モデルについての確認で、同じシリーズ名でも過去の年式に当てはまるとは限りません。住宅設備向けなどのモデルは含みません。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              お掃除機能が掃除する範囲と、お掃除機能付きでも業者クリーニングが必要になる場合は<Link href="/guide/auto-clean-function/" className="text-sky-700 underline">お掃除機能付きエアコンにクリーニングは必要か</Link>でご説明しています。三菱電機の霧ヶ峰の一部シリーズは、前面パネルやフラップを外してお手入れできる構造です（<Link href="/guide/kirigamine-removable-body/" className="text-sky-700 underline">霧ヶ峰の「はずせるボディ」</Link>）。
            </p>
          </section>

          <section id="fee" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">お掃除機能の有無によるクリーニング料金の差（壁掛け1台・税込）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className={th}>依頼先</th>
                    <th className={th}>お掃除機能なし</th>
                    <th className={th}>お掃除機能付き</th>
                    <th className={th}>差額</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.name}>
                      <td className={`${td} font-semibold`}>{f.name}</td>
                      <td className={td}>{f.no}</td>
                      <td className={td}>{f.yes}</td>
                      <td className={td}>{f.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式ページ（{UPDATED}確認）。差額は当サイトの計算。キャンペーン価格は含みません。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              料金だけでなく作業時間も異なります。ダスキンは作業時間の目安を、お掃除機能なし1〜1.5時間、付き1.5〜3時間としています。
              申し込みの際は、リモコンや本体で確認した結果と品番を伝えると確実です。料金の詳細は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>に、見積もりの確認事項は<Link href="/guide/cleaning-estimate/" className="text-sky-700 underline">エアコンクリーニングの見積もりで確認すること</Link>に掲載しています。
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
              <li>パナソニック「エアコンクリーニング」（お掃除機能ありエアコンの見分け方）https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>三菱電機「霧ヶ峰 エアコンクリーニング」（お掃除機能なしとお掃除機能ありの見分け方）https://kuratoku.lcx.mitsubishielectric.co.jp/house-cleaning/lp/kirigamine/</li>
              <li>日立「よくあるご質問」（自動フィルター掃除運転の確認方法）https://kadenfan.hitachi.co.jp/support/ra/q_a/post-68.html</li>
              <li>日立「ルームエアコン 機能比較」https://www.kadenova.global/ja-jp/hitachi/ra/fulllineup/comparison.html</li>
              <li>ダイキン工業「ルームエアコン 機能比較」https://www.ac.daikin.co.jp/roomaircon/feature</li>
              <li>パナソニック「エアコン 商品一覧」https://panasonic.jp/aircon/products.html</li>
              <li>三菱電機「霧ヶ峰 清潔機能」https://www.mitsubishielectric.co.jp/home/kirigamine/function/cleanliness/</li>
              <li>東芝ライフスタイル「エアコン ラインアップ」https://www.toshiba-lifestyle.com/jp/air_conditioners/lineup/</li>
              <li>シャープ「エアコン」https://jp.sharp/aircon/</li>
              <li>富士通ゼネラル「ルームエアコン」https://www.generalww.com/jp/products/aircon/</li>
              <li>コロナ「ルームエアコン」https://www.corona.co.jp/aircon/aircon/</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>CaSy「エアコンクリーニング」https://casy.co.jp/service/housecleaning/air-conditioner</li>
              <li>パルシステム「エアコンクリーニング」https://www.pal-system.co.jp/house-and-life/aircon-cleaning/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/auto-clean-function/", label: "お掃除機能付きエアコンにクリーニングは必要か" },
                { href: "/guide/internal-clean/", label: "内部クリーン機能の効果と使い方" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/disassembly-cleaning/", label: "エアコンの分解クリーニング" },
                { href: "/guide/casy-cleaning/", label: "CaSy（カジー）のエアコンクリーニング料金" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度" },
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
