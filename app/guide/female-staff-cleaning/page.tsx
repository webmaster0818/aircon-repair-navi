import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンクリーニングで女性スタッフを希望する方法｜公式に対応を明記している事業者と申し込み時の確認点【2026年12月確認】",
  description:
    "エアコンクリーニングで女性スタッフを希望したい方向けに、主な事業者の公式ページで女性スタッフの対応の記載を確認して一覧にしました。希望の伝え方、条件、補償など立ち会い前に確認したい点もまとめています。",
  alternates: { canonical: "/guide/female-staff-cleaning/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "女性スタッフを指定できるエアコンクリーニング業者はありますか？",
    a: "2026年12月5日に当サイトが確認した範囲では、おそうじ革命（「女性スタッフ同行も対応可能です。事前にお申し出ください」）とベアーズ（「対応可能です。お申し込み時にご要望をお伝えください」）が公式のよくある質問で対応を明記していました。ダスキンは本部のエアコンクリーニングのページに記載はなく、加盟店ごとに対応を案内している例がありました。",
  },
  {
    q: "女性スタッフを希望すると追加料金はかかりますか？",
    a: "女性スタッフの対応を明記していた事業者の公式ページには、追加料金についての記載は見つかりませんでした。無料かどうかは公式には書かれていないため、申し込み時に料金が変わらないかを確認することをおすすめします。",
  },
  {
    q: "女性スタッフだけで来てもらえますか？",
    a: "公式の記載は「同行」（おそうじ革命）や「男性・女性両方でお伺いする場合もございます」（ダスキン京女）といった条件付きのものでした。女性スタッフだけでの訪問を希望する場合は、申し込みの段階で人数と構成を確認してください。",
  },
  {
    q: "CaSyやくらしのマーケットでは選べますか？",
    a: "CaSyのよくある質問では、ハウスクリーニング・整理収納について「キャストをお選び頂くことはできません」と回答しています。くらしのマーケットのエアコンクリーニングの一覧ページでは、女性スタッフでの絞り込みは確認できませんでした。出品店舗によっては、出品タイトルに女性スタッフの同行を記載している場合があります（店舗ごとの記載です）。",
  },
];

const companies = [
  { name: "おそうじ革命", status: "対応を明記", quote: "「女性スタッフ同行も対応可能です。事前にお申し出ください。」", note: "「同行」の表現。追加料金の記載なし" },
  { name: "ベアーズ", status: "対応を明記", quote: "「対応可能です。お申し込み時にご要望をお伝えください。」", note: "ハウスクリーニングのFAQ。追加料金の記載なし" },
  { name: "ダスキン（加盟店の例）", status: "加盟店ごとに案内", quote: "アオバヤ「女性スタッフをご希望の際は、お問い合わせ・お見積りの際にお知らせください。」／ダスキン京女「女性スタッフも在籍しています」", note: "本部のエアコンクリーニングのページには記載なし。京女は日時が限られる場合・男女両方で訪問する場合ありと記載" },
  { name: "CaSy（カジー）", status: "選べない", quote: "「《ハウスクリーニング･整理収納》 キャストをお選び頂くことはできません。」", note: "作業者の指名不可" },
  { name: "おそうじ本舗", status: "記載見つからず", quote: "—", note: "よくある質問・エアコンクリーニング・店舗のページを確認" },
  { name: "カジタク", status: "エアコンについて記載見つからず", quote: "—", note: "女性スタッフの記載は整理収納サービスについてのもの" },
  { name: "パナソニック", status: "記載見つからず", quote: "—", note: "サービス案内・利用規約を確認" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function FemaleStaffCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/female-staff-cleaning/" },
          { name: "エアコンクリーニングで女性スタッフを希望する方法", href: "/guide/female-staff-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニングで女性スタッフを希望する方法
            <br className="hidden md:block" />
            公式に対応を明記している事業者と確認点
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンクリーニングは作業に1〜3時間ほどかかり（ダスキンの目安）、在宅での立ち会いが必要なため、女性スタッフを希望する方もいらっしゃいます。<strong className="font-semibold text-slate-900">公式ページで女性スタッフの対応を明記している事業者は一部で、いずれも申し込み時に希望を伝える形</strong>です。
            当サイトでは{UPDATED}に主な事業者の公式ページを確認し、女性スタッフについての記載の有無と条件を一覧にしました。あわせて、申し込み時に確認しておきたい点をまとめています。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>おそうじ革命・ベアーズは公式FAQで女性スタッフの対応を明記（事前の申し出が必要）</li>
              <li>ダスキンは本部のページに記載なし。加盟店ごとに案内している例あり</li>
              <li>CaSyは作業者を選べないと明記</li>
              <li>追加料金の有無はどの事業者も公式に記載なし＝申し込み時に確認</li>
              <li>「同行」「男女両方で訪問」など条件付きの記載が多い＝人数・構成も確認</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="companies" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">主な事業者の女性スタッフについての公式の記載</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className={th}>事業者</th>
                    <th className={th}>記載の有無</th>
                    <th className={th}>公式の記載</th>
                    <th className={th}>補足</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map((c) => (
                    <tr key={c.name}>
                      <td className={`${td} font-semibold`}>{c.name}</td>
                      <td className={td}>{c.status}</td>
                      <td className={td}>{c.quote}</td>
                      <td className={td}>{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式サイトのよくある質問・サービスページ（{UPDATED}確認）。「記載見つからず」は当サイトが確認したページに記載がなかったという意味で、対応していないことを示すものではありません。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダスキンやおそうじ本舗のようなフランチャイズの事業者は、店舗ごとにスタッフの構成が異なります。ダスキンの加盟店の例として、アオバヤは問い合わせ・見積もりの際に希望を伝えるよう案内し、ダスキン京女は出勤・予約状況により選べる日時が限られる場合があると記載しています。依頼したい地域の店舗に、直接問い合わせて確認する方法が確実です。
            </p>
          </section>

          <section id="matching" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">マッチングサイトで探す場合</h2>
            <p className="text-sm leading-7 text-slate-700">
              くらしのマーケットのエアコンクリーニングの一覧ページで確認できた絞り込みは、タイプとエリアの2種類で、女性スタッフでの絞り込みは確認できませんでした。一方で、出品店舗の中には、出品タイトルに女性スタッフの同行や2名での訪問を記載している店舗があります。ユアマイスターでも、店舗一覧に「女性スタッフ在籍」と表記している店舗がありました。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              これらは各店舗の自己申告による表記です。依頼する前に、店舗とのメッセージで当日の訪問者の人数・構成を確認してください。くらしのマーケットの料金や補償制度は<Link href="/guide/kurashi-market-cleaning/" className="text-sky-700 underline">くらしのマーケットのエアコンクリーニング</Link>でご説明しています。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み時に確認したい点</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-2">
              <li><strong>希望を伝えるタイミング</strong>：各社とも「事前に」「お申し込み時に」「お問い合わせ・お見積りの際に」伝える形です。予約確定後ではなく、申し込みの段階で伝えます</li>
              <li><strong>訪問の人数と構成</strong>：「同行」は女性スタッフが加わる意味で、女性だけの訪問とは限りません</li>
              <li><strong>日時の制約</strong>：女性スタッフの出勤状況により、選べる日時が限られる場合があります</li>
              <li><strong>料金</strong>：追加料金の有無は公式に記載がないため、見積もりで確認します</li>
              <li><strong>補償</strong>：おそうじ革命は損害賠償保険に加入しているとしつつ、製造から10年以上経過したエアコンは補償の対象外と記載しています。ベアーズは損害保険への加入とスタッフ全員への守秘義務契約書の同意を案内しています</li>
            </ol>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：おそうじ革命・ベアーズ・ダスキン京女のよくある質問、ベアーズ「ハウスクリーニングについて」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              作業時間の目安は、ダスキンの壁掛けタイプでお掃除機能なし1〜1.5時間、お掃除機能付き1.5〜3時間です。お掃除機能の有無は<Link href="/guide/auto-clean-identify/" className="text-sky-700 underline">お掃除機能付きエアコンの見分け方</Link>で確認できます。見積もりで確認する項目は<Link href="/guide/cleaning-estimate/" className="text-sky-700 underline">エアコンクリーニングの見積もりで確認すること</Link>にまとめています。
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
              <li>おそうじ革命「よくあるご質問」https://www.osoujikakumei.jp/support/faq/</li>
              <li>ベアーズ「ハウスクリーニング よくあるご質問」https://www.happy-bears.com/houseclean/faq/</li>
              <li>ベアーズ「ハウスクリーニングについて」https://www.happy-bears.com/houseclean/about/</li>
              <li>ダスキン「エアコンクリーニング」https://www.duskin.jp/servicemaster/aircon/</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>ダスキン加盟店 アオバヤ「よくあるご質問」https://duskincare.aobaya.co.jp/faq/</li>
              <li>ダスキン京女「よくあるご質問」https://d-kyojo.com/faq/</li>
              <li>CaSy「よくある質問」https://casy.co.jp/faq/</li>
              <li>おそうじ本舗「エアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/</li>
              <li>カジタク「ヘルプセンター」https://help.kajitaku.com/</li>
              <li>パナソニック「エアコンクリーニング 利用規約」https://panasonic.jp/membership/cleaning/aircon/policy.html</li>
              <li>くらしのマーケット「エアコンクリーニング」https://curama.jp/aircon/</li>
              <li>ユアマイスター https://yourmystar.jp/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
                { href: "/guide/kurashi-market-cleaning/", label: "くらしのマーケットのエアコンクリーニング" },
                { href: "/guide/cleaning-estimate/", label: "エアコンクリーニングの見積もりで確認すること" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐには" },
                { href: "/guide/casy-cleaning/", label: "CaSy（カジー）のエアコンクリーニング料金" },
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
