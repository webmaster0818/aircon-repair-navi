import type { Metadata } from "next";
import { StickyCta, MiniCta } from "@/app/components/AffCta";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import AffiliateBanner from "@/app/components/AffiliateBanner";

export const metadata: Metadata = {
  title:
    "テイクサービス（テイクサービス・エアコン）の口コミ・評判｜症状別の最低料金と注意点【2026年12月】",
  description:
    "テイクサービス（運営: 株式会社アシスト）の口コミ傾向・料金の仕組みを公式ページで調査（2026年12月13日再確認）。出張費・見積もり・依頼前キャンセルは無料で、料金は修理8,800円〜などの最低料金が公式に掲載され、最終金額は現地見積もりで決まります。調査費用が有料になる条件と依頼前の確認点も解説します。",
  alternates: { canonical: "/company/take-service" },
};

const UPDATED = "2026年12月28日";

const toc = [
  { id: "summary", label: "テイクサービスとは" },
  { id: "review-summary", label: "口コミ総評" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の傾向" },
  { id: "bad", label: "制限条件・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の仕組み" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "flow-detail", label: "申し込み〜作業完了までの流れ【詳細版】" },
  { id: "menu-price", label: "対応メニューと料金の見方" },
  { id: "payment", label: "支払い方法・キャンセル規定" },
  { id: "checklist", label: "見積もりで確認すべきチェックポイント" },
  { id: "confusion", label: "同名・類似業者との混同に注意" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "テイクサービスの出張費・見積もりは無料ですか？",
    a: "はい。公式ページに「出張料はいただいておりません。作業料金のみでご案内」「お見積は無料」「施工依頼前のキャンセル料金はいただいておりません」と明記されています（2026年7月7日確認）。ただし器具の取り外し・通電チェック・電波状況調査・漏電調査は調査費用が発生する場合があると注記されています（金額非公開）。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "公式受付ページのサービス一覧の画像に、修理8,800円（税込）〜・故障原因特定の診断料8,800円〜・ガスチャージ（R22）8,800円〜・ガスチャージ（R410A）17,600円〜・水漏れ3,300円〜・高所作業費3,300円〜（設置環境に応じて発生）の最低料金が掲載されています（2026年12月13日確認）。最終的な金額は現地見積もりで決まります。比較画像には作業事例として「作業料金（基本料金込み）8,800円・出張費0円・部品代金5,500円・合計14,300円（税込）」が掲載されています（2026年10月24日確認）が、症状によって金額は変わります。「見積金額の範囲内での作業」を公式に明記しているため、作業前に総額見積もりを書面で受け取ったうえでご判断ください。相場の目安は当サイトの料金調査（/cost/price-index/）が参考になります。",
  },
  {
    q: "誰が修理に来るのですか？",
    a: "テイクサービス自体は受付・手配を行う窓口で、「当社に登録頂いている加盟店のスタッフがお伺いします」と公式に明記されています。実際の施工は全国の加盟店が行うため、作業品質・カード対応・保証の細部は担当加盟店により異なります。",
  },
  {
    q: "保証はありますか？",
    a: "公式の基本方針では、施工後に同じ症状が再発した場合は保証期間内であれば無料保証の対象となり、修理箇所と別の箇所の故障は対象外です。ただし「工事内容により保障期間が異なる」ため、期間と範囲は依頼前に加盟店へ確認するよう公式も案内しています。",
  },
  {
    q: "依頼から訪問まで、どのくらいの時間がかかりますか？",
    a: "公称は最短5分です。ただし夜間や繁忙期・出勤人数の関係で素早い対応ができない場合は他の業者を紹介されることがあると公式FAQに明記されています。真夏の繁忙期は、受付時に到着目安をご確認ください。",
  },
  {
    q: "支払い方法は何が使えますか？",
    a: "VISA・マスター・JCBのクレジットカードに対応しています（一部の加盟店では不可）。法人の後日請求払いも条件付きで対応とされています。カード払いを希望される場合は、受付時にお伝えください。",
  },
  {
    q: "修理以外の作業(クリーニングや取り付け・取り外し)も依頼できますか？",
    a: "公式受付ページのサービス一覧には、エアコン修理のほかにエアコンクリーニング・取り付け・取り外しが掲載されています（ガスチャージは「お悩み」の一つとして掲載・2026年10月24日確認）。ただし、いずれも個別の料金は掲載されておらず、現地見積もりで金額が決まる方式です。",
  },
  {
    q: "他社の見積もりが高かった場合、値引きの相談はできますか？",
    a: "公式FAQには「他社よりも安いご案内を心掛けております」と記載されています(2026年8月2日確認)。ただし必ず安くなることを保証する記載ではないため、金額を重視する場合は、他社の見積書を用意したうえで比較・相談することをおすすめします。",
  },
  {
    q: "作業後に高額請求される心配はありませんか？",
    a: "公式FAQでは「作業後に高額請求されることはありますか？」という質問に対し「いいえ、御座いません」とし、作業前に方法と料金を詳しく説明すると回答しています(2026年8月2日確認)。そのうえで、口コミでは金額の認識の相違に関する指摘も確認できるため、作業前の見積もりを書面またはスマートフォンの写真で残しておくことをおすすめします。",
  },
  {
    q: "夜間の作業にも対応していますか？",
    a: "公式FAQでは、夜間対応について「ご相談頂ければお客様のご希望に合わせてお伺い致します」と案内されています(2026年8月2日確認)。ただし、夜間や繁忙期は対応できず他の業者を紹介される場合があることもFAQに明記されているため、受付時に到着目安をご確認ください。",
  },
  {
    q: "テイクサービスの口コミはどこで、何件くらい確認できますか？",
    a: "2026年11月22日に当サイトが確認した範囲では、口コミまとめサイト「口評」に良い口コミ8件・悪い口コミ2件、Yahoo!知恵袋に2024年9月投稿の質問1件（回答7件）があります。口評の良い口コミ8件のうちエアコンに関するものは2件で、残りは換気扇・ブレーカー・漏電・アンテナの工事です。件数が少なく、同名の別会社の口コミも混ざりやすいため、運営会社名（株式会社アシスト）とサービス内容が一致しているかを確認したうえでお読みください。",
  },
  {
    q: "施工を依頼した後のキャンセルはできますか？",
    a: "無料と明記されているのは「施工依頼前」のキャンセルです(2026年8月2日確認)。施工依頼後・作業開始後のキャンセル規定は公式ページに記載が確認できないため、見積もりを承諾する前に、依頼後にキャンセルした場合の扱いを担当スタッフにご確認ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "テイクサービス（テイクサービス・エアコン）の口コミ・評判｜症状別の最低料金と注意点【2026年12月】",
  datePublished: "2026-06-10",
  dateModified: "2026-12-28",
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
          { name: "テイクサービスの口コミ・評判", href: "/company/take-service" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            テイクサービス（テイクサービス・エアコン）の口コミ・評判
            <br className="hidden md:block" />
            症状別の最低料金と注意点【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-28">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image
              src="/images/hero-a.jpg"
              alt="室内機のエアコン修理を行う作業のイメージ"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンが急に効かなくなった場合や、水漏れ・異音が発生した場合には、迅速に対応できる修理サービスが求められます。
            本記事では、24時間受付のエアコン修理受付サービス
            <strong className="font-semibold text-slate-900">テイクサービス</strong>
            について、当サイトが公式ページを直接確認した事実（2026年7月7日調査・基本情報は2026年10月30日に現在の公式LPで再確認）をもとに、料金の仕組み・口コミの傾向・依頼前に確認すべき点を、中立的な立場でまとめています。
          </p>

          <div className="mt-6 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-6">
            <p className="font-bold text-slate-900 mb-3">本記事の要点</p>
            <ul className="space-y-2 text-[0.95rem] leading-7 text-slate-700">
              <li>・公式受付ページ（aircon.assist-life-service.com）の表記は<strong>「テイクサービス・エアコン」</strong>で、フッターの運営表記は Assist Corp.（株式会社アシスト）です（2026年10月30日確認）</li>
              <li>・<strong>出張費・見積もり・依頼前キャンセルは無料</strong>（公式明記）。料金は<strong>メニュー別の最低料金（修理8,800円〜・水漏れ3,300円〜など）が公式に掲載</strong>されており、最終的な金額は現地見積もりで決まります（2026年12月13日確認）</li>
              <li>・実態は<strong>全国の加盟店を紹介する受付サービス（紹介型）</strong>。施工は加盟店が行い、保証内容も工事内容・加盟店により異なります</li>
              <li>・夜間や急ぎで早期の訪問を希望される方に適しています。<strong>公式の料金は最低料金のため、金額を比較してから決めたい方には他社との相見積もりをおすすめします</strong>（<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査一覧</Link>）</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">※2026年7月7日に公式受付ページで確認した内容です（料金の記載は2026年12月13日に再確認）。</p>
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
            <p className="text-base font-bold text-slate-800 mb-3">公式サイトのご案内</p>
            <div className="flex justify-center mb-4"><a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NKMSH" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www25.a8.net/svt/bgt?aid=260628928534&wid=013&eno=01&mid=s00000014894010006000&mc=1" /></a></div>
            <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NJK7M" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">テイクサービス公式サイトを見る →</a>
            <p className="mt-3 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">テイクサービスとは</h2>
            <p className="leading-8 text-slate-700">
              テイクサービスは、冷えない・水漏れ・異音・電源が入らないといったエアコントラブルの<strong className="font-semibold">受付・紹介サービス</strong>です。公式ページに「当社に登録頂いている加盟店のスタッフがお伺いします」と明記されているとおり、コールセンターが全国の加盟店を手配し、施工は加盟店が行う仕組みです。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              年間30,000件の出動実績（公称）・24時間受付・最短5分での駆けつけ（公称）をうたっており、迅速な対応を求める場合に適した窓口です。難易度が高く他社に断られた内容にも対応するとしています（2026年7月7日公式確認）。
            </p>
            <AffiliateBanner
              slug="take-service"
              heading="公式サイトで詳細・料金を確認する"
              note="24時間365日受付・最短5分で急行（公称）です。無料相談で、症状と費用の目安をご確認ください。"
            />
          </section>

          <section id="review-summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ総評</h2>
            <p className="leading-8 text-slate-700">
              テイクサービスの口コミは、評価が明確に分かれています。口コミまとめサイト「口評」では総合4.0/5.0とされ、相見積もりで見積額が最も安かった、深夜でも電話がつながった、急な依頼に対応してもらえたという好意的な声が確認できます。一方、Yahoo!知恵袋では「テイクサービスというエアコン業者は安全ですか?」という質問(2019年投稿・閲覧7.7万回超)に対し、無料のはずの出張・見積もりで費用を請求されたという報告や修理後すぐの再故障の報告など、強く否定的な回答が寄せられています(2026年8月1日時点)。2024年9月にも、ガス補充の口頭見積もり（約2〜3万円）に対して実際の支払いが約4万円で、明細が出されなかったという質問が投稿されています（2026年11月22日確認）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              実作業は全国の提携業者(加盟店)が行う紹介型のため「品質は担当業者に依存し当たり外れがある」という構造的な指摘は、第三者の解説記事でも共通しています。急ぎの駆けつけが必要な場面では有用な一方、金額トラブルを避けるため、作業前に書面で見積もりを受け取ること、また急ぎでない場合は相見積もりを取ることを強くおすすめします。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "テイクサービス"],
                    ["運営会社", "株式会社アシスト（東京都中央区銀座4-14-15・公式の会社概要より、2026年10月17日確認）"],
                    ["業態", "加盟店紹介型（受付・手配を行い、施工は全国の加盟店が実施）"],
                    ["許認可の表示", "公式ページに建設業許可・電気工事業登録等の記載なし（施工する加盟店の許認可も非開示・2026年7月7日確認）"],
                    ["対応エリア", "全国対応（公式LP・2026年10月15日・10月30日確認。地域により対応スピードが異なる）"],
                    ["受付時間", "24時間365日（公称・2026年10月15日・10月30日確認。訪問時間は地域・状況により変動）"],
                    ["対応スピード", "最短5分で急行（公称・2026年12月28日に公式LPで再確認）。紹介記事の中には「最短30分」と記載しているもの（reform-site.net・2024年12月4日の記事）もありますが、公式LPの記載は「最短5分」です"],
                    ["実績", "年間30,000件（公称・算出条件の記載なし）"],
                    ["公式サイト", "aircon.assist-life-service.com（2026年10月15日・10月30日確認。以前の公式ページ aircon-syuri.jp は10月15日時点で接続できず）"],
                    ["支払い方法", "VISA・マスター・JCB（一部加盟店は不可）／法人の後日請求払いは条件付き対応"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式受付ページの掲載情報（2026年7月7日確認）。対応エリア・受付時間・対応スピード・実績は2026年10月15日に現在の公式LP（aircon.assist-life-service.com）で再確認。受付時間や対応エリアは変更される場合があります。</p>
            <p className="mt-4 leading-8 text-slate-700">
              公式LPのフッターからリンクされている株式会社アシストの会社概要（assist-corp.net・2026年11月22日確認）には、創業2013年2月・代表取締役 渋谷雄史・資本金1,000万円・従業員数50名・売上高15億円・事業内容「ハウスメンテナンス関連仲介／コールセンター運営」と掲載されています。事業内容が「仲介」「コールセンター運営」である点からも、同社は受付・手配を担い、施工は加盟店が行う仕組みであることが確認できます。
            </p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは口コミ本文の転載・創作を行わず、下の表の掲載元で当サイトが数えた口コミ・回答の範囲で傾向をまとめています（口評は2026年12月28日、Yahoo!知恵袋は2026年11月22日に確認）。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">好意的な声（口評の良い口コミ8件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>・エアコンに関するものは2件（取り付けの相見積もりで最安だった・深夜に連絡して翌朝のガス充填で改善した）</li>
                  <li>・残る6件は換気扇交換・ブレーカー増設・漏電調査・アンテナ工事など、エアコン以外の電気工事に関するものです</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-6">
                <h3 className="font-bold text-orange-800 mb-3">否定的な声（下の表の掲載元の3件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>・口評の悪い口コミ2件（X〈旧Twitter〉の投稿・2018年12月と2023年7月）：対応の遅さ・請求額・説明への不満</li>
                  <li>・Yahoo!知恵袋の質問1件（2024年9月）：口頭見積もりより支払いが高く、ガス補充の明細が「ガスチャージ」の1行だけだったという内容</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">※掲載元に載っている口コミ・回答を当サイトで数え、内容を分類したものです。件数が少ないため、サービス全体の評価を表すものではありません。個別の体験を保証するものではありません。紹介型サービスのため、実際の作業品質は担当する加盟店により差が出る点は構造的な特徴です。</p>
            <p className="mt-2 text-xs text-slate-400">参照元: <a href="https://kuchihyou.xsrv.jp/take-service/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">口評(総合4.0/5.0の口コミまとめ)</a> ／ <a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q10210386690" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">Yahoo!知恵袋(安全性を尋ねるQ&A・強い否定的な回答あり)</a> ／ <a href="https://reformfact.com/takeservice-reputation/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">リフォームファクト(業界経験者による解説記事)</a>(いずれも2026年8月1日確認)／<a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13304141278" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">Yahoo!知恵袋(2024年9月投稿・ガス補充の明細に関するQ&A)</a>(2026年11月22日確認)</p>
            <div className="mt-6 rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-800 mb-3">口コミの件数と内訳（当サイト集計）</h3>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-[0.9rem]">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left font-semibold text-slate-600 px-3 py-2 border-b border-slate-200">掲載元</th>
                      <th className="text-left font-semibold text-slate-600 px-3 py-2 border-b border-slate-200">件数</th>
                      <th className="text-left font-semibold text-slate-600 px-3 py-2 border-b border-slate-200">内容の内訳</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">口評（口コミまとめサイト・2026年12月28日確認）</td>
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">良い口コミ8件・悪い口コミ2件</td>
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">良い口コミ8件のうちエアコンに関するものは2件（取り付けの相見積もりで最安だった・深夜に連絡して翌朝ガス充填で改善）で、残る6件は換気扇交換（2件）・ブレーカー増設・漏電調査・アンテナのブースター工事（2件）です。悪い口コミ2件はX（旧Twitter）の投稿（2018年12月・2023年7月）で、対応の遅さ・請求額・説明への不満です。総合4.0/5.0は同サイト独自の評価で、算出方法は示されていません</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">Yahoo!知恵袋（2024年9月17日投稿・2026年11月22日確認）</td>
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">質問1件・回答7件（閲覧2,120回）</td>
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">ガス補充の口頭見積もり約2〜3万円に対し支払いは約4万円で、明細は後日求めても「ガスチャージ」の1行のみだったという質問です。回答では、ガス漏れの場合は漏れ箇所の修理を先に行うべきという指摘が複数あります</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">セーフリー（電気工事の比較サイト・2026年12月28日確認）</td>
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">0件</td>
                      <td className="align-top text-slate-700 px-3 py-2 border-b border-slate-100">テイクサービスの掲載ページはありますが、口コミの件数は「-件」の表示で、投稿はありません</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-400">※件数は各ページに掲載されている口コミ・回答を当サイトで数えたものです（各行の確認日時点）。口評の良い口コミの多くはエアコン以外の電気工事に関するもので、エアコン修理の評価として読める件数は限られています。</p>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              否定的な声には、請求額や明細など金額に関する不満が含まれます。公式に掲載されているのは「〜」付きの最低料金で、最終的な金額は現地見積もりで決まるため、<strong className="font-semibold">作業前に総額見積もりを書面（またはスマートフォンの写真）で残す</strong>ことで、多くのトラブルを防ぐことができます。
            </p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する修理作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">制限条件・利用前の注意点（公式確認ベース）</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>公式に掲載されている料金は「〜」付きの最低料金です</strong>（修理8,800円〜・ガスチャージ〈R410A〉17,600円〜など。2026年12月13日確認）。作業事例1件（合計14,300円）も掲載されていますが、部品代を含む最終的な金額は現地見積もりで決まるため、金額を重視される方には、他社との相見積もりをおすすめします</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>見積もりは無料でも、調査は有料になる場合があります</strong>——器具の取り外し作業・通電チェック・電波状況調査・漏電調査は調査費用が発生すると公式に明記されています（金額は非公開）</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>保証の期間・詳細は工事内容と加盟店により異なります</strong>。「同じ症状の再発は無料保証・別箇所の故障は対象外」が公式の基本方針ですが、期間の明記はないため、作業前に必ずご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>クレジットカードが使えない加盟店があります</strong>（VISA・マスター・JCB対応は「一部加盟店では不可」と注記）。カード払いを希望される場合は、受付時にお伝えください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>繁忙期・夜間は対応できず他業者を紹介される場合があります</strong>（公式FAQ明記）。真夏の繁忙期は到着目安を受付時にご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑥</span><span>メーカー・年式・賃貸物件の扱いなど対応可否の条件は公式に記載がありません。特殊なケースは受付時にご確認ください</span></li>
            </ul>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NJK7M" label="テイクサービス公式サイトを見る" lead="口コミの傾向を踏まえてご検討ください。詳細は公式サイトでご確認いただけます" />

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>24時間受付のため、急なトラブルでも相談が可能</li>
                  <li>最短5分での急行を公称しており、緊急時に対応可能</li>
                  <li>年間30,000件とされる実績と、幅広い対応範囲</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>料金は作業内容で変わるため、事前の見積もり確認が前提</li>
                  <li>繁忙期は予約が取りにくくなる場合あり</li>
                  <li>地域によっては対応に時間がかかる場合あり</li>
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
                  <li>迅速な手配を最優先したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>事前に業者と料金を十分に比較して選びたい方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の仕組み（2026年7月7日 公式確認）</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["出張費", "無料（「どんな場所も出張費用は頂きません」と公式明記）"],
                    ["見積もり", "無料"],
                    ["依頼前キャンセル", "無料"],
                    ["調査費用", "器具外し・通電チェック・電波状況調査・漏電調査は有料（金額非公開）"],
                    ["症状別の修理料金", "最低料金の掲載あり（修理8,800円〜・診断料8,800円〜・ガスチャージ R22 8,800円〜／R410A 17,600円〜・水漏れ3,300円〜・高所作業費3,300円〜、いずれも税込・2026年12月13日確認）。最終金額は現地見積もり。作業事例として合計14,300円（作業料金8,800円＋部品代5,500円・出張費0円）の掲載あり"],
                    ["深夜・早朝の割増", "記載なし（受付時に要確認）"],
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
              テイクサービスは修理8,800円〜などの最低料金を公式に掲載していますが、<strong className="font-semibold">最終的な金額は現地見積もりで決まる方式</strong>です。「見積金額の範囲内での作業」を公式に明記しているため、<strong className="font-semibold">提示された見積もりを書面で残す</strong>ことが重要です。相場は当サイトの<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査インデックス</Link>と<Link href="/cost/repair-price/" className="text-sky-700 underline">症状別の修理相場</Link>で確認できます。
            </p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NJK7M" label="テイクサービス公式サイトを見る" lead="料金の詳細と正確な見積もりは、公式サイトの無料相談でご確認いただけます" />

          <AffiliateBanner
            slug="take-service"
            heading="無料見積もりによる金額の確認"
            note="出張費・見積もり・依頼前キャンセルは無料です（公式明記）。金額を確認したうえで判断できます。"
          />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webで相談", "症状や設置状況を伝えます。受付は24時間365日とされています。"],
                ["訪問日時の調整", "都合の良い日時を調整し、スタッフが訪問します。"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み〜作業完了までの流れ【詳細版】</h2>
            <p className="leading-8 text-slate-700 mb-6">
              2026年8月2日に公式受付ページを再確認したところ、依頼の流れ自体は「簡単3ステップ」と案内されているものの、各ステップのテキストでの説明は掲載されていませんでした。そこで、公式FAQ・注意書きから確認できる事実をもとに、実際の依頼で通過する段階を当サイトで整理すると次のようになります。
            </p>
            <ol className="space-y-4">
              {[
                ["受付(24時間365日)", "電話・Webで症状(冷えない・水漏れ・異音・電源が入らない等)と設置状況を伝えます。夜間の作業も相談すれば希望に合わせて対応すると公式FAQにあります。カード払い・法人の後日請求払いを希望される場合は、この時点でお伝えください。"],
                ["加盟店の手配・訪問", "テイクサービスに登録している加盟店のスタッフが訪問します(最短5分・公称)。夜間・繁忙期など対応が難しい場合は、他の業者を紹介されることがあると公式FAQに明記されています。"],
                ["現地確認・無料見積もり", "出張費・見積もりは無料です。ただし、器具の取り外し・通電チェック・電波状況調査・漏電調査が必要な場合は調査費用が発生すると注記されています(金額非公開)。該当する可能性がある症状の場合は、調査費用の有無と金額を作業前にご確認ください。"],
                ["依頼するかどうかの判断", "見積もりに納得できなければ、施工依頼前のキャンセルは無料と明記されています。「見積金額の範囲内での作業」が公式の方針のため、依頼する場合は、総額見積もりを書面またはスマートフォンの写真で残しておくことをおすすめします。"],
                ["施工・動作確認", "見積もり承諾後に加盟店が作業を行い、完了後に動作を確認します。同じ症状が保証期間内に再発した場合は無料保証の対象(別箇所の故障は対象外)のため、保証の期間と範囲をこの時点でご確認ください。"],
                ["支払い", "VISA・マスター・JCBのクレジットカードに対応(一部加盟店は不可)。法人の後日請求払いは条件付き対応です。"],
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
            <p className="mt-4 text-xs text-slate-400">※2026年8月2日公式確認。公式ページの「簡単3ステップ」は画像での案内のみで、上記は公式FAQ・注意書きの記載を当サイトが段階順に整理したものです。</p>
          </section>

          <section id="menu-price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">対応メニューと料金の見方</h2>
            <p className="leading-8 text-slate-700">
              公式受付ページのサービス一覧には次の4つのメニューが、それぞれ「〜」付きの最低料金（税込）とともに画像で掲載されています（2026年12月13日確認）。<strong className="font-semibold">最終的な金額は現地見積もりで決まります</strong>。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["エアコン修理", "修理8,800円〜・故障原因特定の診断料8,800円〜・ガスチャージ（R22）8,800円〜・ガスチャージ（R410A）17,600円〜・水漏れ3,300円〜・高所作業費3,300円〜"],
                    ["エアコンクリーニング", "クリーニング10,450円〜・お掃除機能付き16,500円〜・分解清掃費は要見積り・高所作業費3,300円〜"],
                    ["エアコン取り付け", "取り付け5,500円〜・配管3,300円/m〜・移設の運搬費3,300円〜・隠蔽配管2,750円〜・高所作業費3,300円〜"],
                    ["エアコン取り外し", "取り外し5,500円〜（取り外しのみの依頼は8,800円〜）・処分費6,600円〜・高所作業費3,300円〜"],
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
              最低料金だけでは最終的な金額が分からないため、金額の妥当性を判断するには、<strong className="font-semibold">症状別の相場を事前に把握したうえで見積もりを受ける</strong>ことが有効です。ガス補充・基板交換・水漏れ修理などの相場は、当サイトの<Link href="/cost/repair-price/" className="text-sky-700 underline">症状別の修理相場</Link>と<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査インデックス</Link>で確認できます。提示額が相場から大きく外れている場合は、内訳(部品代・技術料・出張関連費)の説明を求めることをおすすめします。
            </p>
            <p className="mt-3 text-xs text-slate-400">※メニューと料金は2026年12月13日に公式受付ページ（aircon.assist-life-service.com）のサービス一覧の画像で確認したものです。高所作業費は設置環境に応じて発生する場合があると注記されています。対応可否は症状・機種・地域により異なります。</p>
          </section>

          <section id="payment" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">支払い方法・キャンセル規定</h2>
            <p className="leading-8 text-slate-700 mb-4">
              2026年8月2日に公式受付ページで確認できた、費用に関する規定は次のとおりです。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["クレジットカード", "VISA・マスター・JCBに対応(一部の加盟店では不可)"],
                    ["法人の後日請求払い", "柔軟に対応(一定基準により非対応の場合あり・受付時に相談)"],
                    ["出張費", "無料(「出張料はいただいておりません」と公式FAQに明記)"],
                    ["見積もり", "無料。ただし器具外し・通電チェック・電波状況調査・漏電調査は調査費用あり(金額非公開)"],
                    ["施工依頼前のキャンセル", "無料(「キャンセル料金はいただいておりません」と公式FAQに明記)"],
                    ["施工依頼後のキャンセル", "規定の記載なし(依頼前に要確認)"],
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
              注意すべき点は、カード対応が<strong className="font-semibold">加盟店単位</strong>である点と、無料と明記されているキャンセルが<strong className="font-semibold">「施工依頼前」に限られる</strong>点です。現金の持ち合わせがない状態でカード不可の加盟店が訪問すると支払いができないため、カード払いを希望される場合は受付時に必ずお伝えください。また、見積もりを承諾する前に「依頼後にキャンセルした場合の扱い」もご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※2026年8月2日公式確認。規定は変更される場合があります。</p>
          </section>

          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見積もりで確認すべきチェックポイント</h2>
            <p className="leading-8 text-slate-700 mb-4">
              テイクサービスは最終金額が現地見積もりで決まり、施工が加盟店に委ねられる仕組みのため、<strong className="font-semibold">見積もり時点でどこまで条件を確定できるか</strong>がトラブル回避の要点です。訪問スタッフに次の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">総額と内訳</strong>：部品代・技術料・その他費用を分けた書面見積もり(またはスマホ写真での記録)。「見積金額の範囲内での作業」が公式の方針のため、最も重要な確認事項です</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">調査費用</strong>：器具外し・通電チェック・電波状況調査・漏電調査に該当する作業があるか、ある場合はその金額を確認します(公式には金額非公開)</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">保証の期間と範囲</strong>：同一症状の再発は無料保証が公式の基本方針ですが、期間は工事内容・加盟店により異なるため、具体的な日数と対象範囲を確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">支払い方法</strong>：訪問する加盟店がカードに対応しているかを確認します(VISA・マスター・JCB対応でも一部加盟店は不可)</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">依頼後キャンセルの扱い</strong>：無料と明記されているのは施工依頼前のみです。承諾後に取りやめた場合の費用を事前に確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">ガス補充の場合の明細</strong>：冷媒ガスの種類と補充量、漏れ箇所の点検・修理を行うかどうかを見積もりと領収書に書いてもらいます。知恵袋にはガス補充後に明細が出なかったという質問（2024年9月）があり、ガス漏れが原因であれば補充だけでは再発するおそれがあります</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">相場との照合</strong>：提示額を<Link href="/cost/repair-price/" className="text-sky-700 underline">症状別相場</Link>と比べ、大きく外れる場合は説明を求めます。急ぎでない場合は相見積もりをおすすめします</span></li>
            </ul>
          </section>

          <section id="confusion" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">同名・類似業者との混同に注意</h2>
            <p className="leading-8 text-slate-700">
              「株式会社テイクサービス」という名称の法人は、業種の異なる複数の会社が実在します。口コミや評判を調べる際に混同しやすいため、次の区別にご注意ください。
            </p>
            <ul className="mt-4 space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">大阪市住吉区の株式会社テイクサービス(take-service.jp)</strong>：ボディコーティング・板金・車内クリーニングなどカーケア専門の会社(法人番号2120001110791)。エアコン修理のテイクサービスとは別会社です</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">東京都練馬区西大泉の株式会社テイクサービス</strong>：管工事・冷暖房設備工事を手がける建設業の会社で、こちらも別会社です</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">転職会議の「株式会社テイクサービス」の社員口コミ</strong>：本社所在地は大阪府大阪市の苅田（代表者名 小泉弘）と掲載されており、エアコン修理受付のテイクサービス（株式会社アシスト）の口コミではありません（2026年11月22日確認）</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">運営会社の所在地の表記</strong>：口コミまとめサイトの一部では株式会社アシストの所在地が千葉県松戸市と記載されていますが、公式の会社概要の事業所は東京都中央区銀座4-14-15です（2026年11月22日確認）。最新の情報は公式の会社概要でご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">take-service.com（【電気の工事屋】）</strong>：「テイクサービス」で検索すると表示される電気工事全般の受付サイトです。ページ上の名称は【電気の工事屋】で、エアコン修理の公式LP（テイクサービス・エアコン）とは別のサイトです。換気扇・漏電・アンテナ等の口コミはこちらのサービスに関するものである可能性があります（2026年11月22日確認）</span></li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              本記事で紹介しているエアコン修理受付のテイクサービスは、株式会社アシスト(東京都中央区)が運営する紹介型サービスです。評判を調べる際は、運営会社名とサービス内容(エアコン修理の受付・紹介)が一致しているかを確認し、同名の別会社の評価と取り違えないよう注意してください。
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
              テイクサービスは、24時間受付・出張費と見積もりが無料で、急なエアコントラブルをすぐに相談できる受付窓口です。一方で公式に掲載されている料金は最低料金（修理8,800円〜など）で最終金額は現地見積もりのため、施工は加盟店が行うため品質や保証は担当店により差があります。依頼時には「総額見積もりを書面で」「保証期間の確認」「カード可否の確認」の3点を確認することで、紹介型サービスに伴う主な懸念点に対処できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコン修理は症状によって費用が変わります。急ぎでない場合は、複数の業者から見積もりを取り、料金と対応を比較して選ぶことをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">急なエアコントラブルでお困りの方へ</p>
              <p className="text-sky-100 text-sm mb-5">相談・見積もりで、症状と費用の目安をご確認ください。</p>
              <div className="flex justify-center mb-5">
                <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NKMSH" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www25.a8.net/svt/bgt?aid=260628928534&wid=013&eno=01&mid=s00000014894010006000&mc=1" /></a>
              </div>
              <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NJK7M" target="_blank" rel="sponsored nofollow" className="ac-btn ac-btn-cta px-10 py-4 text-lg">
                テイクサービス公式サイトを見る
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
      <StickyCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8TXR2Q+36X8+1NJK7M" label="テイクサービス公式サイトを見る" />
</article>
    </>
  );
}
