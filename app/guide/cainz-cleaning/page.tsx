import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "カインズのエアコンクリーニング料金｜壁掛け10,800円・お掃除機能付き17,800円と台数別料金・申し込みの流れを公式で確認【2026年12月確認】",
  description:
    "カインズ（カインズ・リフォーム くらしサポート）のエアコンクリーニングについて、壁掛け一般10,800円・お掃除機能付き17,800円・サイドファン付き24,800円（税込）の台数別料金、作業時間、再作業の保証、申し込みの流れを公式ページで確認しました。",
  alternates: { canonical: "/guide/cainz-cleaning/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "カインズのエアコンクリーニングはいくらですか？",
    a: "カインズ・リフォームの公式ページ（税込・2026年12月4日確認）では、壁掛け一般が1台10,800円、お掃除機能付きが1台17,800円、サイドファン付きが1台24,800円です。台数が増えるほど1台あたりが安くなる台数別の料金が設定されており、壁掛け一般は5台で39,800円です。",
  },
  {
    q: "どこで申し込めますか？",
    a: "カインズ・リフォームのお問い合わせフォーム、店舗への来店、フリーダイヤル（0120-88-5279・9:00〜18:00・日曜定休）で受け付けています。公式ページでは全国114の店舗でサービスを展開しているとしています（2026年12月4日確認）。",
  },
  {
    q: "作業時間はどのくらいですか？",
    a: "作業内容は分解・高圧洗浄・部品洗浄・組立で、作業時間の目安は1台あたり1.0〜1.5時間です（2026年12月4日確認）。",
  },
  {
    q: "仕上がりに不満がある場合はどうなりますか？",
    a: "公式ページでは「仕上がりに納得がいかない場合、作業後3日以内は無料で再作業に伺います」としています（2026年12月4日確認）。作業中の破損などの補償については、公式ページに記載が見当たらなかったため、契約前に確認してください。",
  },
  {
    q: "室外機のクリーニングも頼めますか？",
    a: "オプションとして室外機クリーニングがあります。ただし「室外機は床に設置しているタイプのみ作業可能」とされており、天吊りや壁面設置の室外機は対象外です（2026年12月4日確認）。",
  },
];

const prices = [
  { type: "壁掛け一般", p1: "10,800円", p2: "18,800円", p3: "25,800円", p4: "32,800円", p5: "39,800円" },
  { type: "お掃除機能付き", p1: "17,800円", p2: "31,800円", p3: "46,800円", p4: "60,800円", p5: "74,800円" },
  { type: "サイドファン付き", p1: "24,800円", p2: "44,800円", p3: "64,800円", p4: "―", p5: "―" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function CainzCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/cainz-cleaning/" },
          { name: "カインズのエアコンクリーニング料金", href: "/guide/cainz-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            カインズのエアコンクリーニング料金
            <br className="hidden md:block" />
            台数別の料金と申し込みの流れ
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            カインズのエアコンクリーニングは、カインズ・リフォームの「くらしサポート」で受け付けています。料金は<strong className="font-semibold text-slate-900">壁掛け一般1台10,800円、お掃除機能付き1台17,800円（税込）</strong>で、台数が多いほど1台あたりが安くなります。
            当サイトでは{UPDATED}に、カインズ・リフォームの公式ページを確認し、料金・作業内容・保証・申し込みの流れを整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>1台：壁掛け一般10,800円・お掃除機能付き17,800円・サイドファン付き24,800円</li>
              <li>台数別料金：壁掛け一般は2台18,800円（1台あたり9,400円）〜5台39,800円（同7,960円）</li>
              <li>作業は分解・高圧洗浄・部品洗浄・組立で1台1.0〜1.5時間。作業後3日以内は無料で再作業</li>
              <li>申し込みはフォーム・店舗・フリーダイヤル。見積もり後に契約し、内金の入金後に手配</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="prices" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">台数別の料金</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className={th}>タイプ（税込）</th>
                    <th className={th}>1台</th>
                    <th className={th}>2台</th>
                    <th className={th}>3台</th>
                    <th className={th}>4台</th>
                    <th className={th}>5台</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.type}>
                      <td className={`${td} font-semibold`}>{p.type}</td>
                      <td className={td}>{p.p1}</td>
                      <td className={td}>{p.p2}</td>
                      <td className={td}>{p.p3}</td>
                      <td className={td}>{p.p4}</td>
                      <td className={td}>{p.p5}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：カインズ・リフォーム「エアコンクリーニング」（{UPDATED}確認）。公式ページの注記：価格はすべて税込、工事内容によっては価格が異なる場合や実施できないことがある</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              公式ページの料金表には、防カビ抗菌コート付きの料金として、壁掛け一般1台12,800円、お掃除機能付き1台19,800円・2台32,800円が表示されています。オプションの金額は申し込み前の簡易見積もりで確認してください。
              メーカーのパナソニックが行うクリーニング（通常分解コース・お掃除機能なし17,600円）と比べると、壁掛け一般は6,800円安い設定です（当サイトで1台の料金どうしを比較）。
              ほかの業者の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>と<Link href="/guide/panasonic-cleaning/" className="text-sky-700 underline">パナソニックのエアコンクリーニング料金</Link>に掲載しています。
            </p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込みの流れと注意点</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-1">
              <li>問い合わせ・相談：お問い合わせフォーム・店舗への来店・フリーダイヤル（0120-88-5279・9:00〜18:00・日曜定休）</li>
              <li>打ち合わせ</li>
              <li>見積もり・プランの案内（見積もりの案内までは無料）</li>
              <li>契約・支払い：店舗受付は店頭、WEB受付はメールで手続き。内金の入金後に工事の手配を開始</li>
              <li>作業・引き渡し</li>
            </ol>
            <ul className="mt-4 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>室外機クリーニングは、床に設置しているタイプのみ作業可能</li>
              <li>作業後3日以内は、仕上がりに納得がいかない場合に無料で再作業</li>
              <li>作業中の破損時の補償は公式ページに記載が見当たらないため、契約前に確認する</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              ホームセンター・家電量販店など、店舗で申し込めるクリーニングの比較は<Link href="/guide/cheap-cleaning/" className="text-sky-700 underline">エアコンクリーニングを安く頼む方法</Link>に、補償の確認点は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐには</Link>に掲載しています。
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
              <li>カインズ・リフォーム「エアコンクリーニング」https://reform.cainz.com/support/4</li>
              <li>カインズ・リフォーム「くらしサポート」https://reform.cainz.com/support</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/panasonic-cleaning/", label: "パナソニックのエアコンクリーニング料金" },
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/guide/kurashi-market-cleaning/", label: "くらしのマーケットのエアコンクリーニング料金" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐには" },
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
