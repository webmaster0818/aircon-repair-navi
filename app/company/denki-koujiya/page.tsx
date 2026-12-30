import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "電気の工事屋さんの評判・口コミ｜運営会社と料金、依頼前に確認したい点【2026年12月】",
  description:
    "電気の工事屋さん（運営：株式会社GRACE・横浜市）の評判を、公式のお客様の声7件と第三者の口コミの確認結果からまとめました。エアコン修理3,300円〜などの公式料金、対応エリア42都道府県、受付時間、トラブルを避けるために依頼前に確認したい点もご説明します。",
  alternates: { canonical: "/company/denki-koujiya" },
};

const UPDATED = "2026年12月30日";

const toc = [
  { id: "summary", label: "電気の工事屋さんとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "評判（公式のお客様の声）" },
  { id: "bad", label: "トラブルを避けるために確認したい点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "電気の工事屋さんの運営会社はどこですか？",
    a: "公式サイトの会社概要では、運営会社は株式会社GRACE、所在地は神奈川県横浜市中区元町4丁目170 元町ビル3階とされています。営業時間は10:00〜19:00、定休日は年中無休です（2026年12月30日・公式確認）。",
  },
  {
    q: "見積もりのあとで断ることはできますか？",
    a: "できます。公式サイトでは見積もりは0円で、「お見積りの結果、見送りたい場合はお断りいただいてもかまいません」と案内されています。電話での概算見積もりにも対応していますが、現地の状況により金額が変わる場合があるとされています（2026年12月30日・公式確認）。",
  },
  {
    q: "クレジットカードは使えますか？",
    a: "公式サイトでは、VISA・マスター・JCB・アメックス・ダイナースに対応していると案内されています（2026年12月30日・公式確認）。",
  },
  {
    q: "電気の工事屋さんは有資格者が対応しますか？",
    a: "公式サイトでは、国家資格を持つ電気工事士が対応するとされています。エアコンの電気系統に関わる作業も依頼しやすい点が特徴です。",
  },
  {
    q: "対応エリアはどこまでですか？",
    a: "公式サイトの出張対応エリアには42都道府県が掲載されており、岩手・秋田・長野・鳥取・島根は掲載されていません（2026年12月30日・公式確認）。依頼前に自宅の住所が対応範囲かご確認ください。",
  },
  {
    q: "出張料や見積もりは有料ですか？",
    a: "公式サイトでは見積もり無料と案内されています。出張料の金額は公式サイトに記載がありません（2026年12月30日・公式確認）。料金はエアコン修理3,300円（税込）〜と掲載されているため、出張料が含まれるかを依頼時にご確認ください。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "症状や作業内容によって幅があります。ガス補充や部品交換などが必要な場合は追加費用がかかります。正確な金額は現地の見積もりで確認し、総額を書面で受け取ることをおすすめします。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "電気の工事屋さんの評判・口コミ｜運営会社と料金、依頼前に確認したい点【2026年12月】",
  datePublished: "2026-06-10",
  dateModified: "2026-12-30",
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
          { name: "電気の工事屋さんの評判・口コミ", href: "/company/denki-koujiya" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            電気の工事屋さんの評判・口コミ
            <br />
            運営会社と料金、依頼前に確認したい点【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="denki-koujiya" name="電気の工事屋さん" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンが効かない、電源が入らないといったトラブルは、本体だけでなく電気系統が原因のこともあります。
            本記事では、有資格の電気工事士が対応する
            <strong className="font-semibold text-slate-900">電気の工事屋さん</strong>
            のエアコン修理について、公式サイトのお客様の声と第三者の口コミの確認結果、料金の目安、対応エリアと受付時間、メリット・デメリットを、評価される点と注意点の両面から中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※本記事では、口コミ本文の転載・創作を控え、確認できた内容のみを要約して掲載しています。第三者の口コミは、外部メディアにGoogleマップの口コミをもとにした紹介記事がありますが、当サイトでは記事の本文と元の口コミを確認できていないため、内容と評点は掲載していません（2026年12月30日時点）。料金や対応内容は時期・地域・症状により変わるため、最新の情報は問い合わせ時にご確認ください。
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-8">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">電気の工事屋さんの要点（2026年12月30日・公式確認）</p>
            <ul className="list-disc pl-5 text-sm leading-7 text-slate-700 space-y-1">
              <li><strong>評判</strong>：確認できたのは公式サイトのお客様の声7件のみで、即日対応や提案への感謝が中心です。運営会社が選んだ声のため、これだけで良し悪しは判断できません。第三者の口コミは、当サイトでは内容を確認できていません。</li>
              <li><strong>運営会社</strong>：株式会社GRACE（神奈川県横浜市中区）</li>
              <li><strong>料金</strong>：エアコン修理3,300円〜、水漏れ5,500円〜、冷媒ガス充填16,500円〜（税込）。見積もりは無料で、見積もり後に断ることもできます。</li>
              <li><strong>受付・エリア</strong>：電話受付は10:00〜19:00・年中無休、42都道府県に対応（岩手・秋田・長野・鳥取・島根は掲載なし）</li>
            </ul>
          </div>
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">電気の工事屋さんとは</h2>
            <p className="leading-8 text-slate-700">
              電気の工事屋さんは、国家資格を持つ電気工事士が対応する電気工事・修理サービスです。エアコンの取り付けや修理に加え、コンセント・ブレーカー・照明・アンテナなど、住まいの電気まわり全般に対応しています。エアコンが効かない原因が電気系統にある場合でも相談しやすい点が特徴です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              見積もりは無料と公式に案内されており、エアコン修理は3,300円（税込）〜、冷媒ガス充填は16,500円（税込）〜など、作業別の料金が公式サイトに掲載されています（2026年12月30日・公式確認）。技術面の信頼性を重視する方に適したサービスです。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "電気の工事屋さん（商号の表記は「電気の工事屋さん 全国店」）"],
                    ["運営会社", "株式会社GRACE"],
                    ["所在地", "神奈川県横浜市中区元町4丁目170 元町ビル3階"],
                    ["受付時間", "10:00〜19:00・年中無休（夜間の作業は事前予約で相談可）"],
                    ["訪問の目安", "都合が合えば最短30分（公称）"],
                    ["主な対応内容", "エアコン取り付け・修理、コンセント・ブレーカー・照明・アンテナ工事 など"],
                    ["対応する作業者", "第二種電気工事士などの有資格者（公称）"],
                    ["対応エリア", "42都道府県（岩手・秋田・長野・鳥取・島根を除く／2026年12月30日・公式確認）"],
                    ["料金", "エアコン修理3,300円（税込）〜（出張料の記載なし）"],
                    ["見積もり", "無料（見積もり後の辞退も可／電話での概算にも対応）"],
                    ["支払い方法", "作業完了後の支払い。クレジットカードはVISA・マスター・JCB・アメックス・ダイナース"],
                    ["公式サイト", "denki-koji.work"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：電気の工事屋さん公式サイトの会社概要・料金表・よくある質問（2026年12月30日確認）。受付時間や対応エリアは変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">評判（公式のお客様の声）</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作を控え、確認できた内容の要約のみを掲載しています。電気の工事屋さんについては、2026年12月30日に公式サイトを確認し、「お客様の声」のページに3件、エアコン工事のページに4件、あわせて7件の声が掲載されていました。7件ともエアコンに関するもので、修理の相談が4件（うち1件は買い替えに変更）、取り付け・買い替えが3件です。運営会社が選んで掲載している声のため、評価の偏りがある点にご留意ください。第三者の口コミは、みん評などの口コミサイトでは見つかりませんでした（2026年11月13日確認）。Googleマップの口コミを紹介する外部メディアの記事はありますが、当サイトでは内容を確認できていません。依頼前に、Googleマップなどで最近の口コミもご覧になることをおすすめします。
            </p>
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">「お客様の声」のページ（3件）に書かれている内容</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>冷えなくなったエアコンに即日対応してもらえ、冷媒ガスの充填とあわせて1時間あまりで作業が終わったという内容</li>
                <li>暖房が効かなくなり、問い合わせから1時間以内に訪問があったという内容</li>
                <li>基板の故障で買い替えを勧められ、エアコン選びからコンセントの変更、取り付けまで対応してもらえたという内容</li>
                <li>3件のうち1件で、電話対応のよさが挙げられています</li>
              </ul>
              <h3 className="font-bold text-sky-800 mt-5 mb-3">エアコン工事のページ（4件）に書かれている内容</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>ネットで購入したエアコンを、商品の届く日に合わせて取り付けてもらえたという内容</li>
                <li>専用コンセントの工事と取り付けをまとめて依頼でき、他社の見積もりより安かったという内容</li>
                <li>他社で断られた隠蔽配管（壁の中などを通す配管）の工事に対応してもらえたという内容</li>
                <li>ドレンホースの詰まりによる水漏れで、電話から約2時間で作業が終わったという内容</li>
              </ul>
            </div>
            <p className="mt-4 text-xs text-slate-400">※確認日：2026年12月30日。投稿日の記載はありません。以前掲載していた「有資格者が対応する点・説明のわかりやすさを評価する内容」「見積もり時に費用の内訳が明確だったという評価」は、公式のお客様の声で確認できなかったため削除しました。</p>
            <p className="mt-2 text-xs text-slate-500">出典：<a href="https://denki-koji.work/voice/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">電気の工事屋さん公式「お客様の声」</a>・<a href="https://denki-koji.work/electrical/air-conditioner/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">「エアコン取付・修理」</a>（2026年12月30日確認）</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する修理作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">トラブルを避けるために依頼前に確認したい点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              当サイトでは第三者の口コミの内容を確認できておらず、トラブルの有無は判断できません。公式の料金はいずれも「〜」の付く最低額です。
              <strong className="font-semibold">作業前に総額と内訳を確認すること</strong>
              が、行き違いを防ぐうえで大切です。電話では、以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>繁忙期（真夏・真冬）は予約が取りにくく、訪問まで時間がかかる場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>公式の出張対応エリアは42都道府県で、岩手・秋田・長野・鳥取・島根は掲載されていません（2026年12月30日・公式確認）。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>公式サイトの中で、同じような作業の金額が異なる箇所があります。エアコンの清掃は料金表で6,600円〜、クリーニングのページで10,780円〜（お掃除機能付きは16,500円〜）、取り外しは料金表の撤去（処分まで）が11,000円〜、クリーニングのページで4,400円〜です。どの作業内容の金額かをご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>会社概要の「許認可保有資格」の欄には、2026年12月30日時点で具体的な記載がありませんでした。電気工事を伴う依頼では、電気工事業の登録の有無と、訪問する作業者の資格をあわせてご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>電話での概算見積もりは、現地の状況で追加作業が必要な場合に変わると案内されています。現地調査や点検だけで終わった場合や、金額を見て断った場合に、出張料・調査料がかかるかをご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>作業前に、出張料・調査費を含む総額の見積もりを書面で確認してから依頼することをおすすめします。</li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>国家資格を持つ電気工事士が対応します。</li>
                  <li>エアコンの電気系統のトラブルにも対応しています。</li>
                  <li>作業別の料金が公式に掲載されており、見積もりは無料です。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>料金は症状により異なるため、事前に見積もりをご確認ください。</li>
                  <li>繁忙期は予約が取りにくくなる場合があります。</li>
                  <li>岩手・秋田・長野・鳥取・島根は、対応エリアに掲載されていません。</li>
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
                  <li>有資格者に作業を依頼したい方</li>
                  <li>エアコンの電源・配線など電気系統の不調が疑われる方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>料金の安さを最優先したい方</li>
                  <li>対応エリア外の地域に住んでいる方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              エアコン修理の費用は、症状や必要な作業（点検・ガス補充・部品交換など）によって幅があります。電気の工事屋さんの公式サイトでは、エアコン修理が
              <strong className="font-semibold">3,300円（税込）〜</strong>
              、冷媒ガス充填が16,500円（税込）〜、水漏れが5,500円（税込）〜と案内されており、見積もりは無料です（2026年12月30日・公式確認）。出張料の金額は記載がありません。ガス補充や基板交換など追加作業が必要な場合は、その分の費用が加算されます。
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 text-left">エアコン関連の作業</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 text-left">公式の料金（税込）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["エアコン修理", "3,300円〜"],
                    ["水漏れ（パイプ加工・ドレン接続など）", "5,500円〜"],
                    ["冷媒ガス充填", "16,500円〜"],
                    ["取り付け", "11,000円〜"],
                    ["撤去（処分まで）", "11,000円〜"],
                    ["移設", "22,000円〜"],
                    ["200Vへの切り替え", "16,500円〜"],
                    ["コンセント増設", "5,500円〜"],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <td className="border border-slate-300 px-3 py-2">{k}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">出典：<a href="https://denki-koji.work/price/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">電気の工事屋さん公式「料金表」</a>ほか（2026年12月30日確認）。部材費や追加作業により金額は変わります。</p>
            <p className="mt-4 leading-8 text-slate-700">
              訪問時には、出張料・調査費を含めた作業範囲と総額の見積もりを書面で確認したうえで依頼することをおすすめします。可能であれば、複数の業者から見積もりを取って比較してください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は公称の目安です。正確な金額は現地の見積もりでご確認ください。</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webでの相談", "症状や設置状況を伝えます。状況がわかれば、電話で概算の見積もりを受け取れます。"],
                ["訪問日時の調整", "都合の良い日時を調整し、有資格の電気工事士が訪問します。"],
                ["現地確認・見積もり", "エアコンや電気系統の状態を確認し、作業内容と費用が提示されます。"],
                ["修理作業", "見積もり内容に同意した後、修理を実施します。"],
                ["動作確認・支払い", "正常に動作することを確認し、支払いを行って完了です。"],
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
              電気の工事屋さんは、国家資格を持つ電気工事士が対応する点と、作業別の料金が公式に掲載され見積もりが無料である点が強みのサービスです。公式サイトのお客様の声（7件）では、即日の訪問や提案の丁寧さ、難しい配管工事への対応が挙げられていますが、第三者の口コミの内容は確認できていません（2026年12月30日時点）。一方で、料金は症状によって幅があるため、依頼時には総額の見積もりを書面で確認したうえで依頼することをおすすめします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコン修理の費用は症状によって異なります。お急ぎでない場合は複数の業者から見積もりを取り、料金と対応を比較してお選びください。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンや電気まわりのトラブルでお困りの方へ</p>
              <p className="text-sky-100 text-sm mb-5">無料見積もりにて、症状と費用の目安をご確認いただけます。</p>
              <a href="https://denki-koji.work/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                電気の工事屋さん公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking", label: "エアコン修理業者ランキング" },
                { href: "/ranking/fast", label: "対応が早い修理業者" },
                { href: "/cost/price-index", label: "修理業者の料金を横断比較（料金インデックス）" },
                { href: "/cost/repair-price", label: "エアコン修理の料金相場" },
                { href: "/company/denki110", label: "電気工事110番（DENKI110）の評判" },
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
