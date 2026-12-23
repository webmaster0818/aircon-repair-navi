import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "くらしのマーケットのエアコンクリーニング料金｜相場表示と掲載50件の価格分布・キャンセル料・補償を公式で確認【2026年12月確認】",
  description:
    "くらしのマーケットのエアコンクリーニングについて、公式ページの相場表示（壁掛け1台8,000円〜10,000円）と、当サイトが一覧の1ページ目50件の価格を集計した結果（壁掛け42件の中央値8,800円）を掲載しています。お掃除機能付きの追加料金、キャンセル料、12月31日で終了する損害賠償補償制度もご説明します。",
  alternates: { canonical: "/guide/kurashi-market-cleaning/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "くらしのマーケットのエアコンクリーニングはいくらですか？",
    a: "くらしのマーケットのエアコンクリーニングのページでは、相場として壁掛けタイプ1台8,000円〜10,000円、2台14,000円〜20,000円、3台21,000円〜29,000円が表示されています（2026年12月3日確認）。料金は出店している店舗ごとに異なります。当サイトが一覧の1ページ目に表示された50件を集計したところ、壁掛けタイプ42件の価格は7,000円〜10,000円で、中央値は8,800円でした。",
  },
  {
    q: "お掃除機能付きエアコンは追加料金がかかりますか？",
    a: "相場表示では、壁掛けタイプのお掃除機能付きは5,000円〜9,000円の追加とされています（2026年12月3日確認）。一覧に表示される価格は基本料金のため、お掃除機能付きの場合は合計額を予約前にご確認ください。",
  },
  {
    q: "予約をキャンセルするとキャンセル料はかかりますか？",
    a: "くらしのマーケットのキャンセルポリシーでは、役務提供日の5日前までは無料、4日前〜2日前は予約金額の25%、前日までは50%、当日は100%です。役務提供日の確定前と確定から48時間以内のキャンセルは無料ですが、会員登録時から起算して年3回までとされています（2026年12月3日確認）。",
  },
  {
    q: "クリーニング中に壊された場合の補償はありますか？",
    a: "くらしのマーケットの損害賠償補償制度は、2026年12月31日午後4時で終了すると告知されています（2026年12月23日確認）。対象になり得るのは、終了時刻までに起き、同じ時刻までに店舗から運営会社へ届出があった事故だけです。12月に予約した場合でも、1月以降に受ける作業は対象外です。店舗が独自に保険へ加入している場合もあるため、予約前にメッセージで加入の有無と補償の内容をご確認ください。",
  },
  {
    q: "大手のクリーニング業者と比べて安いですか？",
    a: "表示価格で比べると安い傾向です。当サイトの料金ガイドで確認した大手2社の公式掲載価格（2026年10月25日確認）は、壁掛け・お掃除機能なしで14,300円〜15,400円でした。くらしのマーケットの相場表示（8,000円〜10,000円）とは条件（税込・税抜の表記、作業範囲、出張費）が同一とは限らないため、店舗ページで作業内容と合計額を確認してから比較することをおすすめします。",
  },
];

const marketRates = [
  { item: "壁掛けタイプ 1台", price: "8,000円〜10,000円" },
  { item: "壁掛けタイプ 2台", price: "14,000円〜20,000円" },
  { item: "壁掛けタイプ 3台", price: "21,000円〜29,000円" },
  { item: "壁掛け お掃除機能付き（追加）", price: "5,000円〜9,000円" },
  { item: "壁掛け 室外機洗浄（追加）", price: "2,500円〜4,000円" },
  { item: "壁掛け 消臭抗菌コート（追加）", price: "1,000円〜2,000円" },
  { item: "天井埋込タイプ 1台", price: "18,000円〜26,000円" },
  { item: "天井埋込 室外機洗浄（追加）", price: "3,000円〜5,500円" },
];

const sample = [
  { type: "壁掛けタイプ", count: "42件", range: "7,000円〜10,000円", median: "8,800円" },
  { type: "天井埋込タイプ", count: "8件", range: "14,000円〜22,000円", median: "17,850円" },
];

const cancel = [
  { when: "役務提供日の確定前", fee: "無料（年3回まで）" },
  { when: "役務提供日の確定から48時間以内", fee: "無料（年3回まで）" },
  { when: "役務提供日の5日前まで", fee: "無料" },
  { when: "4日前〜2日前", fee: "予約金額の25%" },
  { when: "前日まで", fee: "予約金額の50%" },
  { when: "当日", fee: "予約金額の100%" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function KurashiMarketCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/kurashi-market-cleaning/" },
          { name: "くらしのマーケットのエアコンクリーニング料金", href: "/guide/kurashi-market-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            くらしのマーケットのエアコンクリーニング料金
            <br className="hidden md:block" />
            相場表示と掲載価格の分布
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            くらしのマーケットでは、<strong className="font-semibold text-slate-900">壁掛けタイプのエアコンクリーニングの相場が1台8,000円〜10,000円</strong>と表示されています。
            当サイトでは{UPDATED}に、くらしのマーケットの公式ページで相場表示・キャンセルポリシー・損害賠償補償制度を確認し、あわせて一覧の1ページ目に表示された50件の価格を集計しました。
            本記事では、予約前に確認しておきたい料金と条件をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>相場表示：<strong>壁掛け1台8,000円〜10,000円</strong>、お掃除機能付きは<strong>5,000円〜9,000円の追加</strong></li>
              <li>当サイト集計：一覧1ページ目の壁掛け42件は<strong>7,000円〜10,000円・中央値8,800円</strong></li>
              <li>キャンセル料：<strong>5日前まで無料、4日前〜2日前25%、前日まで50%、当日100%</strong></li>
              <li>補償：<strong>損害賠償補償制度あり</strong>（作業を加えた物そのものの作業後の損壊は対象外）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="market-rate" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">公式ページに表示されている相場</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              くらしのマーケットのエアコンクリーニングのページには、次の相場が表示されています。税込・税抜の表記はありません。実際の料金は店舗ごとに異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[480px]">
                <thead>
                  <tr>
                    <th className={th}>項目</th>
                    <th className={th}>相場表示</th>
                  </tr>
                </thead>
                <tbody>
                  {marketRates.map((r) => (
                    <tr key={r.item}>
                      <td className={`${td} font-semibold`}>{r.item}</td>
                      <td className={td}>{r.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：くらしのマーケット「エアコンクリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              同じページには、2台以上の予約で最大30%安くなる店舗があること（割引率は店舗により異なる）、利用者の約2人に1人が一度に2台以上を予約していること（くらしのマーケット調べ・2026年データ）も掲載されています。
              エアコンクリーニングの口コミの平均点は4.88、累計口コミ数は820,258件（2026年12月時点）と表示されていました。
            </p>
          </section>

          <section id="sample" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">一覧に表示された50件の価格（当サイト集計）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              {UPDATED}に、エリア・タイプを指定せずにエアコンクリーニングの一覧を開き、1ページ目に表示された50件（全5,554件中）の基本料金を当サイトで集計しました。
              表示順はくらしのマーケットの並び順であり、全店舗の平均を示すものではありません。目安としてご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[520px]">
                <thead>
                  <tr>
                    <th className={th}>タイプ</th>
                    <th className={th}>件数</th>
                    <th className={th}>価格の範囲</th>
                    <th className={th}>中央値</th>
                  </tr>
                </thead>
                <tbody>
                  {sample.map((r) => (
                    <tr key={r.type}>
                      <td className={`${td} font-semibold`}>{r.type}</td>
                      <td className={td}>{r.count}</td>
                      <td className={td}>{r.range}</td>
                      <td className={td}>{r.median}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              壁掛けタイプの基本料金は、相場表示（8,000円〜10,000円）とおおむね同じ範囲でした。50件の所在地は21都道府県に分かれていました。
              一覧の価格はお掃除機能付きの追加料金や室外機洗浄を含まない基本料金のため、予約の前に店舗ページで合計額をご確認ください。
            </p>
          </section>

          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">大手のクリーニング業者との違い</h2>
            <p className="text-sm leading-7 text-slate-700">
              当サイトの<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>で確認した大手2社の公式掲載価格（2026年10月25日確認）は、壁掛け・お掃除機能なしで14,300円〜15,400円でした。
              くらしのマーケットは個人や中小の店舗が出店するマーケットプレイスであり、相場表示はこれより低い水準です。
              一方で、作業範囲（室外機・防カビコートを含むか）、出張費、税込・税抜の表記は店舗ごとに異なります。
              安さだけで選ばず、作業内容・口コミ・補償の説明を店舗ページで確認してから予約することをおすすめします。
              くらしのマーケットの仕組みと修理の依頼については<Link href="/company/kurashi-market/" className="text-sky-700 underline">くらしのマーケットのエアコン修理の評判</Link>でご説明しています。
            </p>
          </section>

          <section id="cancel" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">キャンセル料の規定</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              くらしのマーケットのキャンセルポリシーでは、キャンセル料は次のとおりです。予約金額は、申込時にシステム上で表示される予約リクエスト時の金額とされています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[420px]">
                <thead>
                  <tr>
                    <th className={th}>キャンセルの時期</th>
                    <th className={th}>キャンセル料</th>
                  </tr>
                </thead>
                <tbody>
                  {cancel.map((r) => (
                    <tr key={r.when}>
                      <td className={`${td} font-semibold`}>{r.when}</td>
                      <td className={td}>{r.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：くらしのマーケット キャンセルポリシー（{UPDATED}確認）。無料の2項目は会員登録時から起算して年3回までで、4回目以降はキャンセル料がかかる場合があります。</p>
          </section>

          <section id="guarantee" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">損害賠償補償制度の終了と条件</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>この制度は2026年12月31日午後4時で終了します</strong>（2026年12月17日付の公式のお知らせ・12月23日確認）。終了時刻までに起き、同じ時刻までに店舗から届出があった事故だけが対象になり得ます</li>
              <li><strong>12月に予約しても、1月以降に受ける作業は対象外です</strong>。店舗が独自に加入している保険の有無を、予約前にメッセージでご確認ください</li>
              <li>くらしのマーケット経由で予約した作業で問題が発生した場合、修理費用などを<strong>店舗に対して最高1億円</strong>まで補償する制度です。年間の補償限度額であり、必ず1億円が補償されるものではないと記載されています</li>
              <li>補償の対象は作業中の事故・作業後の事故・預け物の保管中の事故で、<strong>2025年1月1日以降に発生した事故</strong>に限られます</li>
              <li>補償の可否は、引受保険会社（三井住友海上火災保険株式会社）の審査で決まります</li>
              <li>作業後に「店舗が作業を加えた物そのもの」が損壊した場合は対象外です</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              公式ページには、適用されるケースの例として「エアコンクリーニング作業中に、店舗の不注意により、お客様の自宅の内装や家具」を損傷した場合が挙げられています。
              クリーニングが原因の故障への各社の対応は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングで壊れた場合の補償</Link>もご覧ください。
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
              <li>くらしのマーケット エアコンクリーニング https://curama.jp/aircon/</li>
              <li>くらしのマーケット キャンセルポリシー https://curama.jp/cancel-policy/announce/</li>
              <li>くらしのマーケット 損害賠償補償制度 https://curama.jp/guarantee/</li>
              <li>くらしのマーケット「損害賠償補償制度」終了のお知らせ（2026年12月17日付・2026年12月23日確認）https://faq.curama.jp/docs/user/trouble-and-compensation/compensation-policy-end</li>
              <li>大手2社の料金：当サイト「エアコンクリーニングの料金」（2026年10月25日確認）</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/guide/kurashi-market-installation/", label: "くらしのマーケットでエアコン取り付け" },
                { href: "/company/kurashi-market/", label: "くらしのマーケットのエアコン修理の評判" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングで壊れた場合" },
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
