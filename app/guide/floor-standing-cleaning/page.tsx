import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "床置きエアコンのクリーニング料金｜対応する業者・対応しない大手の公式記載と壁掛けとの価格差【2026年12月確認】",
  description:
    "床置きエアコンのクリーニングについて、各社の公式記載を確認しました。料金を掲載しているのはおそうじ革命14,300円・アースクリーン22,000円（税込）で、おそうじ本舗・カジタクは対象外です。壁掛けとの価格差も掲載しています。",
  alternates: { canonical: "/guide/floor-standing-cleaning/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "床置きエアコンのクリーニングはいくらですか？",
    a: "公式サイトに料金を掲載している業者では、おそうじ革命が家庭用床置き型1台14,300円（2台目以降12,300円〜）、アースクリーンが1台22,000円です（いずれも税込・2026年12月4日確認）。おそうじ革命は出張費・駐車場代・諸経費込みと記載しています。",
  },
  {
    q: "おそうじ本舗やカジタクに床置きエアコンのクリーニングを頼めますか？",
    a: "おそうじ本舗は注文時の注意事項で「床置きタイプ、ウィンドウタイプは対応できません」、カジタクは対象外として「床置きタイプ」を明記しています（2026年12月4日確認）。パナソニックのエアコンクリーニングも「家庭用エアコン壁掛けタイプのみ対応」です。",
  },
  {
    q: "壁掛けエアコンと比べてどのくらい高いですか？",
    a: "同じ業者の公式料金で比べると、おそうじ革命は壁掛け（お掃除機能なし）9,980円に対し床置き14,300円で4,320円高く、アースクリーンは壁掛け（ノーマル）11,000円に対し床置き22,000円で2倍です（税込・2026年12月4日確認）。",
  },
  {
    q: "作業時間はどのくらいかかりますか？",
    a: "アースクリーンは床置きエアコンの作業時間を約3時間としています（2026年12月4日確認）。設置状況や汚れ具合で変わるため、予約時に確認してください。",
  },
  {
    q: "依頼する前に何を確認すればよいですか？",
    a: "メーカー・型番と、本体の前に作業スペースがあるかを確認してください。おそうじ革命は「一定の作業スペースがあれば対応可能」とし、事前に設置状況を確認するとしています。アースクリーンは駐車スペースがない場合、有料パーキングの実費がかかると記載しています。",
  },
];

const prices = [
  {
    shop: "おそうじ革命",
    floor: "14,300円（2台目以降 12,300円〜）",
    wall: "9,980円（お掃除機能なし）／18,700円（お掃除機能付き）",
    note: "全国一律価格と記載。出張費・駐車場代・諸経費込み。一定の作業スペースが必要。業務用床置きは26,400円",
  },
  {
    shop: "アースクリーン（埼玉県草加市）",
    floor: "22,000円",
    wall: "11,000円（ノーマル）／19,800円（お掃除機能付き）",
    note: "東京23区中心に埼玉・千葉の一部。作業時間約3時間。全メーカー対応。駐車場がない場合はパーキング実費",
  },
];

const notSupported = [
  { shop: "おそうじ本舗", text: "「床置きタイプ、ウィンドウタイプは対応できません。」（壁掛けページの注文時の注意事項）" },
  { shop: "カジタク", text: "「【対象外】天井埋め込みタイプ・業務用エアコン・床置きタイプ・コーナーエアコン・ウィンドウエアコン…」" },
  { shop: "パナソニック（会員向けエアコンクリーニング）", text: "「家庭用エアコン壁掛けタイプのみ対応」" },
  { shop: "ダスキン", text: "エアコンクリーニングの商品は壁掛け・天井埋込のみで、床置きの記載はありません" },
  { shop: "くらしのマーケット", text: "エアコンクリーニングのカテゴリは壁掛けと天井埋込のみで、床置きの相場表示はありません" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function FloorStandingCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/floor-standing-cleaning/" },
          { name: "床置きエアコンのクリーニング料金", href: "/guide/floor-standing-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            床置きエアコンのクリーニング料金
            <br className="hidden md:block" />
            対応する業者と壁掛けとの価格差
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            床置きエアコンのクリーニングは、公式サイトに料金を掲載している業者で<strong className="font-semibold text-slate-900">1台14,300円〜22,000円（税込）</strong>です。
            一方で、大手のハウスクリーニング会社やメーカーのサービスには床置きを対象外としているところが多く、依頼先は限られます。
            当サイトでは{UPDATED}に、クリーニング各社とメーカーの公式ページを確認し、対応の有無と料金を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>料金の掲載あり：おそうじ革命 14,300円（全国一律）、アースクリーン 22,000円（首都圏の一部）</li>
              <li>対象外と明記：おそうじ本舗・カジタク・パナソニックのエアコンクリーニング</li>
              <li>壁掛け（お掃除機能なし）より<strong>4,320円〜11,000円高い</strong>（同じ業者の料金で比較）</li>
              <li>依頼前に型番と本体前の作業スペースを確認する</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="prices" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">床置きの料金を掲載している業者</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[760px]">
                <thead>
                  <tr>
                    <th className={th}>業者</th>
                    <th className={th}>床置き（家庭用・税込）</th>
                    <th className={th}>同じ業者の壁掛け（税込）</th>
                    <th className={th}>条件</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.shop}>
                      <td className={`${td} font-semibold`}>{p.shop}</td>
                      <td className={td}>{p.floor}</td>
                      <td className={td}>{p.wall}</td>
                      <td className={td}>{p.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：おそうじ革命「家庭用床置き型エアコンクリーニング」「料金表」・アースクリーン「床置きエアコンクリーニングの完全分解洗浄とは」「料金表」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              壁掛け（お掃除機能なし）との差は、おそうじ革命で4,320円、アースクリーンで11,000円です（当サイトで同じ業者の1台目の料金どうしを比較）。
              アースクリーンは「種類の違うエアコンには、2台目の料金は適用されません」としており、壁掛けと床置きを同時に頼む場合は2台目割引の対象外になります。
              壁掛けエアコンのクリーニング料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>に掲載しています。
            </p>
          </section>

          <section id="not-supported" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">床置きを対象外としている主なサービス</h2>
            <ul className="space-y-3">
              {notSupported.map((n) => (
                <li key={n.shop} className="rounded-xl border border-slate-200 p-4 text-sm leading-7 text-slate-700">
                  <span className="font-bold text-slate-900">{n.shop}</span>：{n.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              大手のサービスは壁掛けを中心に料金を設定しているため、床置きは地域の専門業者を探すことになる場合が多いです。
              予約サイトで探す場合も床置きの区分がないことがあるため、店舗のプロフィールや問い合わせで床置きに対応しているかを確認してください。
              くらしのマーケットの料金の見方は<Link href="/guide/kurashi-market-cleaning/" className="text-sky-700 underline">くらしのマーケットのエアコンクリーニング料金</Link>でご説明しています。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼前に確認すること</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>メーカー・型番</strong>：家庭用か業務用かで料金が変わります（おそうじ革命は家庭用14,300円・業務用26,400円）</li>
              <li><strong>作業スペース</strong>：おそうじ革命は「一定の作業スペースがあれば対応可能」とし、事前に設置状況を確認するとしています</li>
              <li><strong>駐車場</strong>：アースクリーンは駐車スペースがない場合、有料パーキングの実費がかかります</li>
              <li><strong>作業時間</strong>：アースクリーンは約3時間としています</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              自分でできるお手入れの範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコン掃除を自分でできる範囲</Link>に、クリーニングの頻度の目安は<Link href="/guide/cleaning-frequency/" className="text-sky-700 underline">エアコンクリーニングの頻度</Link>に掲載しています。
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
              <li>おそうじ革命「家庭用床置き型エアコンクリーニング」https://www.osoujikakumei.jp/aircon-cleaning/floor-residential</li>
              <li>おそうじ革命「業務用床置き型エアコンクリーニング」https://www.osoujikakumei.jp/aircon-cleaning/floor-business</li>
              <li>おそうじ革命「料金表」https://www.osoujikakumei.jp/price/</li>
              <li>アースクリーン「床置きエアコンクリーニングの完全分解洗浄とは」https://housecleaning-earthclean.com/floor-standing-ac-cleaning/</li>
              <li>アースクリーン「料金表」https://housecleaning-earthclean.com/price/</li>
              <li>おそうじ本舗「エアコンクリーニング（壁掛け）」https://www.osoujihonpo.com/house-cleaning/aircon/wall/</li>
              <li>カジタク「エアコンクリーニング」https://www.kajitaku.com/house-cleaning/airconditioner/</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>ダスキン「エアコンクリーニング」https://www.duskin.jp/servicemaster/aircon/</li>
              <li>くらしのマーケット「エアコンクリーニング」https://curama.jp/aircon/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/window-aircon-cleaning/", label: "窓用エアコンのクリーニング料金" },
                { href: "/guide/kurashi-market-cleaning/", label: "くらしのマーケットのエアコンクリーニング料金" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度" },
                { href: "/guide/disassembly-cleaning/", label: "エアコンクリーニングの完全分解洗浄とは" },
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
