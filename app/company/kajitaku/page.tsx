import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "カジタク(イオン)の口コミ・評判｜料金・対応エリアを調査【2026年最新】",
  description:
    "イオングループのエアコンクリーニング「カジタク」の口コミ・評判をまとめています。みん評の口コミ全件から読み取れる好評・不満の傾向、料金プラン、対応エリアや保証、メリット・ご利用前の注意点を中立的な立場でご説明します。",
  alternates: { canonical: "/company/kajitaku" },
};

const UPDATED = "2026年12月29日";

const toc = [
  { id: "summary", label: "カジタクとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の傾向" },
  { id: "bad", label: "ご利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "カジタクはエアコン修理もしてくれますか？",
    a: "カジタクはエアコンクリーニング(分解洗浄)を中心としたハウスクリーニングのサービスです。故障の修理ではなく、内部のカビ・ホコリ・汚れを洗い流し、ニオイや効きの改善を目的とするサービスである点にご注意ください。故障の場合は、修理業者やメーカーへご相談ください。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "公式の対象エリア表では、エアコンクリーニングの対象は44都道府県の対象市区町村で、福井・長崎・大分は掲載されていません（山形県は山形市・米沢市が対象）。多くの県は掲載された市区町村のみが対象です（沖縄県は那覇市など対象市町村あり）（2026年10月24日・公式確認）。郵便番号で対象エリアかを確認できるため、お申し込み時に対応可否と空き状況をご確認ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイト(2026年12月29日確認・税込)では、壁掛けタイプのライト10,780円、スタンダード14,300円(お掃除機能付き25,080円)、プレミアム25,300円(お掃除機能付き36,080円)の3プランが案内されています。ライトは本体の分解洗浄をしないプランです。スタンダードは2台以上の注文で1台あたり11,550円(お掃除機能付き18,900円)になり、全プランに約1年間の防カビ抗菌コートが無料で施工されるとされています。料金は時期により変わるため、お申し込み時にご確認ください。",
  },
  {
    q: "保証はありますか？",
    a: "カジタクはイオングループの関連会社が運営しており、品質に対して7日以内なら再施工の保証があると案内されています。万一の場合の補償についても用意されています。詳細はお申し込み時にご確認ください。",
  },
  {
    q: "対応できないエアコンはありますか？",
    a: "壁掛け型のプラン（ライト・スタンダード・プレミアム）は、壁掛け型の通常エアコンとお掃除機能付きモデルが対象で、天井埋め込み・業務用・床置き・ウィンドウ型などは対象外です。天井埋め込み型は別のサービス（30,800円/台・東京23区・大阪市・名古屋市が対象）として案内されています（2026年10月24日・公式確認）。お持ちの機種が対象かどうか、お申し込み前にご確認ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "カジタク(イオン)の口コミ・評判｜料金・対応エリアを調査【2026年最新】",
  datePublished: "2026-06-28",
  dateModified: "2026-12-29",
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
          { name: "カジタクの口コミ・評判", href: "/company/kajitaku" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            カジタク(イオン)の口コミ・評判
            <br className="hidden md:block" />
            料金・対応エリアを調査【2026年最新】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-29">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="kajitaku" name="カジタク" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            大手が運営し、Webで申し込めるエアコンクリーニングを探す際の候補の一つが、イオングループの
            <strong className="font-semibold text-slate-900">カジタク</strong>
            です。本記事では、イオングループが運営するカジタクについて、みん評の口コミ46件（全件）から読み取れる好評・不満の傾向、料金プラン、対応エリアや保証、メリット・注意点を中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※カジタクは故障の「修理」ではなく、内部を分解洗浄する「エアコンクリーニング」のサービスです。本記事の口コミ・評判は、みん評で公開されている口コミを全件読んで傾向を要約したもので、原文の転載は行っていません。料金や対応内容は時期・地域により変わるため、最新の情報はお申し込み時にご確認ください(調査時点：2026年7月)。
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">カジタクとは</h2>
            <p className="leading-8 text-slate-700">
              カジタクは、イオングループ傘下のアクティアが運営するハウスクリーニング・宅配クリーニング・家事代行のサービスです。エアコンクリーニングでは、ライト・スタンダード・プレミアムの3プランを用意し、Webから料金を確認して申し込める点が特徴です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              全プランに約1年間の防カビ抗菌コートが無料で施工され、品質に対する再施工保証(7日以内)も用意されています。イオングループの信頼性と、料金が事前にわかる明確さを重視する方に適したサービスです。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "カジタク(KAJITAKU)"],
                    ["運営", "イオングループ(アクティア株式会社)"],
                    ["サービス内容", "エアコンクリーニング／ハウスクリーニング／宅配クリーニング／家事代行 等"],
                    ["対応エリア", "44都道府県の対象市区町村（福井・長崎・大分は掲載なし。郵便番号で要確認）（2026年10月24日・公式確認）"],
                    ["対象エアコン", "壁掛け型(通常・お掃除機能付き)。天井埋め込み型は別サービス(30,800円/台・東京23区・大阪市・名古屋市)。業務用・床置き・ウィンドウ型は対象外"],
                    ["保証", "7日以内の再施工保証(公称)／防カビ抗菌コート無料"],
                    ["申し込み", "Webで完結・料金は事前に確認可"],
                    ["公式サイト", "www.kajitaku.com"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式サイトの掲載情報。料金・保証内容は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作を控え、確認できた<strong className="font-semibold">傾向の要約</strong>のみを掲載しています。カジタクについては、2026年11月12日にみん評のエアコンクリーニングの口コミ46件をすべて確認しました。満足度の内訳は、★5が3件・★4が3件・★3が2件・★2が3件・★1が28件・無評価が7件で、低い評価が多数を占めています。以前掲載していた好評の傾向のうち、今回の46件で確認できなかったもの（料金が事前にわかる点・防カビ仕上げを評価する内容など）は削除しました。
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">好評の傾向（★4〜5の6件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>時間どおりに到着し、作業が手際よく進んだという内容</li>
                  <li>作業前の確認・説明や作業中の対応が丁寧だったという内容</li>
                  <li>カビやほこりが取れ、においがなくなったという内容</li>
                  <li>ネットで空きを確認して予約まで完了できる点が便利だったという内容</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
                <h3 className="font-bold text-amber-800 mb-3">不満の傾向（★1〜2・無評価の38件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>電話がつながりにくい、折り返しの連絡が来ないなど、予約・日程調整の窓口に関する内容（最も多い）</li>
                  <li>予約が数週間〜数か月先になる、当日に延期・キャンセルされたという内容</li>
                  <li>料金を先に支払う仕組みで、キャンセルや返金の扱いに困ったという内容</li>
                  <li>担当者によって作業の丁寧さに差があり、カビやにおいが残ったという内容</li>
                  <li>清掃後に部品の破損や不具合が起きたとする内容</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">※確認日：2026年11月12日（みん評のエアコンクリーニングの口コミ46件・2017年〜2026年の投稿）。評価は時期・担当スタッフ・地域により異なります。上記は口コミ原文の転載ではなく、当サイトが全件を読んで分類した傾向の要約です。好評の口コミの中にも「日程を決める電話はつながりにくい」とする記載がありました。</p>
            <p className="mt-2 text-xs text-slate-500">出典：<a href="https://minhyo.jp/kajitaku/tags/aircon" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">みん評「カジタク エアコンクリーニングの口コミ・評判」</a>（平均2.96・46件・2026年11月12日取得）。みん評は低い評価の投稿が多くなりやすいと同サイト自身が注記しています。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              みん評では低い評価が多数を占めており、利用者の多い大手サービスという性質上、
              <strong className="font-semibold">繁忙期は予約が取りにくく、スタッフによって感じ方に差が出る場合がある</strong>
              点にご留意ください。お申し込み時には、以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>夏場や年末の繁忙期は予約が集中し、希望日時に予約できない場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>担当スタッフによって、作業の丁寧さの受け止め方に差が生じる場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>故障の「修理」ではなくクリーニングのサービスのため、目的に合うかをご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>お持ちの機種が対象か(壁掛け型のプランは天井埋め込み・業務用などが対象外。天井埋め込み型は別サービスで対象地域が限られます)を、お申し込み前にご確認ください。</li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>イオングループが運営しています。</li>
                  <li>Webで申し込みができ、料金を事前に確認できます。</li>
                  <li>7日以内の再施工保証があり、防カビ抗菌コートは無料です（公称）。</li>
                  <li>3つのプランから内容を選べます。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>繁忙期は予約が取りにくくなる場合があります。</li>
                  <li>対象機種は壁掛け型が中心です（対象外の機種があります）。</li>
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
                  <li>大手・イオングループが運営するサービスを選びたい方</li>
                  <li>Webで申し込み、料金を事前に把握したい方</li>
                  <li>壁掛け型エアコンのニオイ・効きを洗浄で改善したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>業務用・床置きなど対象外の機種や、天井埋め込み型を対象地域外で頼みたい方</li>
                  <li>清掃ではなく、故障の修理を頼みたい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              カジタクの公式サイトでは、エアコンクリーニングの料金が以下の3プランで案内されています(壁掛けタイプ・税込・2026年12月29日確認)。以前掲載されていた期間限定の割引価格(ライト9,700円・スタンダード11,880円など)は、確認日時点の公式ページには表示されていません。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["ライト", "10,780円(外側・フィルター・室外機清掃)"],
                    ["スタンダード", "14,300円・お掃除機能付き25,080円(本体内部を高圧洗浄)"],
                    ["プレミアム", "25,300円・お掃除機能付き36,080円(ファインバブル洗浄・ドレンホース洗浄ほか)"],
                    ["2台以上", "スタンダードは1台あたり11,550円・お掃除機能付き18,900円(5台以上は別途問い合わせ)"],
                    ["防カビ抗菌コート", "全プラン無料(約1年間・公称)"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/2 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              公式サイトでは、毎月19日・20日・29日・30日の「お客さま感謝デー」に、注文画面でクーポンコード「thanksday5」を入力すると対象サービスが5％OFFになると案内しています（2026年12月29日確認）。スタンダード14,300円の場合は、当サイトの計算で13,585円です。対象はカジタクのオンラインショップでの注文で、イオン等の店舗では使えません。天井埋め込み型のエアコンクリーニングは対象外で、ほかのクーポンとの併用もできません。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              割引やキャンペーンは時期によって変わります。台数やプランによって総額が変わるため、お申し込み時に最新の料金と総額をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は公式サイト掲載の目安です。最新の金額はお申し込み時にご確認ください。</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["Webでの申し込み", "プランを選び、機種や台数を入力します。料金は事前に確認できます。"],
                ["日程の調整", "都合の良い日時を調整します。対応エリア・空き状況を確認します。"],
                ["訪問・養生", "スタッフが訪問し、周囲を養生します。"],
                ["分解洗浄", "プランに応じて内部を高圧洗浄します。防カビ抗菌コートを施工します。"],
                ["動作確認・支払い", "仕上がりと動作を確認し、支払いを行って完了です。"],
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
              カジタクは、イオングループによる運営と、Webで料金を確認して申し込める明確さを強みとするエアコンクリーニングのサービスです。みん評の口コミ46件では低い評価が多数を占め、電話のつながりにくさや日程調整への不満が最も多く見られます。好評の口コミでは、時間どおりの到着や丁寧な説明・仕上がりが評価されています。あわせて、対象機種の制限、故障の修理ではなくクリーニングである点にご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金はプラン・台数により異なります。お申し込み時に総額と対象機種・作業範囲を確認したうえで依頼することをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">ご利用前に、公式サイトにて最新の料金プランをご確認ください。</p>
              <a href="https://www.kajitaku.com/house-cleaning/airconditioner/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                カジタク公式サイトを見る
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
