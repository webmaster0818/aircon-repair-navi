import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";
import { StickyCta, MiniCta } from "@/app/components/AffCta";
import FelmatBanner from "@/app/components/FelmatBanner";

export const metadata: Metadata = {
  title:
    "エアコントラブルセンターの評判｜口コミ・料金の調査結果【2026年12月】",
  description:
    "エアコントラブルセンター（運営: 株式会社Composure）の口コミ傾向・料金の仕組みを公式ページで確認しました（2026年12月13日）。出張費・見積もり・施工前キャンセルは無料で、料金は修理8,800円〜などの最低料金が公式に掲載され、最終金額は現地見積もりで決まります。加盟店を手配する紹介型です。",
  alternates: { canonical: "/company/aircon-trouble-center" },
};

const UPDATED = "2026年12月25日";

const toc = [
  { id: "summary", label: "エアコントラブルセンターとは" },
  { id: "review-summary", label: "口コミ総評" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の傾向" },
  { id: "bad", label: "制限条件・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の仕組み" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "flow-detail", label: "流れの詳細と所要時間の目安" },
  { id: "menu-scope", label: "症状・メニュー別の対応範囲" },
  { id: "payment", label: "支払い方法・キャンセル規定" },
  { id: "checklist", label: "見積もりで確認すべきチェックポイント" },
  { id: "confusion", label: "同名・類似業者との混同に注意" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "エアコントラブルセンターの出張費・見積もりは無料ですか？",
    a: "はい。公式サイトのよくある質問に「出張料・見積もり料金はいただいておりません」「施行依頼前のキャンセル料金は掛かりません」と明記されています（2026年10月23日確認）。ただし無料なのは相談・見積もりまでで、実際に施工に至った場合は作業料金（公式のサービス一覧では修理8,800円〜）が発生します。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "公式サイトのサービス一覧（画像）には、エアコン修理として修理8,800円〜・故障原因特定診断料8,800円〜・ガスチャージ（R22）8,800円〜・ガスチャージ（R410A）17,600円〜・水漏れ修理8,800円〜・高所作業員3,300円〜（設置環境に応じて発生）の最低料金が掲載されています。クリーニングは16,200円〜（お掃除機能付き21,600円〜）、新規取付は65,000円〜です（2026年12月13日確認）。いずれも「〜」付きの最低料金で、最終的な金額は現地見積もりで決まるため、必ず現地見積もりで総額を確認してください。相場の目安は当サイトの料金調査（/cost/price-index/）が参考になります。",
  },
  {
    q: "誰が修理に来るのですか？",
    a: "運営元の株式会社Composureは、会社概要上の事業内容が「情報通信業」で、自社施工の会社ではありません（2026年10月23日確認）。公式サイトも「全国2,000社の加盟店」と明記しており、実際の施工は各地域の加盟店が行う紹介型サービスです。そのため作業品質・保証の細部は担当加盟店により異なります。",
  },
  {
    q: "保証はありますか？",
    a: "公式サイトに、保証の有無・期間・対象範囲を定めた記載はありません（2026年10月23日確認）。「もしまた故障したら全額返金する」という文言は、公式サイトの「お客様の声」に掲載された利用者の体験談の一部であり、サービスとしての保証規定ではありません。紹介型のため保証の運用は加盟店により異なる可能性があり、期間と範囲は依頼前に必ず確認してください。",
  },
  {
    q: "依頼から訪問まで、どのくらいの時間がかかりますか？",
    a: "公称は最短30分〜1時間です。ただし公式も「加盟スタッフの作業スケジュールや遠方の場合は時間が変動する」旨を注記しており、真夏・真冬の繁忙期や夜間は到着が遅れることがあります。急ぎの場合は、受付時に到着目安をご確認ください。",
  },
  {
    q: "支払い方法は何が使えますか？",
    a: "公式サイトではVISA・マスター・JCBのクレジットカード、銀行振込、現金に対応と記載されています。カード払いを希望される場合は、加盟店により可否が異なる可能性があるため、受付時にお伝えください。",
  },
  {
    q: "修理以外（取り付け・クリーニング）も依頼できますか？",
    a: "はい。公式サイトの対応メニューには、エアコン修理（水漏れ・ガスチャージ・故障修理・室外機の故障対応）のほか、エアコン取り付け・エアコン新規購入・エアコンクリーニングが掲載されています（2026年12月25日確認）。公式のサービス一覧の最低料金は、クリーニング16,200円〜（お掃除機能付き21,600円〜・分解清掃費は要見積もり）、新規取付65,000円〜です。新規購入は提携先の紹介と案内されています。作業範囲の詳細は記載がないため、内容と総額は見積もり時に確認してください。",
  },
  {
    q: "法人でも利用できますか？後日請求払いは可能ですか？",
    a: "公式FAQに、法人の後日請求払いは「対応可能。ただし加盟店により出来かねる場合もあるため、受付時にその旨を申し付けてほしい」旨が記載されています（2026年10月23日確認）。法人利用で請求書払いを希望される場合は、受付の時点で必ずお伝えください。",
  },
  {
    q: "割引やクーポンはありますか？",
    a: "公式サイトにWEB限定クーポン1,000円OFFの表示があります（2026年10月23日確認）。ただし適用条件・併用可否の詳細は記載されていないため、受付時に適用の可否を確認し、見積書に反映されているかもあわせて確認することをおすすめします。",
  },
  {
    q: "作業前に署名する書類はありますか？",
    a: "公式サイトには「事前作業承諾書の署名（サイン）を義務付けており、承諾後の作業になっている」と記載されています（2026年10月23日確認）。承諾書は施工依頼の意思表示にあたるため、署名前に総額・保証・キャンセル条件を確認し、控えまたはスマートフォンの写真を保管してください。",
  },
  {
    q: "エアコントラブルバスターズとエアコントラブルセンターは同じ会社ですか？",
    a: "別のサービスです。エアコントラブルセンターは株式会社Composure（東京都新宿区）運営・公式ドメイン aircon-troubleone.com・電話050-5369-1348、エアコントラブルバスターズは公式ドメイン aircon-troublebusters.com・所在地 横浜市神奈川区金港町・電話0120-539-588です（2026年10月31日確認）。エアコントラブルバスターズの公式サイトに記載されている料金関連の情報は「見積もり無料」「見積もり後のキャンセル料無料」「連絡なしのキャンセルは基本料金のみ請求」で、基本料金の金額は記載されていません。口コミを調べる際は、公式ドメインと電話番号でどちらのサービスかを確認してください。",
  },
  {
    q: "見積もり後・施工依頼後のキャンセルはできますか？",
    a: "無料と明記されているのは「施工依頼前のキャンセル」までです。施工依頼後（承諾書への署名後）や作業開始後のキャンセル規定は公式に記載がありません（2026年10月23日確認）。依頼を確定する前に、キャンセル費用が発生する条件を担当加盟店にご確認ください。",
  },
  {
    q: "口コミの件数や評価はどこで確認できますか？",
    a: "件数と評点が表示されている掲載先として、EPARKくらしのレスキューの掲載ページがあります（総合評価4.41・お客さまの声114件と表示、2026年11月20日確認）。本文を読める27件を当サイトで分類したところ、総合評価4以上が15件（対応の早さ・説明の丁寧さへの評価が中心）、2.2以下が8件（ガス補充などの総額が高い、診断費や診断内容への不満が中心）でした。評価は担当する加盟店によって分かれているため、作業前の総額見積もりと診断費の有無をご確認ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "エアコントラブルセンターの評判｜口コミ・料金の調査結果【2026年12月】",
  datePublished: "2026-06-10",
  dateModified: "2026-12-25",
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
          { name: "エアコントラブルセンターの口コミ・評判", href: "/company/aircon-trouble-center" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコントラブルセンターの評判
            <br className="hidden md:block" />
            口コミ・料金の調査結果【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-25">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="aircon-trouble-center" name="エアコントラブルセンター" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンが急に効かなくなった場合や、水漏れ・異音が発生した場合には、迅速に対応できる修理サービスが求められます。
            本記事では、24時間受付・全国対応を掲げるエアコン修理受付サービス
            <strong className="font-semibold text-slate-900">エアコントラブルセンター</strong>
            について、当サイトが公式ページを直接確認した事実（2026年7月11日調査・10月23日再確認）をもとに、料金の仕組み・口コミの傾向・依頼前に確認すべき点を、中立的な立場でまとめています。
          </p>

          <div className="mt-6 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-6">
            <p className="font-bold text-slate-900 mb-3">本記事の要点</p>
            <ul className="space-y-2 text-[0.95rem] leading-7 text-slate-700">
              <li>・<strong>出張費・見積もり・施工前キャンセルは無料</strong>（公式明記）。料金は<strong>症状別の最低料金（修理8,800円〜・ガスチャージ〈R410A〉17,600円〜など）が公式に掲載</strong>されており、最終金額は現地見積もりで決まります（2026年12月13日確認）</li>
              <li>・実態は<strong>全国2,000社の加盟店を手配する紹介型サービス</strong>。運営会社（株式会社Composure）の事業内容は情報通信業で、施工は加盟店が行います。保証の規定は公式に記載がありません</li>
              <li>・夜間や急ぎで早期の訪問を希望される方に適しています。<strong>公式の料金は最低料金のため、金額を比較してから決めたい方には他社との相見積もりをおすすめします</strong>（<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査一覧</Link>）</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">※2026年10月23日に公式受付ページ（aircon-troubleone.com）で再確認した内容です。</p>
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

        <div className="max-w-3xl mx-auto px-5 mt-8">
          <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-6 text-center">
            <p className="text-base font-bold text-slate-800 mb-3">24時間受付・最短即日対応の無料相談は公式サイトで受け付けています</p>
            <a href="https://t.felmat.net/fmcl?ak=N119806.1.G1645575.X138222G" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">エアコントラブルセンター公式サイトを見る →</a>
            <p className="mt-3 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコントラブルセンターとは</h2>
            <p className="leading-8 text-slate-700">
              エアコントラブルセンターは、冷えない・水漏れ・異音・電源が入らないといったエアコントラブルの<strong className="font-semibold">受付・紹介サービス</strong>です。公式サイトに「全国2,000社の加盟店」と明記されているとおり、受付窓口が各地域の加盟店を手配し、施工は加盟店が行う仕組みです。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              24時間365日受付・最短30分〜1時間での駆けつけ（いずれも公称）をうたっており、迅速な対応を求める場合に適した窓口です。運営元は株式会社Composure（東京都新宿区）で、会社概要上の事業内容は情報通信業とされ、自社で施工を行う工事会社ではない点にご留意ください（2026年10月23日公式確認）。
            </p>

            <FelmatBanner
              slug="aircon-trouble-center"
              heading="公式サイトで詳細・料金を確認する"
              note="24時間受付・最短即日対応です。無料相談で、症状と費用の目安をご確認ください。"
            />
          </section>

          <section id="review-summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ総評（出典ベース）</h2>
            <p className="leading-8 text-slate-700">
              第三者サイトの一次口コミを再調査したところ（2026年8月1日時点）、まとめ系のレビュー紹介サイトには「対応が早い・丁寧」といった好意的な記述が見られる一方、これらは出所が明示されていないため一次評価としては扱っていません。実際に本文まで確認できた一次出典はYahoo!知恵袋の相談スレッド2件で、「電話がつながりにくく折り返しが来なかった」「支払い後に症状が再発し、請求書の記載内容に不安が残った」という否定的な声も確認できます。みん評に該当ページはなく、評点・件数が明記されたレビューサイトへの掲載も確認できませんでした。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              その後、2026年11月20日に、件数と評点が表示されている口コミとして<a href="https://rescue.epark.jp/detail/2718" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">EPARKくらしのレスキューの掲載ページ</a>を確認しました（集計は下の「EPARKくらしのレスキューの口コミ27件の集計」をご覧ください）。好意的な口コミと否定的な口コミの両方が一定数あり、評価は担当する加盟店によって分かれています。そのため、依頼時には<strong className="font-semibold">「作業前に総額見積もりを書面で残す」「請求書に事業所名・担当者名の記載を求める」</strong>の2点を必ず実施することをおすすめします。
            </p>
          </section>

          {/* 仲介型と直接依頼型の違い（中立の比較導線） */}
          <section className="scroll-mt-24">
            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-sky-900 mb-2">「紹介型」と「直接依頼型」の違い</h2>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                エアコントラブルセンターのような「紹介・マッチング型」は、全国ネットワークで近くの加盟店を素早く手配できるのが利点です。一方で、実際の作業は加盟店が行うため、料金や対応品質は担当業者によって幅があります。急ぎの修理では、業者へ直接依頼する「直接依頼型」（例：<Link href="/company/take-service" className="text-sky-600 font-bold hover:underline">テイクサービス</Link>＝24時間受付・最短即日対応を公称）と並行して見積もりを取り、条件と到着までの時間を比較して選ぶことをおすすめします。
              </p>
              <Link href="/ranking" className="inline-flex items-center gap-1 text-sky-600 font-bold hover:underline text-sm">紹介型・直接型を含む業者比較ランキングを見る →</Link>
            </div>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "エアコントラブルセンター"],
                    ["運営会社", "株式会社Composure（東京都新宿区高田馬場2-17-3 東京三協信用金庫本店ビル8階／2023年4月28日設立／資本金500万円）"],
                    ["業態", "加盟店紹介型（運営会社の事業内容は情報通信業。施工は全国2,000社の加盟店が実施）"],
                    ["許認可の表示", "公式サイト・運営会社の会社概要に建設業許可・電気工事業登録等の記載なし（施工する加盟店の許認可も非開示・2026年10月23日確認）"],
                    ["対応エリア", "全国（2,000社の加盟店・公称。地域により対応スピードが異なる）"],
                    ["受付時間", "24時間365日（公称。訪問時間は地域・加盟店の状況により変動）"],
                    ["対応スピード", "最短30分〜1時間で駆けつけ（公称）"],
                    ["実績", "年間実績34,000件（公称。集計期間・定義の記載なし）"],
                    ["保証", "公式に保証規定の記載なし（「全額返金」の文言は「お客様の声」の体験談内のみ）"],
                    ["支払い方法", "VISA・マスター・JCB／銀行振込／現金（加盟店により可否が異なる場合あり）"],
                    ["連絡先", "電話 050-5369-1348（公式サイト掲載）"],
                    ["公式サイト", "aircon-troubleone.com"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式受付ページ（aircon-troubleone.com）および運営会社の会社概要（composure.jp/company/）の掲載情報（2026年10月23日確認）。受付時間や対応エリアは変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは口コミ本文の転載・創作を行わず、複数のレビュー紹介サイトで確認できた<strong className="font-semibold">傾向の要約</strong>のみを掲載しています（2026年7月調査）。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">好意的な声の傾向</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>・連絡から訪問までが早かったという評価（24時間受付・最短対応への評価）</li>
                  <li>・料金の説明が明確で、追加料金がなかったという声</li>
                  <li>・電話対応や訪問スタッフの接客が丁寧だったという声</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-6">
                <h3 className="font-bold text-orange-800 mb-3">否定的な声の傾向</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>・加盟店によって対応品質にばらつきがあるという指摘</li>
                  <li>・繁忙期は対応が遅れることがあるという指摘</li>
                  <li>・作業中に追加料金が発生した、深夜・休日は割増だったという指摘</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">※複数のレビュー紹介サイト（Stay&不動産、ハウスケアラボ、楽ちんおそうじ術ほか）に掲載された内容の傾向を当サイトで整理したものです。個別の体験を保証するものではありません。紹介型サービスのため、実際の作業品質は担当する加盟店により差が出る点は構造的な特徴です。</p>
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-bold text-slate-700 text-sm mb-2">参照元（本文を直接確認できた一次出典・2026年8月1日確認）</p>
              <ul className="space-y-2 text-[0.9rem] leading-7 text-slate-600">
                <li>
                  ・参照元: <a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13323742728" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">Yahoo!知恵袋（該当スレッド・2025年12月投稿）</a>
                  ——「口コミが良かったので電話したが、自動音声が途中で切れて折り返しが来ない」という相談。回答には「メーカーや購入店への依頼を優先すべき」という助言が寄せられ、質問者は最終的にメーカー修理を利用したと報告しています
                </li>
                <li>
                  ・参照元: <a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q11302361246" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">Yahoo!知恵袋（該当スレッド・2024年8月投稿）</a>
                  ——「6万円を支払ったが夜には症状が再発した。請求書に事業所名・氏名の記載がなかった」という相談。回答には「消費者センターへ相談を」という助言が寄せられています
                </li>
              </ul>
              <p className="mt-3 text-xs text-slate-400">※口コミ本文の長文転載は行わず、傾向の要約のみ掲載しています。個別の相談内容であり、サービス全体の品質を示すものではありません。なお、みん評（minhyo.jp）に該当ページはありません（2026年8月1日調査）。評点・件数が表示されている掲載先は、2026年11月20日にEPARKくらしのレスキューで確認しました（下記）。</p>
            </div>
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-800 mb-3">EPARKくらしのレスキューの口コミ27件の集計（2026年11月20日 当サイト集計）</h3>
              <p className="text-[0.95rem] leading-7 text-slate-700 mb-3">
                EPARKくらしのレスキューの「エアコントラブルセンター」掲載ページには、総合評価4.41（お客さまの声114件）と表示されています。このうち本文を読める口コミ27件（投稿日2025年5月20日〜2026年10月12日）を、当サイトで1件ずつ読んで分類しました。
              </p>
              <div className="overflow-hidden rounded-xl border border-slate-200 mb-3">
                <table className="w-full text-[0.9rem]">
                  <tbody>
                    {[
                      ["総合評価4以上", "15件（うち「当日・すぐ来てくれた」など対応の早さに触れたもの10件、説明・対応の丁寧さに触れたもの10件。重複あり）"],
                      ["総合評価3〜3.8", "4件（対応の早さ・説明への評価と、想定より高くなったという記載が混在）"],
                      ["総合評価2.2以下", "8件（ガス補充などの総額が6万〜10万円弱で高いと感じたもの4件、点検・診断費（8,000〜8,800円前後や技術料）や診断内容への不満4件、修理の翌日に再び動かなくなったもの1件。重複あり）"],
                      ["27件の総合評価の単純平均", "3.68（表示されている4.41は114件の値で、27件の平均とは一致しません）"],
                    ].map(([k, v], i) => (
                      <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-3 py-2 border-b border-slate-100">{k}</th>
                        <td className="text-slate-700 px-3 py-2 border-b border-slate-100">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="space-y-2 text-[0.9rem] leading-7 text-slate-600">
                <li>・同じ掲載ページの料金欄には「エアコン故障特定診断費（技術料）8,800円〜」と記載されています。公式サイトは「出張料・見積もり料金はいただいておりません」と案内しているため、<strong className="font-semibold">診断・点検に費用がかかるかどうかを訪問前に確認する</strong>ことをおすすめします</li>
                <li>・同じ掲載ページでは、営業時間8:00〜22:00、対応エリアは茨城・栃木・群馬・埼玉・千葉・東京・富山・石川・岐阜・愛知・三重・大阪・兵庫・岡山・広島の15都府県と表示されています（2026年12月19日確認。掲載エリアは変わることがあります）。公式サイトの「24時間365日受付・全国対応」とは記載が異なるため、ご自宅の地域と訪問可能な時間を受付時にご確認ください</li>
                <li>・否定的な口コミのうち1件には、作業完了時に担当者からその場でEPARKへのレビュー投稿を依頼されたとの記載があります。評点は参考情報としてご覧ください</li>
              </ul>
              <p className="mt-3 text-xs text-slate-400">出典：EPARKくらしのレスキュー「エアコントラブルセンター」掲載ページ（rescue.epark.jp/detail/2718・口コミ1〜27件目、2026年11月20日確認）。分類は当サイトによるもので、口コミは投稿者個人の体験です。EPARK経由で依頼した利用者の投稿であり、加盟店ごとに担当者が異なります。</p>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              否定的な傾向は「加盟店ごとの品質差」と「金額の認識の相違」に集約されます。<strong className="font-semibold">作業前に総額見積もりを書面（またはスマートフォンの写真）で残す</strong>ことで、多くのトラブルを防ぐことができます。
            </p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する修理作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">制限条件・利用前の注意点（公式確認ベース）</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>公式に掲載されている料金は「〜」付きの最低料金です</strong>（修理8,800円〜・故障原因特定診断料8,800円〜・ガスチャージ〈R410A〉17,600円〜など。2026年12月13日確認）。部品代を含む最終的な金額は現地見積もりで決まるため、金額を重視される方には、他社との相見積もりをおすすめします</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>運営会社は施工会社ではなく紹介型です</strong>。運営元（株式会社Composure）の事業内容は情報通信業で、施工は全国2,000社の加盟店が行うため、品質・保証・カード可否は担当加盟店により異なります</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>保証の規定が公式に記載されていません</strong>。「全額返金」の文言は「お客様の声」の体験談に含まれるもので、サービスの保証規定ではありません。保証の有無・期間・条件は、作業前に必ず加盟店へご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>深夜・休日は割増になる場合があります</strong>。公式に割増料金の明記はありませんが、レビューでは深夜・休日の割増を指摘する声があるため、時間外に依頼する際は受付時にご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>繁忙期・遠方は対応が遅れる場合があります</strong>。公式も「加盟スタッフのスケジュールや遠方の場合は時間が変動する」旨を注記しており、真夏の繁忙期は到着目安を受付時にご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑥</span><span><strong>許認可の表示がありません</strong>。公式・会社概要に建設業許可・電気工事業登録の記載がなく、施工加盟店の資格も非開示のため、高所作業や電気工事を伴う内容は、担当者の資格を事前にご確認ください</span></li>
            </ul>
          </section>

          <MiniCta href="https://t.felmat.net/fmcl?ak=N119806.1.G1645575.X138222G" label="エアコントラブルセンター公式サイトを見る" lead="口コミの傾向を踏まえてご検討ください。詳細は公式サイトでご確認いただけます" />

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>24時間365日受付のため、急なトラブルでも相談が可能</li>
                  <li>全国2,000社の加盟店から近隣の加盟店を手配</li>
                  <li>出張費・見積もり・施工前キャンセルが無料（公式明記）</li>
                  <li>最短30分〜1時間の駆けつけを公称しており、緊急時に対応可能</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>公式の料金は最低料金で、最終金額は事前の見積もり確認が前提</li>
                  <li>施工は加盟店が行うため、品質・保証に差が出る場合あり</li>
                  <li>繁忙期・遠方は予約が取りにくく、到着が遅れる場合あり</li>
                  <li>建設業許可・電気工事業登録などの許認可表示なし</li>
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
                  <li>夜間や休日など、急なエアコントラブルですぐに相談したい方</li>
                  <li>近くの依頼先がわからず、相談先を探している方</li>
                  <li>迅速な手配を最優先したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>事前に業者と料金を十分に比較して選びたい方</li>
                  <li>許認可や保証内容を明確に確認してから依頼したい方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の仕組み（2026年10月23日 公式確認）</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["出張費", "無料（公式明記）"],
                    ["見積もり", "無料（公式明記）"],
                    ["施工前キャンセル", "無料（公式明記）"],
                    ["修理料金（公式のサービス一覧）", "修理8,800円〜・故障原因特定診断料8,800円〜・ガスチャージ（R22）8,800円〜・ガスチャージ（R410A）17,600円〜・水漏れ修理8,800円〜・高所作業員3,300円〜（いずれも最低料金）"],
                    ["最終金額", "現地見積もりで決定"],
                    ["深夜・早朝の割増", "公式に記載なし（受付時に要確認）"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leading-8 text-slate-700">
              公式のサービス一覧には症状別の最低料金が掲載されていますが、最終的な金額は<strong className="font-semibold">現地見積もりで決まる方式</strong>です。そのため、<strong className="font-semibold">提示された見積もりを書面で残す</strong>ことが重要です。相場は当サイトの<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査インデックス</Link>と<Link href="/cost/repair-price/" className="text-sky-700 underline">症状別の修理相場</Link>で確認できます。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：公式サイト（aircon-troubleone.com）のサービス一覧の画像。2026年12月13日に確認。</p>
          </section>

          <MiniCta href="https://t.felmat.net/fmcl?ak=N119806.1.G1645575.X138222G" label="エアコントラブルセンター公式サイトを見る" lead="料金の詳細と正確な見積もりは、公式サイトの無料相談でご確認いただけます" />

          <FelmatBanner
            slug="aircon-trouble-center"
            heading="無料見積もりによる金額の確認"
            note="出張費・見積もり・施工前キャンセルは無料です（公式明記）。金額を確認したうえで判断できます。"
          />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webで相談", "症状や設置状況を伝えます。受付は24時間365日とされています。"],
                ["訪問日時の調整", "都合の良い日時を調整し、加盟店のスタッフが訪問します。"],
                ["現地確認・見積もり", "エアコンの状態を確認し、作業内容と費用を提示してもらいます。"],
                ["修理作業", "見積もりに納得したうえで、修理を実施します。"],
                ["動作確認・支払い", "正常に動作することを確認し、支払いをして完了です。"],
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

          <section id="flow-detail" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">流れの詳細と所要時間の目安（2026年10月23日 公式確認）</h2>
            <p className="leading-8 text-slate-700">
              公式受付ページの記載をもとに、各ステップの確認事項と時間の目安を整理しています。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["① 問い合わせ", "電話・Webで24時間365日受け付けています（公称）。症状・設置状況・希望日時を伝えます"],
                    ["② 加盟店の手配・訪問", "到着目安は公式トップに「30分以内に駆け付けます」、公式FAQには「1時間以内に現場へ向かいます」と記載されています。加盟スタッフの作業スケジュールや遠方の場合は時間が変動する旨の注記があります"],
                    ["③ 現地確認・見積もり", "出張費・見積もりは無料（公式明記）。金額に納得できなければ、施工依頼前のキャンセルは無料です"],
                    ["④ 承諾書への署名・作業", "公式は「事前作業承諾書の署名を義務付けており、承諾後の作業」と記載されています。署名前に総額・保証・キャンセル条件をご確認ください"],
                    ["⑤ 支払い・完了", "支払いは「見積金額のみ」で追加請求はしない旨が案内されています。クレジットカード・銀行振込・現金に対応しています"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">※修理作業そのものの所要時間は公式に記載がなく、症状・部品の有無・担当加盟店により変わります。急ぎの場合は、受付時に到着目安とあわせてご確認ください（2026年10月23日 公式確認）。</p>
          </section>

          <section id="menu-scope" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">症状・メニュー別の対応範囲（2026年12月25日 公式確認）</h2>
            <p className="leading-8 text-slate-700">
              公式受付ページに掲載されている対応メニューは、次の4系統です。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["エアコン修理", "水漏れ／ガスチャージ／故障修理／室外機の故障対応が例示されています"],
                    ["エアコンクリーニング", "16,200円〜、お掃除機能付き21,600円〜、分解清掃費は要見積もり、高所作業費3,300円〜（いずれも最低料金。作業範囲の詳細は記載なし）"],
                    ["エアコン取り付け", "新規取付65,000円〜（最低料金）。穴埋め作業のみの依頼は不可と記載されています"],
                    ["エアコン新規購入", "提携先の紹介と案内されています（取り扱い機種の詳細は記載なし）"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              冷えない・水漏れ・異音・電源が入らないといった症状の相談から、取り付け・新規購入・クリーニングまで幅広い相談を受け付けている一方、<strong className="font-semibold">対応メーカー・年式・機種別の可否は公式に記載がありません</strong>。業務用エアコンや特殊な設置環境（高所・天井埋め込み型など）の場合は、受付時に対応可否と追加費用の有無をご確認ください。
            </p>
          </section>

          <section id="payment" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">支払い方法・キャンセル規定（2026年10月23日 公式確認）</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["支払い方法", "クレジットカード（VISA・マスター・JCB）／銀行振込／現金"],
                    ["法人の後日請求払い", "対応可能と公式FAQに記載。ただし「加盟店により出来かねる場合もある」ため、受付時の申告が必要"],
                    ["施工依頼前のキャンセル", "無料（「施行依頼前のキャンセル料金は掛かりません」と公式明記）"],
                    ["施工依頼後・作業後のキャンセル", "公式に記載なし。事前作業承諾書に署名する前に条件の確認が必要"],
                    ["割引", "WEB限定クーポン1,000円OFFの表示あり（適用条件の詳細は記載なし）"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leading-8 text-slate-700">
              キャンセルが無料と明記されているのは<strong className="font-semibold">「施工依頼前」まで</strong>です。同社は作業前に事前作業承諾書への署名を義務付けているため、実務上はこの署名が施工依頼の区切りになります。署名した後のキャンセル・作業後の返金条件は公式に記載がないため、判断に迷う段階では署名をせず、総額と条件を確認してから判断することをおすすめします。カード払い・法人の請求書払いは加盟店により可否が異なるため、受付時に希望をお伝えください。
            </p>
          </section>

          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見積もりで確認すべきチェックポイント</h2>
            <p className="leading-8 text-slate-700 mb-4">
              料金の仕組みの表で見たとおり、無料なのは「出張費・見積もり・施工前キャンセル」までで、最低料金（修理8,800円〜など）の先の実額は現地見積もりで決まります。見積書を受け取ったら、<strong className="font-semibold">事前作業承諾書に署名する前に</strong>次の7点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>総額の内訳</strong>——最低料金（修理8,800円〜）に何が含まれ、部品代・作業料・ガス代がいくら上乗せされるのか、見積書で項目ごとに確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>深夜・休日の割増の有無</strong>——公式に割増の記載がないため、時間外の依頼では、見積額に割増が含まれているかを確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>保証の有無・期間・条件</strong>——公式に保証規定の記載がないため、口頭ではなく見積書・承諾書に書面で残るかを確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>担当加盟店の名称・連絡先</strong>——請求書に事業所名・担当者名が記載されるかを確認します。過去の相談事例（Yahoo!知恵袋）で問題となった点です</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>カード払いの可否</strong>——公式は対応と案内していますが、加盟店により異なる場合があるため、作業前に確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑥</span><span><strong>クーポン適用後の金額</strong>——WEB限定1,000円OFFクーポンが見積額に反映されているかを確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑦</span><span><strong>診断・点検費（技術料）の有無</strong>——公式は出張料・見積もり料金を無料と案内する一方、公式のサービス一覧には「故障原因特定診断料 8,800円〜」が掲載されており（2026年12月13日確認）、EPARKくらしのレスキューの掲載ページにも「故障特定診断費（技術料）8,800円〜」の記載があり、診断費を支払ったという口コミもあります（2026年11月20日確認）。修理を依頼せずに断った場合に診断費がかかるかを、訪問前の電話で確認します</span></li>
            </ul>
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
              <p className="font-bold text-amber-900 text-sm mb-2">参考：国民生活センターの注意喚起（2026年6月3日公表）</p>
              <p className="text-[0.92rem] leading-7 text-slate-700">
                国民生活センターは「エアコン修理のトラブルに注意！」として、ネット広告で「安い」「即日対応」とうたう業者への依頼に関する相談が増えていると公表しています。PIO-NETに寄せられたエアコン修理の相談は、2021年度451件から2025年度1,251件に増えています。アドバイスとして、作業前に故障原因・修理内容・修理費用を確認すること、業者が帰る前に直ったことを一緒に確認すること、納得できない請求はその場で支払わず説明を求めること、困ったときは消費者ホットライン「188」に相談することが挙げられています。この公表は特定の業者を対象としたものではありません。
              </p>
              <p className="mt-2 text-xs text-slate-400">出典：<a href="https://www.kokusen.go.jp/news/data/n-20260603_1.html" target="_blank" rel="noopener" className="underline">国民生活センター「エアコン修理のトラブルに注意！」</a>（2026年6月3日公表・2026年11月20日確認）</p>
            </div>
          </section>

          <section id="confusion" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">同名・類似業者との混同に注意</h2>
            <p className="leading-8 text-slate-700 mb-4">
              「エアコントラブル○○」という名称の緊急対応系サービスは複数実在し、検索結果や口コミが混ざりやすい状況です。当サイトが実在を確認できた（2026年8月1日時点・エアコントラブルバスターズは10月31日に再確認）類似名称のサービスは次のとおりです。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">エアコントラブルバスターズ</strong>（<a href="https://www.aircon-troublebusters.com/" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">aircon-troublebusters.com</a>・横浜市神奈川区金港町・0120-539-588）——名称が酷似する別サービスです。全国対応・即日対応を掲げており、本記事のエアコントラブルセンターとは運営が異なります。公式サイト（2026年10月31日確認）の記載は、見積もり無料・見積もり後のキャンセル料無料・連絡なしのキャンセルは基本料金のみ請求、の3点です。基本料金の金額、修理料金の例、受付時間、保証、支払い方法はトップページに記載がなく、運営会社名もサービス名（エアコントラブルバスターズ）の表記のみです。依頼前に、基本料金の金額と保証の有無を電話で確認してください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">エアコン救急隊</strong>（<a href="https://aircon-kaketsuke119.com/" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">aircon-kaketsuke119.com</a>）——「救急」系の名称を持つ別のエアコン修理業者で、緊急駆けつけ系の検索結果で混在しやすい名称です（同名サービスの見分け方は<Link href="/company/aircon-kyukyusha/" className="text-sky-700 underline">エアコン救急隊の調査ページ</Link>に整理）</span></li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              本記事で扱うエアコントラブルセンターは、<strong className="font-semibold">株式会社Composure（東京都新宿区）運営・公式ドメイン aircon-troubleone.com・電話050-5369-1348</strong>のサービスです。口コミや評判を調べる際は、公式ドメインと運営会社名が一致しているかを確認し、別サービスの評判を同社のものと取り違えないようご注意ください。
            </p>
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
              エアコントラブルセンターは、24時間受付・出張費と見積もりが無料で、急なエアコントラブルをすぐに相談できる受付窓口です。一方で公式に掲載されている料金は最低料金（修理8,800円〜など）で最終金額は現地見積もりのため、施工は全国2,000社の加盟店が行うため品質や保証は担当店により差があります。依頼時には「総額見積もりを書面で」「保証期間の確認」「カード可否・担当者の資格の確認」の3点を確認することで、紹介型サービスに伴う主な懸念点に対処できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコン修理は症状によって費用が変わります。急ぎでない場合は、複数の業者から見積もりを取り、料金と対応を比較して選ぶことをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">急なエアコントラブルでお困りの方へ</p>
              <p className="text-sky-100 text-sm mb-5">無料相談・見積もりで、症状と費用の目安をご確認ください。</p>
              <a href="https://t.felmat.net/fmcl?ak=N119806.1.G1645575.X138222G" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">
                エアコントラブルセンター公式サイトを見る
              </a>
              <p className="mt-4 text-xs text-sky-200">※本リンクはプロモーション（PR）です。</p>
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
      <StickyCta href="https://t.felmat.net/fmcl?ak=N119806.1.G1645575.X138222G" label="エアコントラブルセンター公式サイトを見る" />
</article>
    </>
  );
}
