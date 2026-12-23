import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンクリーニングの見積もりで確認すること｜追加料金・訪問後のキャンセル料・補償期間を5社の公式条件で比較【2026年12月確認】",
  description:
    "エアコンクリーニングの見積もりで確認したい項目を、ダスキン・おそうじ本舗・パナソニック・パルシステム・くらしのマーケットの公式条件（追加料金、訪問後のキャンセル料、補償期間）と国民生活センターの助言で整理しました。",
  alternates: { canonical: "/guide/cleaning-estimate/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "エアコンクリーニングの見積もりは無料ですか？",
    a: "おそうじ本舗は公式サイトで「お見積もりは無料」と案内しています。一方、パナソニックは担当員の訪問後にキャンセルした場合、訪問後に設置状況などで追加費用が判明してキャンセルした場合も、出張料4,950円がかかるとしています（2026年12月5日確認）。見積もりの段階で費用がかかるかどうかは依頼先によって異なるため、申し込み前に確認することをおすすめします。",
  },
  {
    q: "見積もりと実際の請求額が変わることはありますか？",
    a: "あります。ダスキンは土日・祝日・夜間の作業で標準料金に加えて追加費用が発生する場合や、足場が必要な場合は別途費用がかかると記載しています。パナソニックも設置状況により追加料金が必要な場合があるとしています（2026年12月5日確認）。追加料金が発生する条件と金額を、作業前に書面や画面で確認しておくと安心です。",
  },
  {
    q: "相見積もりは取ったほうがよいですか？",
    a: "国民生活センターは、ハウスクリーニングの契約では複数社から見積もりを取り、サービス内容や料金を十分に検討するよう助言しています（2025年2月28日公表）。同じ壁掛けエアコンでも、お掃除機能の有無やオプションの扱いで総額が変わるため、条件をそろえて比較することが大切です。",
  },
  {
    q: "古いエアコンでも見積もりを出してもらえますか？",
    a: "依頼先によっては断られる場合があります。おそうじ本舗は製造から9年以上経過したエアコンについて、サービスを断る場合や保証できない可能性があると記載しています。ダスキンも製造後長期間経過した機種や正常に動作しないものは断る場合があるとしています（2026年12月5日確認）。製造年は室内機の銘板などで確認できます。",
  },
];

const checks = [
  { item: "機種の情報", detail: "メーカー・型番・製造年・お掃除機能の有無・設置タイプ（壁掛け/天井埋込など）", why: "お掃除機能付きは料金が高く、古い機種や一部機種は対象外の場合がある" },
  { item: "総額と内訳", detail: "基本料金・オプション（防カビ・抗菌コート、室外機）・出張費・駐車料金", why: "広告の料金に含まれない費用がある" },
  { item: "追加料金の条件", detail: "土日祝・夜間、足場、設置状況、汚れの程度で増える費用とその金額", why: "作業当日に請求額が変わる原因になる" },
  { item: "キャンセル料", detail: "前日・当日・訪問後のキャンセル料、見積もり後に断った場合の費用", why: "訪問後のキャンセルで出張料がかかる依頼先がある" },
  { item: "補償と申し出期限", detail: "作業が原因の故障・水漏れの補償、申し出の期限、保険加入の有無", why: "期限を過ぎると対応できない場合がある" },
];

const companies = [
  {
    name: "ダスキン",
    estimate: "公式サイトにWEBお見積りの窓口。動作状況・設置場所の確認のため事前に訪問すると記載",
    extra: "土日祝・休業日・夜間は追加費用の場合あり。足場は別途費用。その他の機種・室外機は別途見積もり",
    cancel: "公式ページに記載なし（担当店に確認）",
  },
  {
    name: "おそうじ本舗",
    estimate: "お見積もりは無料と記載",
    extra: "製造から9年以上のエアコンは断る場合・保証できない可能性あり",
    cancel: "補償期間は作業後30日間（責任保険に加入）",
  },
  {
    name: "パナソニック",
    estimate: "Webで申し込み。設置状況により追加料金が必要な場合ありと記載",
    extra: "訪問後に追加費用が判明してキャンセルした場合も出張料4,950円",
    cancel: "訪問前の電話連絡で無料。訪問後は出張料4,950円。作業後7日以内の不具合は連絡",
  },
  {
    name: "パルシステム",
    estimate: "料金表を公開。富士通製サイドファンタイプは割増しのため事前に問い合わせ",
    extra: "有料駐車場を使った場合は実費",
    cancel: "2日前まで無料・前日4,500円・当日9,000円。作業終了日から1週間を過ぎた指摘は対応できない場合あり",
  },
  {
    name: "くらしのマーケット",
    estimate: "出店店舗ごとに料金・条件が異なる",
    extra: "店舗ごとに確認が必要",
    cancel: "損害賠償補償制度は2026年12月31日午後4時で終了（12月23日確認）。以降は店舗ごとの保険を確認",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function CleaningEstimatePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/cleaning-estimate/" },
          { name: "エアコンクリーニングの見積もりで確認すること", href: "/guide/cleaning-estimate/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニングの見積もりで確認すること
            <br className="hidden md:block" />
            追加料金・キャンセル料・補償の比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンクリーニングの見積もりでは、<strong className="font-semibold text-slate-900">機種の情報を正確に伝えたうえで、総額・追加料金の条件・キャンセル料・補償の期限</strong>の4点を確認することをおすすめします。
            当サイトでは{UPDATED}に、ダスキン・おそうじ本舗・パナソニック・パルシステム・くらしのマーケットの公式ページを確認し、見積もりと追加料金、キャンセル、補償の条件を比較しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>おそうじ本舗は見積もり無料と記載。パナソニックは訪問後のキャンセルで出張料4,950円</li>
              <li>土日祝・夜間・足場・設置状況で追加料金が発生する場合がある（ダスキン・パナソニック）</li>
              <li>補償の申し出期限は依頼先で異なる（パナソニック7日以内・パルシステム1週間・おそうじ本舗30日間）</li>
              <li>国民生活センターは複数社からの見積もりと、契約前の補償内容の確認を助言</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見積もりで確認する5つの項目</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className={th}>項目</th>
                    <th className={th}>確認する内容</th>
                    <th className={th}>確認する理由</th>
                  </tr>
                </thead>
                <tbody>
                  {checks.map((c) => (
                    <tr key={c.item}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{c.item}</td>
                      <td className={td}>{c.detail}</td>
                      <td className={td}>{c.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">各社の公式条件と国民生活センターの助言をもとに当サイトで整理（{UPDATED}）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              お掃除機能付きのエアコンは、当サイトが{UPDATED}に確認した3社で壁掛けの料金が4,400〜11,000円高く設定されています（パナソニック4,400円・パルシステム9,900円・ダスキン11,000円）。お掃除機能の有無を正しく伝えないと、当日に料金が変わる原因になります。お掃除機能の仕組みは<Link href="/guide/auto-clean-function/" className="text-sky-700 underline">エアコンのお掃除機能はいらない？</Link>で、各社の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>でご確認いただけます。
            </p>
          </section>

          <section id="companies" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">5社の見積もり・追加料金・キャンセルの条件</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[820px]">
                <thead>
                  <tr>
                    <th className={th}>依頼先</th>
                    <th className={th}>見積もり・事前確認</th>
                    <th className={th}>追加料金・対象外</th>
                    <th className={th}>キャンセル・補償</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map((c) => (
                    <tr key={c.name}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{c.name}</td>
                      <td className={td}>{c.estimate}</td>
                      <td className={td}>{c.extra}</td>
                      <td className={td}>{c.cancel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式ページ（{UPDATED}確認）。記載のない項目は申し込み前に各社へご確認ください。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              比較すると、見積もりの段階で費用がかかるかどうかと、訪問後に断った場合の扱いが依頼先によって分かれます。パナソニックのように訪問後のキャンセルで出張料がかかる場合は、事前に型番や設置場所の写真を伝えて、追加料金の有無をできるだけ確かめておくと安心です。
              パルシステムの詳しい条件は<Link href="/guide/palsystem-cleaning/" className="text-sky-700 underline">パルシステムのエアコンクリーニング料金</Link>に、パナソニックは<Link href="/guide/panasonic-cleaning/" className="text-sky-700 underline">パナソニックのエアコンクリーニング料金</Link>に掲載しています。
            </p>
          </section>

          <section id="kokusen" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">国民生活センターの助言</h2>
            <p className="text-sm leading-7 text-slate-700">
              国民生活センターは2025年2月28日に「ハウスクリーニングのトラブルにご注意」を公表し、エアコンの掃除を頼んだところ部品を破損され、その後業者と連絡が取れなくなった事例（2024年8月受付）などを紹介しています。消費者へのアドバイスとして、次の3点を挙げています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>複数社から見積もりを取り、サービス内容や料金を十分に検討する。納得できない場合は契約を断る</li>
              <li>クリーニングが原因の故障や損傷に備え、契約前に補償の内容や保険の加入を確認する。エアコンはクリーニング方法も確認し、必要に応じてメーカーに問い合わせる</li>
              <li>不安な場合やトラブルになった場合は、消費者ホットライン「188」で消費生活センター等に相談する</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              トラブルの事例と防ぎ方は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐには</Link>でご説明しています。作業後に水漏れが起きた場合の対応は<Link href="/guide/leak-after-cleaning/" className="text-sky-700 underline">エアコンクリーニング後の水漏れ</Link>をご覧ください。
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
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>おそうじ本舗「壁掛けタイプエアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/wall/</li>
              <li>おそうじ本舗 よくあるご質問「サービスの不備や事故があった場合には、補償をしてもらえますか？」https://www.osoujihonpo.com/house-cleaning/faq/42/</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>パルシステム「エアコンクリーニング」https://www.pal-system.co.jp/house-and-life/aircon-cleaning/</li>
              <li>くらしのマーケット「損害賠償補償制度」https://curama.jp/guarantee/</li>
              <li>くらしのマーケット「損害賠償補償制度」終了のお知らせ（2026年12月17日付・2026年12月23日確認）https://faq.curama.jp/docs/user/trouble-and-compensation/compensation-policy-end</li>
              <li>国民生活センター「ハウスクリーニングのトラブルにご注意」（2025年2月28日）https://www.kokusen.go.jp/news/data/n-20250228_1.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐには" },
                { href: "/guide/leak-after-cleaning/", label: "エアコンクリーニング後の水漏れ" },
                { href: "/guide/kurashi-market-cleaning/", label: "くらしのマーケットのエアコンクリーニング料金" },
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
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
