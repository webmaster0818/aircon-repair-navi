import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "ユアマイスターの口コミ・評判｜エアコンの料金相場と補償（3日以内の再施工・最高100万円）【2026年12月】",
  description:
    "ユアマイスターの口コミ・評判と料金を確認しました（2026年12月23日）。エアコンクリーニングの相場は8,000〜12,000円、修理の業者は12道県のみ掲載です。3日以内の再施工保証と最高100万円の補償の条件もご説明します。",
  alternates: { canonical: "/company/yourmystar" },
};

const UPDATED = "2026年12月23日";

const toc = [
  { id: "summary", label: "ユアマイスターとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の確認結果" },
  { id: "bad", label: "ご利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "guarantee", label: "補償（再施工・故障や破損）" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "ユアマイスターはエアコンの修理にも対応していますか？",
    a: "ユアマイスターはエアコンクリーニングを中心としたサービスで、エアコン修理のカテゴリもあります。ただしエアコン修理のプロが掲載されているのは12道県（北海道・青森・岩手・福島・千葉・富山・石川・長野・愛知・福岡・熊本・大分）のみで、東京都を含むほかの35都府県は0件でした（2026年12月23日・公式確認）。お申し込み前にお住まいの地域で対応できるプロがいるかご確認ください。",
  },
  {
    q: "対応エリアはどこまでですか？",
    a: "エアコンクリーニングは全国でプロを探せますが、エアコン修理のプロが掲載されているのは12道県（北海道・青森・岩手・福島・千葉・富山・石川・長野・愛知・福岡・熊本・大分）のみです（2026年12月23日・公式確認）。登録している職人のエリアによって対応できる地域や日程が変わるため、お住まいの地域で対応可能な職人がいるかをご確認ください。",
  },
  {
    q: "どんな職人に依頼できるのですか？",
    a: "ユアマイスターは職人登録型のマッチングサービスで、出店にあたっては確認書類の提出と契約が必要と公式の出店案内に記載されています（2026年10月24日確認）。各職人のプロフィールや口コミを確認したうえで依頼先を選べるのが特徴です。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "作業内容や依頼する職人によって料金は異なります。エアコンクリーニングはプロごとに料金が掲載されており、公式の料金相場は壁掛け通常タイプ8,000〜12,000円・お掃除機能付き13,000〜17,000円（税込）とされていますが、エアコン修理の掲載には料金がなく、訪問日当日に職人が故障状況を診断して最終的な修理代金を確定する方式です（2026年12月23日・公式確認）。事前に総額をご確認ください。",
  },
  {
    q: "作業に不満がある場合や、壊れた場合の補償はありますか？",
    a: "エアコンクリーニングでは、施工日から3日以内の申し出で再施工、施工日から7日以内の申し出で最高100万円の故障・破損補償があります（ご満足保証プラスに加入した場合はどちらも30日以内）。製造から9年以上のエアコンは故障・破損補償の対象外です。エアコン修理は対象カテゴリーに含まれないため、故障・破損補償の限度額は最大5万円、期間は7日間です（2026年12月23日・公式確認）。",
  },
  {
    q: "お掃除機能付きエアコンにも対応していますか？",
    a: "対応している職人もいますが、お掃除機能付きは構造が複雑で、作業の難易度が上がります。対応実績や口コミを確認し、お掃除機能付きの作業経験が豊富な職人を選ぶことをおすすめします。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "ユアマイスターの口コミ・評判｜エアコンの料金相場と補償（3日以内の再施工・最高100万円）【2026年12月】",
  datePublished: "2026-06-10",
  dateModified: "2026-12-23",
  author: { "@type": "Organization", name: "エアコン修理ナビ編集部" },
  publisher: { "@type": "Organization", name: "エアコン修理ナビ" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { name: "業者一覧", href: "/ranking" },
          { name: "ユアマイスターの口コミ・評判", href: "/company/yourmystar" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            ユアマイスターの口コミ・評判
            <br className="hidden md:block" />
            料金・補償・対応エリア【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-23">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="yourmystar" name="ユアマイスター" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの不調や汚れが気になる場合、職人に直接依頼する方法があります。
            本記事では、職人登録型のマッチングサービス
            <strong className="font-semibold text-slate-900">ユアマイスター</strong>
            について、口コミの件数と内訳、料金の目安、対応エリアと特徴、メリット・デメリットを、評価される点と注意点の両面から中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※料金・対応エリア・補償は2026年12月23日、口コミは同日（みん評のみ2026年11月4日）に確認した内容です。料金や対応内容は時期・地域・依頼内容により変わるため、最新の情報はお申し込み時にご確認ください。
          </p>
        </div>

        <nav aria-label="目次" className="max-w-3xl mx-auto px-5 mt-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-sm font-bold text-slate-700 mb-3 tracking-wide">目次</p>
            <ol className="space-y-2 text-[0.95rem] text-slate-700">
              {toc.map((t, i) => (
                <li key={t.id} className="flex gap-3">
                  <span className="text-sky-600 font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${t.id}`} className="hover:text-sky-700 hover:underline underline-offset-4">{t.label}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ユアマイスターとは</h2>
            <p className="leading-8 text-slate-700">
              ユアマイスターは、ユアマイスター株式会社が運営する職人登録型のマッチングサービスです。エアコンクリーニングを中心に、ハウスクリーニングや修理・リペアまで幅広く対応しており、利用者は登録された職人のプロフィールや口コミを比較したうえで依頼先を選べます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコンクリーニングは全国でプロを探せますが、エアコン修理のプロが掲載されているのは12道県（北海道・青森・岩手・福島・千葉・富山・石川・長野・愛知・福岡・熊本・大分）のみで、東京都などは0件でした（2026年12月23日・公式確認）。エアコンの汚れが気になる際に、職人を比較して直接依頼したい方に適したサービスです。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "ユアマイスター"],
                    ["運営会社", "ユアマイスター株式会社"],
                    ["サービス形態", "職人登録型のマッチングサービス"],
                    ["対応エリア", "エアコンクリーニングは全国／エアコン修理のプロは12道県（北海道・青森・岩手・福島・千葉・富山・石川・長野・愛知・福岡・熊本・大分）のみ掲載（2026年12月23日・公式確認）"],
                    ["主な対応内容", "エアコンクリーニング中心・修理／リペアにも対応"],
                    ["料金", "クリーニングはプロごとに掲載／修理は掲載なし（訪問診断で確定）"],
                    ["公式サイト", "https://yourmystar.jp/"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式・関連サイトの掲載情報。対応エリアやサービス内容は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の確認結果</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作を行わず、件数と出典を確認できた評価だけを掲載しています。2026年12月23日に確認した結果は次のとおりです。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["みん評（第三者）", "平均3.14・225件（カテゴリ平均2.88）。エアコン以外の依頼を含むサービス全体の件数です（2026年11月4日取得。12月23日は同サイトを表示できず、再確認できていません）"],
                    ["公式（エアコンクリーニングのページ）", "「口コミ累計16万件以上」と掲載。ページに表示されている利用者の声は6件（すべてエアコンクリーニング・★の表示なし）"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">公式に掲載された6件の声に書かれていること（当サイトで集計）</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>作業前後の説明（汚れの状態・作業前後の温度・室外機オプションの要否など）に触れた声：4件</li>
                <li>作業の丁寧さに触れた声：3件</li>
                <li>床や家具の養生に触れた声：2件</li>
                <li>担当者の人柄・感じのよさに触れた声：2件</li>
              </ul>
              <p className="mt-3 text-sm text-slate-600 leading-7">6件は運営会社が選んで掲載している声で、すべて好意的な内容です。利用者全体の評価の傾向を示すものではありません。</p>
            </div>
            <p className="mt-4 text-xs text-slate-500">出典：<a href="https://yourmystar.jp/cleaning/aircon/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">ユアマイスター「エアコンクリーニング」公式</a>（2026年12月23日確認）／<a href="https://minhyo.jp/yourmystar" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">みん評「ユアマイスターの口コミ・評判」</a>（2026年11月4日取得）。みん評は低い評価の投稿が多くなりやすいと同サイト自身が注記しています。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              職人ごとに依頼先を選ぶマッチング型サービスという性質上、
              <strong className="font-semibold">依頼する職人によって対応に差が生じる場合がある</strong>
              点にご留意ください。特にお掃除機能付きエアコンは作業の難易度が上がるため、職人選びが重要です。依頼時には以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>お掃除機能付きエアコンは構造が複雑なため、対応実績のある職人を選ぶことをおすすめします。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>職人ごとに対応エリアや日程が異なるため、希望日に依頼できるかを事前にご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>作業前に、作業範囲と総額の見積もりを確認してから依頼することをおすすめします。</li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>エアコンクリーニングは口コミが豊富で、依頼先を選びやすくなっています（修理の口コミは少数です）。</li>
                  <li>職人のプロフィール・口コミを比較して依頼先を選べます。</li>
                  <li>エアコンクリーニングは全国でプロを探せます。</li>
                  <li>エアコンクリーニングには再施工保証と、最高100万円の故障・破損補償があります。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>エアコン修理のプロが掲載されているのは12道県のみです（東京都などは0件）。</li>
                  <li>エアコン修理の故障・破損補償は最大5万円までです。</li>
                  <li>依頼する職人によって、対応に差が生じる場合があります。</li>
                  <li>お掃除機能付きは作業の難易度が高いため、職人選びが重要です。</li>
                  <li>料金は依頼内容により異なるため、事前に見積もりをご確認ください。</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="fit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">向いている方・向いていない方</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いている方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>口コミやプロフィールを比較して職人を選びたい方</li>
                  <li>クリーニングとあわせて点検・リペアも相談したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>12道県以外でエアコン修理を依頼したい方</li>
                  <li>24時間即日の緊急駆けつけを最優先したい方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              ユアマイスターの料金は、依頼内容や選ぶ職人によって異なります。エアコンクリーニングはプロごとに料金が掲載されており（公式の料金相場は壁掛け通常タイプ8,000〜12,000円・お掃除機能付き13,000〜17,000円・税込、2026年12月23日確認）、お申し込み前に金額を確認できます。一方、エアコン修理の掲載には料金がなく、
              <strong className="font-semibold">訪問日当日に職人が故障状況を診断して最終的な修理代金を確定する</strong>
              方式です（2026年12月23日・公式確認）。追加作業が必要になった場合は別途費用がかかることがあります。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              修理と買い替えで迷う場合もあるため、作業前には作業範囲と総額の見積もりを確認したうえで依頼することをおすすめします。可能であれば、複数の職人や業者から見積もりを取って比較してください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は依頼内容・職人により異なります。正確な金額はお申し込み時の提示内容でご確認ください。</p>
          </section>

          <section id="guarantee" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">補償の条件（再施工・故障や破損）</h2>
            <p className="leading-8 text-slate-700">
              ユアマイスターの補償は、<strong className="font-semibold">エアコンクリーニングとエアコン修理で限度額が異なります</strong>。公式の「ご満足保証」のページをもとに整理しました（2026年12月23日確認）。
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["再施工保証（クリーニング）", "施工日から3日以内の申し出で再施工。におい残りは対象外"],
                    ["故障・破損補償（クリーニング）", "最高100万円。施工日から7日以内の申し出。製造から9年未満のエアコンが対象"],
                    ["故障・破損補償（エアコン修理）", "最大5万円・施工日から7日間（公式の対象カテゴリーに「エアコン修理」の記載がなく、対象カテゴリー以外の条件が当てはまるため）"],
                    ["申し出の期限の延長", "「ご満足保証プラス」に加入した場合、クリーニングの2つの期限は30日以内"],
                    ["注意点", "再施工と故障・破損補償は併用できない。修理費用はいったん利用者が立て替える"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 leading-8 text-slate-700">
              申し出の期限が短いため、作業の当日中に冷暖房の運転・水漏れ・におい・音を確認し、不備があれば写真や動画を残しておくことをおすすめします。ほかの業者の期限との比較は<Link href="/guide/leak-after-cleaning/" className="text-sky-700 underline underline-offset-2">エアコンクリーニング後の水漏れ</Link>に掲載しています。
            </p>
            <p className="mt-3 text-xs text-slate-500">出典：<a href="https://yourmystar.jp/campaigns/satisfaction-guarantee/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">ユアマイスター「お客様満足度保証宣言」</a>（2026年12月23日確認）</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["サービス・職人の選択", "サイトで依頼内容を選び、職人のプロフィールや口コミを確認して依頼先を検討します。"],
                ["申し込み・日程調整", "希望の作業内容と日程を伝え、職人と日時を調整します。"],
                ["当日の作業・確認", "職人が訪問し、作業内容を確認のうえ作業を実施します。"],
                ["仕上がり確認", "作業後に仕上がりや動作を確認します。"],
                ["支払い・評価", "支払いを済ませ、必要に応じて口コミ・評価を残して完了です。"],
              ].map(([t, d], i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-[var(--color-brand)] text-white font-bold text-sm">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-slate-900">{t}</p>
                    <p className="text-slate-600 text-[0.95rem] leading-7">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">よくある質問</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f, i) => (
                <details key={i} className="group py-4">
                  <summary className="flex cursor-pointer items-start gap-3 font-semibold text-slate-800 list-none">
                    <span className="text-sky-600">Q.</span>
                    <span>{f.q}</span>
                  </summary>
                  <p className="mt-3 pl-7 text-slate-600 leading-7 text-[0.95rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="last" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">まとめ</h2>
            <p className="leading-8 text-slate-700">
              ユアマイスターは職人登録型のマッチングサービスで、口コミやプロフィールを比較して職人を選べる点が強みです。ただし、エアコン修理のプロが掲載されているのは12道県のみです（2026年12月23日時点）。公式に掲載された6件の声では作業前後の説明と丁寧さに触れたものが多い一方、みん評の平均は3.14（225件）です。また、依頼する職人によって対応に差が生じる場合があり、特にお掃除機能付きエアコンは作業の難易度が高いため、対応実績のある職人を選び、見積もりを確認してから依頼することをおすすめします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコンの作業や修理の費用は内容によって異なります。お急ぎでない場合は複数の職人や業者から見積もりを取り、料金と対応を比較してお選びください。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">職人を比較して依頼したい方へ</p>
              <p className="text-sky-100 text-sm mb-5">ご利用前に、公式サイトにて口コミや料金をご確認ください。</p>
              <a href="https://yourmystar.jp/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                ユアマイスター公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking", label: "エアコン修理業者ランキング" },
                { href: "/ranking/fast", label: "対応が早い修理業者" },
                { href: "/cost/repair-price", label: "エアコン修理の料金相場" },
                { href: "/cost/replace-vs-repair", label: "修理と買い替えどちらが得か" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
