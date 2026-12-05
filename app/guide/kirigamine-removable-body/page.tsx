import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "霧ヶ峰の「はずせるボディ」とは｜外せる部品・搭載シリーズ・自分で掃除できる範囲を三菱電機の公式資料で確認【2026年12月確認】",
  description:
    "三菱電機 霧ヶ峰の「はずせるボディ」で外せる部品、搭載シリーズ、取扱説明書が示す自分でお手入れできる範囲と洗い方の注意、内部洗浄を業者に頼む場合の三菱電機の料金を公式資料で確認して整理しました。",
  alternates: { canonical: "/guide/kirigamine-removable-body/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "はずせるボディとは何ですか？",
    a: "三菱電機のルームエアコン「霧ヶ峰」の機能で、前面パネルやフラップを取り外してお手入れできる構造です。公式ページでは、左右風向フラップを開閉でき通風路の中まで手が届くので、ファンのお掃除もかんたんと説明されています（FZ・FDシリーズを除く）。",
  },
  {
    q: "どのシリーズに搭載されていますか？",
    a: "三菱電機の清潔機能のページ（2027年度モデル）では、搭載機種としてFZ・ZW・X・C・U・T・FD・ZD・CDの各シリーズが挙げられています。FZ・FDシリーズで外せるのは前面パネルと後フラップです（2026年12月5日確認）。",
  },
  {
    q: "はずせるボディなら、業者のクリーニングは不要ですか？",
    a: "取扱説明書では、室内機内部の洗浄は「お買上げの販売店」または「三菱電機修理窓口」に相談するよう案内されています。三菱電機のFAQも、エアコンの内部洗浄は自身で実施せず、高い専門知識を有する業者に依頼するよう案内しています。外して掃除できるのは、取扱説明書に載っている部品の範囲です。",
  },
  {
    q: "外した部品は水洗いできますか？",
    a: "部品によって異なります。取扱説明書（MSZ-ZWほか）では、清潔Vフィルターは台所用中性洗剤を溶かしたぬるま湯で洗えますが50℃以上のお湯は不可、上下風向フラップは水洗いやつけ置き洗いをしないよう記載されています。乾燥は風通しのよい日陰で行い、直射日光・ストーブ・ドライヤーは使わないよう案内されています。",
  },
];

const parts = [
  { part: "前面パネル", note: "取扱説明書の「取外し可能な部品」に記載" },
  { part: "ダストボックス", note: "フィルターおそうじメカのホコリをためる部品" },
  { part: "フィルターカセット", note: "外してエアフィルターをお手入れできる" },
  { part: "清潔Vフィルター", note: "お手入れの目安は年1回。50℃以上のお湯・ブラシ・たわしは不可" },
  { part: "帯電ミクロフィルター", note: "別売部品" },
  { part: "上下風向フラップ", note: "水洗い・つけ置き洗いは不可" },
  { part: "左右風向フラップ", note: "開閉して通風路の中まで手が届く（取扱説明書に外し方の記載あり）" },
];

const series = [
  { s: "FZ", body: "前面パネル・後フラップ", mecha: "あり", hx: "—" },
  { s: "FD", body: "前面パネル・後フラップ", mecha: "あり", hx: "—" },
  { s: "ZW", body: "前面パネル・フラップ", mecha: "あり", hx: "記載あり" },
  { s: "ZD", body: "前面パネル・フラップ", mecha: "あり", hx: "記載あり" },
  { s: "X", body: "前面パネル・フラップ", mecha: "あり", hx: "記載あり" },
  { s: "CD", body: "前面パネル・フラップ", mecha: "あり", hx: "記載あり" },
  { s: "C", body: "前面パネル・フラップ", mecha: "あり", hx: "—" },
  { s: "U", body: "前面パネル・フラップ", mecha: "—", hx: "—" },
  { s: "T（2027年春頃発売予定）", body: "前面パネル・フラップ", mecha: "—", hx: "—" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function KirigamineRemovableBodyPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/kirigamine-removable-body/" },
          { name: "霧ヶ峰の「はずせるボディ」", href: "/guide/kirigamine-removable-body/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">メーカー別ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            霧ヶ峰の「はずせるボディ」とは
            <br className="hidden md:block" />
            外せる部品・搭載シリーズ・自分で掃除できる範囲
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            「はずせるボディ」は、三菱電機のルームエアコン霧ヶ峰の機能で、<strong className="font-semibold text-slate-900">前面パネルやフラップを取り外してお手入れできる構造</strong>です。ただし、取扱説明書は室内機内部の洗浄を販売店や三菱電機修理窓口に相談するよう案内しており、外して掃除できる部品には範囲があります。
            当サイトでは{UPDATED}に三菱電機の製品ページ・取扱説明書・FAQを確認し、外せる部品、搭載シリーズ、部品ごとの洗い方の注意、業者に頼む場合の料金を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>前面パネル・フラップ・フィルターカセットを外してお手入れできる</li>
              <li>搭載はFZ・ZW・X・C・U・T・FD・ZD・CDシリーズ（FZ・FDは前面パネル・後フラップ）</li>
              <li>ZW・X・ZD・CDなどは熱交換器までお掃除できると案内</li>
              <li>室内機内部の洗浄は販売店・三菱電機修理窓口に相談（取扱説明書）</li>
              <li>三菱電機のエアコンクリーニングは壁掛け お掃除機能なし14,850円・あり24,200円（基本料金込み）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="parts" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">外せる部品（取扱説明書の記載）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[480px]">
                <thead>
                  <tr>
                    <th className={th}>部品</th>
                    <th className={th}>補足</th>
                  </tr>
                </thead>
                <tbody>
                  {parts.map((p) => (
                    <tr key={p.part}>
                      <td className={`${td} font-semibold`}>{p.part}</td>
                      <td className={td}>{p.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：三菱電機 ルームエアコン取扱説明書（MSZ-ZW・ZXV・EMほか、JG79D437H）「取外し可能な部品」ほか（{UPDATED}確認）。機種により外せる部品は異なります。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              送風ファンとドレンパンは、取扱説明書の「取外し可能な部品」には含まれていません。奥にあるファンの汚れは柔らかい布で表面を水拭きし、ファンに強い力を掛けないよう（割れるおそれがある）案内されています。熱交換器は掃除機のブラシでほこりを吸い取り、消臭剤・抗菌剤などの液体を吹きつけないよう記載されています。
            </p>
          </section>

          <section id="series" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">搭載シリーズ（2027年度モデル）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className={th}>シリーズ</th>
                    <th className={th}>外せる外観パーツ</th>
                    <th className={th}>はずせるフィルターおそうじメカ</th>
                    <th className={th}>熱交換器までのお掃除</th>
                  </tr>
                </thead>
                <tbody>
                  {series.map((s) => (
                    <tr key={s.s}>
                      <td className={`${td} font-semibold`}>{s.s}</td>
                      <td className={td}>{s.body}</td>
                      <td className={td}>{s.mecha}</td>
                      <td className={td}>{s.hx}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：三菱電機「霧ヶ峰 清潔機能」（2027年度モデル）・各シリーズの製品ページ（{UPDATED}確認）。「熱交換器までのお掃除」は公式ページの「ZW・X・R・ZD・CDシリーズは熱交換器までお掃除できます」の記載によります。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              公式ページでは、ZW・X・R・ZD・CDシリーズは熱交換器までお掃除できると説明されています。Rシリーズは2027年度の搭載機種一覧には含まれておらず、2026年度モデルの製品ページに、フラップを開いて奥までお掃除でき、おそうじメカも取り外せるとの記載があります。
              当サイトで確認できたはずせるボディの最も古い記載は、2015年8月20日の三菱電機ニュースリリース（2016年度 霧ヶ峰 Zシリーズ）です。同リリースに「初搭載」との記載はないため、搭載の開始時期は特定していません。
            </p>
          </section>

          <section id="howto" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">外した部品の洗い方の注意</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>洗い方</strong>：台所用中性洗剤を使用量の目安まで溶かしたぬるま湯で洗う</li>
              <li><strong>乾かし方</strong>：風通しのよい日陰でよく乾かす。直射日光・ストーブ・ドライヤーで乾燥させない</li>
              <li><strong>清潔Vフィルター</strong>：50℃以上のお湯で洗わない。ブラシやたわしでこすらない</li>
              <li><strong>上下風向フラップ</strong>：水洗い・つけ置き洗いをしない</li>
              <li><strong>高所での作業</strong>：公式ページは、お手入れで高所に上がる場合は安全に十分注意するよう案内</li>
            </ul>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：三菱電機 ルームエアコン取扱説明書（JG79D437H）p.46〜47、「霧ヶ峰 清潔機能」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              三菱電機のFAQは、お客様独自での分解はしないよう案内し、市販の洗浄スプレーについても使用を控えるよう回答しています。洗浄スプレーの危険性は<Link href="/guide/fire-risk/" className="text-sky-700 underline">エアコンの発火の危険</Link>で、自分でできる掃除の範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコンを自分で掃除する方法</Link>でご説明しています。
            </p>
          </section>

          <section id="pro" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">内部洗浄を業者に頼む場合：三菱電機のエアコンクリーニング料金</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機の住まいのサービス（くらトク）では、三菱電機公式の研修を受けたスタッフがエアコンクリーニングを行っています。一部機種を除き国内全メーカーが対象で、提供エリアは限られます。壁掛け1台の料金（税込）は次のとおりです。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>お掃除機能なし：作業料金11,550円（基本料金3,300円を含め14,850円）</li>
              <li>お掃除機能あり：作業料金20,900円（基本料金3,300円を含め24,200円）</li>
              <li>室外機（単体注文不可）：6,380円</li>
              <li>基本料金3,300円は1回の注文につき固定</li>
            </ul>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：三菱電機 くらトク「エアコンクリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              はずせるフィルターおそうじメカ搭載機種はお掃除機能ありの料金になります。見分け方は<Link href="/guide/auto-clean-identify/" className="text-sky-700 underline">お掃除機能付きエアコンの見分け方</Link>で、ほかの事業者の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>でご確認いただけます。三菱電機のエラー表示については<Link href="/guide/error-code-mitsubishi/" className="text-sky-700 underline">三菱電機のエラーコード</Link>をご覧ください。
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
              <li>三菱電機「霧ヶ峰 清潔機能（はずせるボディ）」https://www.mitsubishielectric.co.jp/home/kirigamine/function/cleanliness_27/</li>
              <li>三菱電機「霧ヶ峰 ZWシリーズ（2027年度）」https://www.mitsubishielectric.co.jp/home/kirigamine/product/2027_zw/index.html</li>
              <li>三菱電機 ルームエアコン取扱説明書 JG79D437H https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IB/jg79d437h.pdf</li>
              <li>三菱電機 よくあるご質問 3761（分解について）https://faq01.mitsubishielectric.co.jp/faq/show/3761</li>
              <li>三菱電機 よくあるご質問 712（内部洗浄について）https://faq01.mitsubishielectric.co.jp/faq/show/712</li>
              <li>三菱電機 よくあるご質問 2655（洗浄スプレーについて）https://faq01.mitsubishielectric.co.jp/faq/show/2655</li>
              <li>三菱電機 くらトク「エアコンクリーニング」https://kuratoku.lcx.mitsubishielectric.co.jp/house-cleaning/menu/airconditioner/</li>
              <li>三菱電機 ニュースリリース（2015年8月20日・2016年度 霧ヶ峰 Zシリーズ）http://www.mitsubishielectric.co.jp/news/2015/pdf/0820.pdf（現在は公開終了。Internet Archive の保存版で確認）</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/auto-clean-identify/", label: "お掃除機能付きエアコンの見分け方" },
                { href: "/guide/auto-clean-function/", label: "お掃除機能付きエアコンにクリーニングは必要か" },
                { href: "/guide/diy-cleaning/", label: "エアコンを自分で掃除する方法" },
                { href: "/guide/error-code-mitsubishi/", label: "三菱電機のエラーコード" },
                { href: "/guide/mold-prevention/", label: "エアコンのカビ予防" },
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
