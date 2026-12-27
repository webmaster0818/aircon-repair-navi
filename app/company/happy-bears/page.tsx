import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "ベアーズ（ハッピーベアーズ）のエアコンクリーニングの口コミ・評判｜料金・オプション・対応エリアを調査【2026年12月】",
  description:
    "ベアーズ（公式サイト happy-bears.com・通称ハッピーベアーズ）のエアコンクリーニングの口コミ34件の傾向、料金14,190円〜とオプション4種、作業時間、対応39都道府県、キャンセル規定と対応できない機種を公式で確認してまとめています。",
  alternates: { canonical: "/company/happy-bears" },
};

const UPDATED = "2026年12月27日";

const toc = [
  { id: "summary", label: "ベアーズとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の傾向" },
  { id: "bad", label: "ご利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "conditions", label: "依頼前に確認したい条件" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "ベアーズはエアコン修理もしてくれますか？",
    a: "ベアーズはエアコンクリーニング(分解洗浄)を中心としたハウスクリーニングのサービスです。故障の修理ではなく、内部のカビ・ホコリ・汚れを洗い流し、ニオイや効きの改善を目的とするサービスである点にご注意ください。故障の場合は、修理業者やメーカーへご相談ください。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "公式のエアコンクリーニングのページの「サービス提供エリア」に掲載されているのは39都道府県（一部地域）です。青森・岩手・秋田・新潟・富山・石川・福井・岡山は掲載されていません（2026年11月24日・公式で再確認）。公式トップページの説明文には「全国5大都市を中心にサービスエリアを全国に拡大中」とあります。地域によって対応状況が変わるため、お申し込み時に対応可否と空き状況をご確認ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトでは、家庭用壁掛けエアコンの通常タイプが14,190円（税込）、お掃除機能付きが21,780円と案内されています（2026年10月15日・公式確認、11月24日に再確認し変更なし）。台数やオプションによって総額は変わります。作業時間の目安は、通常タイプが約120分、お掃除機能付きが約180分と案内されています（2026年11月24日・公式確認）。正確な金額は公式サイトまたはお申し込み時にご確認ください。",
  },
  {
    q: "受付時間と連絡先を教えてください。",
    a: "公式サイトでは受付時間を9:00〜18:00(年中無休)、電話番号を0120-552-445と案内しています。サービス終了後30分以内のフォローコール対応や手直し保証も掲げられています。",
  },
  {
    q: "どのような支払い方法がありますか？",
    a: "公式サイトでは、クレジットカードの事前登録による決済や、後払い決済(コンビニ・銀行振込・郵便局など)が案内されています。詳細はお申し込み時にご確認ください。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "公式サイトでは、日程の変更・キャンセルはサービス実施日の前日12時までに連絡するよう案内されています。12時以降に連絡した場合は、サービス料金の100％のキャンセル料がかかると記載されています（2026年12月27日・公式確認）。",
  },
  {
    q: "クリーニングを頼めないエアコンはありますか？",
    a: "公式サイトでは、床置きタイプとウィンドウ（窓用）タイプには対応していないと案内されています。また、富士通 ノクリアXシリーズ、シャープ Airestシリーズ、三菱電機 FZシリーズの3機種は、お掃除機能の有無にかかわらずお掃除機能付きの料金（21,780円）での案内です。お掃除機能付きは上部と左右に5cmほどの空間が必要で、足りない場合は作業を断られることがあります（2026年12月27日・公式確認）。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "ベアーズ（ハッピーベアーズ）のエアコンクリーニングの口コミ・評判｜料金・オプション・対応エリアを調査【2026年12月】",
  datePublished: "2026-06-28",
  dateModified: "2026-12-27",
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
          { name: "ベアーズの口コミ・評判", href: "/company/happy-bears" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            ベアーズ（ハッピーベアーズ）のエアコンクリーニングの口コミ・評判
            <br className="hidden md:block" />
            料金・オプション・対応エリアを調査【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-27">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="happy-bears" name="ベアーズ" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            家事代行でも知られる大手で、研修を受けたスタッフがエアコンクリーニングを行うサービスとして候補の一つになるのが
            <strong className="font-semibold text-slate-900">ベアーズ（ハッピーベアーズ）</strong>
            です。本記事では、39都道府県の一部地域でサービスを提供するベアーズについて、みん評に投稿されたエアコンクリーニングの口コミ34件の内訳と傾向、料金の目安、対応エリアや受付体制、メリット・注意点を中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※ベアーズは故障の「修理」ではなく、内部を分解洗浄する「エアコンクリーニング」のサービスです。本記事の口コミに関する記載は、2026年11月13日にみん評のエアコンクリーニングの口コミ34件をすべて読み、当サイトが分類した傾向の要約です。料金や対応内容は時期・地域により変わるため、最新の情報はお申し込み時にご確認ください。
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            ※「ハッピーベアーズ」は、ベアーズの公式サイトのアドレス（www.happy-bears.com）に由来し、検索で使われることのある呼び名で、サービスの運営会社は株式会社ベアーズです（公式サイトの表記を2026年11月24日に確認）。「ハッピーデンキ」「ハッピークリーン」など、名前の似た別の事業者とは関係ありません。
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ベアーズとは</h2>
            <p className="leading-8 text-slate-700">
              ベアーズは、株式会社ベアーズが運営する家事代行・ハウスクリーニングのサービスです。エアコンクリーニングでは、研修を受けたスタッフが内部を分解し、高圧洗浄でカビ・ホコリ・ダニを除去します。作業時間の目安は、壁掛けの通常タイプで約120分、お掃除機能付きで約180分と案内されています（2026年11月24日・公式確認）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              累計サービス実績は250万件超を公表しており、サービス終了後30分以内のフォローコールや手直し保証など、アフター対応の体制を掲げている点が特徴です。大手の実績を重視する方に適したサービスです。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "ベアーズ(Happy Bears)"],
                    ["運営会社", "株式会社ベアーズ"],
                    ["サービス内容", "エアコンクリーニング／ハウスクリーニング／家事代行 等"],
                    ["対応エリア", "39都道府県の一部地域（エアコンクリーニングのサービス提供エリア。青森・岩手・秋田・新潟・富山・石川・福井・岡山は掲載なし）（2026年11月24日・公式で再確認）"],
                    ["受付時間", "9:00〜18:00(年中無休)"],
                    ["施工内容", "分解洗浄による高圧洗浄／研修を受けたスタッフが対応"],
                    ["アフター", "終了後30分以内のフォローコール／手直し保証(公称)"],
                    ["支払い方法", "クレジットカード事前登録／後払い決済(コンビニ・銀行振込・郵便局など)"],
                    ["電話番号", "0120-552-445(公式記載)"],
                    ["公式サイト", "www.happy-bears.com"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式サイトの掲載情報。受付時間や料金は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作を控え、確認できた<strong className="font-semibold">傾向の要約</strong>のみを掲載しています。ベアーズについては、2026年11月13日にみん評のエアコンクリーニングの口コミ34件をすべて確認しました。満足度の内訳は、★5が1件・★2が3件・★1が22件・無評価が8件で、低い評価が大半を占めています。以前掲載していた好評の傾向のうち、今回の34件で確認できなかったもの（作業前後の写真を使った説明・フォローコールを評価する内容・日程調整の円滑さ）は削除しました。
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">好評の傾向（★5の1件・無評価の好評1件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>分解して油汚れまで落としてもらえ、作業が丁寧だったという内容</li>
                  <li>嫌なにおいがしなくなり、作業員が親切だったという内容</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
                <h3 className="font-bold text-amber-800 mb-3">不満の傾向（★1〜2・無評価の32件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>清掃中・清掃後にエアコンの部品破損、エラー、水漏れ、漏電が起きたとする内容（最も多い）</li>
                  <li>予約の取り違え、前日のキャンセル、時間になっても来ないなど、予約・日程に関する内容</li>
                  <li>電話の折り返しがない、メールで対応してもらえないなど、窓口の対応に関する内容</li>
                  <li>見積もり時に伝えた条件と異なる金額を当日請求されたという内容</li>
                  <li>養生や後片付けが不十分で、壁・床が濡れたままだったという内容</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">※確認日：2026年11月13日（みん評のエアコンクリーニングの口コミ34件・2017年〜2026年の投稿）。評価は時期・担当スタッフ・地域により異なります。上記は口コミ原文の転載ではなく、当サイトが全件を読んで分類した傾向の要約です。不満の口コミの中にも「作業員の接客は良かった」「洗浄はきちんとしてくれた」とする記載がありました。</p>
            <p className="mt-2 text-xs text-slate-500">出典：<a href="https://minhyo.jp/bears/tags/aircon" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">みん評「ベアーズ エアコンクリーニングの口コミ・評判」</a>（平均2.86・34件・2026年11月13日取得）。みん評は低い評価の投稿が多くなりやすいと同サイト自身が注記しています。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              みん評のエアコンクリーニングの口コミ34件では低い評価が大半を占めており、多くのスタッフが対応するサービスという性質上、
              <strong className="font-semibold">担当スタッフや時期によって対応・予約状況に差が生じる場合がある</strong>
              点にご留意ください。お申し込み時には、以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>繁忙期(夏前など)は予約が取りにくく、日程調整に時間がかかる場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>担当スタッフによって、作業や接客の受け止め方に差が生じる場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>故障の「修理」ではなくクリーニングのサービスのため、目的に合うかをご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>料金は機種・台数・オプションにより異なるため、お申し込み時に総額をご確認ください。</li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>累計250万件超の実績がある大手企業が運営しています。</li>
                  <li>研修を受けたスタッフが分解洗浄を行います。</li>
                  <li>作業終了後30分以内のフォローコールと、手直し保証があります（公称）。</li>
                  <li>後払い決済など、支払い方法を選べます。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリアは39都道府県の一部地域で、掲載のない県もあります。</li>
                  <li>繁忙期は予約が取りにくくなる場合があります。</li>
                  <li>担当スタッフにより、対応に差が生じる場合があります。</li>
                  <li>故障修理ではなく、クリーニングのサービスです。</li>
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
                  <li>実績の多い大手に依頼したい方</li>
                  <li>アフターのフォローや手直し保証を重視したい方</li>
                  <li>ニオイや効きの悪さを内部洗浄で改善したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>当日中の訪問を最優先したい方(繁忙期は日程調整に時間がかかります)</li>
                  <li>清掃ではなく、故障の修理を頼みたい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              ベアーズのエアコンクリーニングの料金は、公式サイトで家庭用壁掛けエアコンの通常タイプが14,190円（税込）、お掃除機能付きが21,780円と案内されています（2026年10月15日・公式確認、11月24日と12月27日に再確認し変更なし）。作業時間の目安は通常タイプが約120分、お掃除機能付きが約180分です（料金表の表示。同じページのよくある質問では「1台あたり1時間〜」「1.5時間〜」と案内されています）。
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <caption className="text-left text-xs text-slate-500 mb-2">ベアーズ公式のエアコンクリーニングのオプション料金（税込・2026年12月27日確認）</caption>
                <thead className="bg-slate-50"><tr><th className="border border-slate-200 px-3 py-2 text-left">オプション</th><th className="border border-slate-200 px-3 py-2 text-left">料金</th><th className="border border-slate-200 px-3 py-2 text-left">公式の説明の要点</th></tr></thead>
                <tbody>
                  <tr><td className="border border-slate-200 px-3 py-2">室外機</td><td className="border border-slate-200 px-3 py-2">+5,500円</td><td className="border border-slate-200 px-3 py-2">砂埃などの目詰まりを清掃し、効きと消費電力の改善を図る</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">汚れ防止コーティング</td><td className="border border-slate-200 px-3 py-2">+2,200円</td><td className="border border-slate-200 px-3 py-2">熱交換器に抗菌効果のあるコーティング剤を塗布</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">防カビコーティング</td><td className="border border-slate-200 px-3 py-2">+5,500円</td><td className="border border-slate-200 px-3 py-2">熱交換器に防菌・防カビ効果のあるコーティング剤を塗布</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">ダクトキャップ</td><td className="border border-slate-200 px-3 py-2">+1,100円</td><td className="border border-slate-200 px-3 py-2">排水ホース（ドレンホース）の先にキャップを付け、害虫の侵入を防ぐ</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              公式の料金表をもとにした計算例として、通常タイプ1台に室外機と防カビコーティングを付けると、14,190円＋5,500円＋5,500円＝25,190円（税込）になります。駐車場がない住宅では、有料駐車場の料金の一部（1,018円〜2,037円）を負担する旨も公式に記載されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              お掃除機能付きは作業内容が変わり料金も上がるため、お持ちの機種を伝えたうえで、お申し込み時に最新の料金と総額をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は2026年12月27日時点の公式サイト（www.happy-bears.com/houseclean/aircon/）の表示です。変更される場合があるため、最新の金額は公式サイト・お申し込み時にご確認ください。</p>
          </section>

          <section id="conditions" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼前に確認したい条件（キャンセル・対応できない機種）</h2>
            <p className="leading-8 text-slate-700">
              ベアーズ公式のエアコンクリーニングのページには、料金表の下に「ご利用にあたって」として利用条件が記載されています。当サイトで2026年12月27日に確認した内容のうち、総額や依頼の可否に関わるものを次の表にまとめました。
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-slate-200">
                <caption className="text-left text-xs text-slate-500 mb-2">ベアーズ公式に記載されている利用条件（2026年12月27日確認）</caption>
                <thead className="bg-slate-50"><tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[8rem]">項目</th><th className="border border-slate-200 px-3 py-2 text-left">公式の記載の要点</th></tr></thead>
                <tbody>
                  <tr><td className="border border-slate-200 px-3 py-2">キャンセル・日程変更</td><td className="border border-slate-200 px-3 py-2">実施日の前日12時までに連絡。12時以降はサービス料金の100％のキャンセル料</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">対応していないタイプ</td><td className="border border-slate-200 px-3 py-2">床置きタイプ・ウィンドウ（窓用）タイプ</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">お掃除機能付きの料金になる機種</td><td className="border border-slate-200 px-3 py-2">富士通 ノクリアXシリーズ（AS-X〜）、シャープ Airestシリーズ（AY-L〇〇P・AY-R〇〇P）、三菱電機 FZシリーズ（MSZ-FZ〜）。分解に特殊な技術が要るため、お掃除機能の有無にかかわらず21,780円での案内</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">設置スペース</td><td className="border border-slate-200 px-3 py-2">お掃除機能付きは本体の上部と左右に5cm（握りこぶし1つ分）ほどの空間が必要。足りない場合は作業を断ることがある</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">設置の高さ</td><td className="border border-slate-200 px-3 py-2">3m以上の場合は高所作業代が追加になる可能性がある（金額の記載はなし）</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">製造から8年以上のエアコン</td><td className="border border-slate-200 px-3 py-2">清掃が原因の不具合は純正部品ではなく代替品での保証になる場合がある。劣化の状態によっては清掃を断ることがある。清掃が原因でない不具合は保証の対象外</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">年末年始</td><td className="border border-slate-200 px-3 py-2">期間中は価格が変動する場合がある（期間と金額の記載はなし）</td></tr>
                  <tr><td className="border border-slate-200 px-3 py-2">法人会員・福利厚生</td><td className="border border-slate-200 px-3 py-2">勤務先が福利厚生代行サービスを利用している場合や、ベアーズの法人会員企業の場合は優待価格が適用される</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              口コミの節で触れたとおり、みん評では予約・日程に関する不満や清掃後の不具合の声が見られます。キャンセル料が前日12時を境に100％になる点と、製造から8年以上の機種では保証の扱いが変わる点は、申し込み前に把握しておくと安心です。お持ちのエアコンが上の3機種に当たるかどうかは、室内機の側面などに貼られた型番で確認できます。
            </p>
            <p className="mt-3 text-xs text-slate-400">※出典：ベアーズ公式「エアコンクリーニング」ページ（www.happy-bears.com/houseclean/aircon/）の「ご利用にあたって」「特殊機種・対応不可エアコンについて」など。2026年12月27日時点の表示です。</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webでの相談", "機種や台数、汚れの状況を伝えます。受付は9:00〜18:00(年中無休)です。"],
                ["日程の調整", "希望日を伝えると、折り返しの連絡で日程を調整します。"],
                ["訪問・養生", "研修を受けたスタッフが訪問し、周囲を養生します。"],
                ["分解洗浄", "エアコンを分解し、高圧洗浄で内部のカビ・ホコリを洗い流します。"],
                ["動作確認・フォロー", "仕上がりと動作を確認し、終了後にフォローコールがあります。"],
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
              ベアーズは、家事代行・ハウスクリーニングで実績の多い大手のエアコンクリーニングサービスです。みん評のエアコンクリーニングの口コミ34件（2026年11月13日確認）では、丁寧な分解洗浄を評価する声が2件ある一方、清掃後の不具合や予約・窓口の対応に関する不満が大半を占めています。依頼する際は、作業後に冷暖房・お掃除機能まで動作を確認すること、見積もり時に機種（お掃除機能の有無）と駐車場の条件を伝えて総額を確認することをおすすめします。故障の修理ではなくクリーニングのサービスである点にもご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金は機種・台数・オプションにより異なります。お申し込み時に総額と作業範囲を確認したうえで依頼することをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">ご利用前に、公式サイトにて最新の料金をご確認ください。</p>
              <a href="https://www.happy-bears.com/houseclean/aircon/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                ベアーズ公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/company/osouji-honpo", label: "おそうじ本舗の口コミ・評判" },
                { href: "/company/osouji-kakumei", label: "おそうじ革命の口コミ・評判" },
                { href: "/company/duskin-servicemaster", label: "ダスキンの口コミ・評判" },
                { href: "/company/house-cleaning-110", label: "ハウスクリーニング110番の口コミ・評判" },
                { href: "/ranking", label: "エアコン修理業者ランキング" },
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
