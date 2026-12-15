import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import FelmatBanner from "@/app/components/FelmatBanner";

// 2026-12-14 新設（ASP felmat 9631 の承認分・施主方針「承認済みは紹介を作ってリンクを置く」）。
// 事実は公式サイト https://www.hoycambiomibombilla.com/ （トップ・/about/・/price/・/flow/・/company/）を 2026-12-14 に確認したもののみ。
// 公式の「お客様満足度98％以上」（2016年7月の自社受付調査）と口コミ本文は、古い自社調査・自社掲載のため転記しない。

export const metadata: Metadata = {
  title:
    "ハウスクリーニング110番の料金・運営会社｜エアコン分解洗浄15,200円〜と依頼の流れを公式で確認【2026年12月】",
  description:
    "ハウスクリーニング110番（運営：シェアリングテクノロジー株式会社）のエアコン分解洗浄（税込15,200円〜・自動おそうじ付き19,600円〜）、ほかの場所の料金、24時間365日の受付、加盟店が作業する仕組みと依頼の流れを、2026年12月14日に公式サイトで確認してご説明します。",
  alternates: { canonical: "/company/house-cleaning-110/" },
};

const UPDATED = "2026年12月16日";
const CHECKED = "2026年12月14日確認";
const OFFICIAL = "https://www.hoycambiomibombilla.com/";

const toc = [
  { id: "summary", label: "ハウスクリーニング110番の概要" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "reviews", label: "口コミ・評判の確認状況" },
  { id: "price", label: "エアコンクリーニングとほかの場所の料金" },
  { id: "flow", label: "相談から作業完了までの流れ" },
  { id: "check", label: "依頼前にご確認いただきたい点" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "ハウスクリーニング110番の口コミ・評判はどこで確認できますか？",
    a: "口コミを紹介する記事や投稿欄のあるページはありますが、当サイトが2026年12月16日に検索上位のページを確認した範囲では、利用者の投稿を件数と日付つきで読める第三者のページは見つかりませんでした。EPARKくらしのレスキューの掲載ページには投稿の表示がなく、生活110番の掲載ページは口コミ0件です。作業は加盟店が行うため、見積もりの際に訪問する加盟店の名前を確認し、その店舗の口コミをお調べいただく方法が確実です。",
  },
  {
    q: "ハウスクリーニング110番のエアコンクリーニングはいくらですか？",
    a: "公式サイトの料金表では、エアコン分解洗浄が13,818円〜（税込15,200円〜）、自動おそうじ付きのエアコン分解洗浄が17,818円〜（税込19,600円〜）です。一部地域では出張費用が発生する場合があると記載されています（2026年12月14日確認）。",
  },
  {
    q: "運営会社はどこですか？",
    a: "公式サイトの「運営企業」には、シェアリングテクノロジー株式会社（愛知県名古屋市中村区名駅1-1-1 JPタワー名古屋19F・代表取締役CEO 片山善隆）と記載されています。同社は「生活110番」の運営会社です（2026年12月14日確認）。",
  },
  {
    q: "ハウスクリーニング110番のスタッフが作業するのですか？",
    a: "公式サイトには「ご発注の際は契約先は当社加盟店になります」と記載されており、作業は加盟店のスタッフが行います。ハウスクリーニング110番は相談を受け付け、加盟店を紹介する仕組みです。",
  },
  {
    q: "見積もりは無料ですか？",
    a: "公式サイトでは現地調査とお見積りを無料としています。ただし、対応エリア・加盟店・現場状況により、事前に確認したうえで調査・見積もりに費用がかかる場合があるとも記載されています（2026年12月14日確認）。",
  },
  {
    q: "見積もり後に追加料金はかかりますか？",
    a: "公式サイトでは、現地調査のうえで見積もりを出すため、お見積り後に追加料金が発生することはないと案内しています。見積もりの内容を確認してから依頼するかを検討でき、見積もりのみの利用やキャンセルもできると記載されています（2026年12月14日確認）。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ハウスクリーニング110番の料金・運営会社・依頼の流れ",
  datePublished: "2026-12-14",
  dateModified: "2026-12-16",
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

const h2Cls = "text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5";
const linkCls = "text-sky-700 underline underline-offset-2";

function Table({ rows, head }: { rows: string[][]; head?: string[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-[0.95rem]">
        {head && (
          <thead>
            <tr className="bg-slate-100">
              {head.map((h) => (
                <th key={h} className="text-left font-semibold text-slate-700 px-4 py-3 border-b border-slate-200">{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
              <th className="text-left align-top font-semibold text-slate-600 px-4 py-3 border-b border-slate-100">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} className="text-slate-700 align-top px-4 py-3 border-b border-slate-100 leading-7">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { name: "業者一覧", href: "/ranking" },
          { name: "ハウスクリーニング110番", href: "/company/house-cleaning-110/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">エアコンクリーニング業者の公式情報</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            ハウスクリーニング110番の料金・運営会社・依頼の流れ
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-16">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-2">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            <strong className="font-semibold text-slate-900">ハウスクリーニング110番</strong>は、「生活110番」を運営するシェアリングテクノロジー株式会社（名古屋市中村区）のハウスクリーニングの相談窓口です。24時間365日電話で相談を受け付け、全国の加盟店がエアコンやキッチン・浴室などの清掃を行います。当サイトでは、公式サイトの料金表・サービスの流れ・運営企業のページを{CHECKED}し、整理しました。
          </p>
          <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">ハウスクリーニング110番の要点（{CHECKED}・税込）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>エアコン分解洗浄：15,200円〜、自動おそうじ付き：19,600円〜</li>
              <li>キッチン・浴室19,600円〜、レンジフード16,300円〜、換気扇・トイレ9,700円〜 など、場所ごとの料金を公式に掲載</li>
              <li>24時間365日・年中無休で受付。日本全国で受付対応</li>
              <li>現地調査とお見積りは無料（エリア・加盟店・現場状況により費用がかかる場合ありと注記）。お見積り後の追加料金なしと案内</li>
              <li>作業と契約の相手は加盟店。運営はシェアリングテクノロジー株式会社（生活110番の運営会社）</li>
            </ul>
          </div>
          <FelmatBanner
            slug="house-cleaning-110"
            heading="ハウスクリーニング110番の公式サイトで料金・受付を確認する"
            note="現地調査とお見積りは無料と公式サイトに記載されています（エリア・加盟店により異なる場合あり）。"
          />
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
            <h2 className={h2Cls}>ハウスクリーニング110番の概要</h2>
            <p className="leading-8 text-slate-700">
              ハウスクリーニング110番は、カーペット・キッチン・換気扇（レンジフード）・洋室・トイレ・エアコン・洗面所・窓などの清掃や、家中をまとめてきれいにする「家まるごとクリーニング」の相談を受け付けるサービスです。受付は24時間365日・年中無休で、早朝・深夜の作業日や立ち会いの希望、女性スタッフの希望などにも合わせるよう心掛けていると公式サイトに記載されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              作業は、シェアリングテクノロジー株式会社の加盟店が行います。生活110番と同じく、窓口が相談を受けて加盟店を案内し、利用者は加盟店と契約する仕組みです。生活110番の仕組みや注意点は<Link href="/company/seikatsu110" className={linkCls}>生活110番の口コミ・評判と運営会社</Link>でご説明しています。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className={h2Cls}>運営会社・基本情報</h2>
            <Table
              rows={[
                ["サービス名", "ハウスクリーニング110番"],
                ["運営会社", "シェアリングテクノロジー株式会社（企業サイト sharing-tech.co.jp）"],
                ["代表者", "代表取締役 CEO 片山 善隆"],
                ["本社所在地", "愛知県名古屋市中村区名駅1-1-1 JPタワー名古屋19F"],
                ["資本金", "7億1,641万円（2026年9月末現在・公式サイトの記載）"],
                ["電話番号", "0120-202-378／0120-201-587（公式サイトの運営企業ページに記載）"],
                ["受付", "24時間365日・年中無休。日本全国で受付対応"],
                ["契約先", "加盟店（「ご発注の際は契約先は当社加盟店になります」と記載）"],
                ["支払い", "各種クレジットカードに対応（手数料がかかる場合、一部加盟店・エリアで使えない場合あり）"],
                ["公式サイト", "hoycambiomibombilla.com"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              公式サイトのドメインはサービス名と一致しないため、検索結果から公式サイトを確かめる際は、運営企業のページにシェアリングテクノロジー株式会社の名前と上記の電話番号が載っているかをご確認ください。同じ「110番」の名前を使う別の事業者もあるため、口コミを調べるときも運営会社名で区別すると確実です。
            </p>
            <p className="mt-2 text-xs text-slate-500 break-all">
              出典：ハウスクリーニング110番「運営企業」https://www.hoycambiomibombilla.com/company/ ・「ハウスクリーニング110番とは」https://www.hoycambiomibombilla.com/about/ （{CHECKED}）
            </p>
          </section>

          <section id="reviews" className="scroll-mt-24">
            <h2 className={h2Cls}>口コミ・評判の確認状況</h2>
            <p className="leading-8 text-slate-700">
              ハウスクリーニング110番の口コミを紹介する記事や、口コミの投稿欄があるページは複数あります。ただし、当サイトが2026年12月16日に「ハウスクリーニング110番」「ハウスクリーニング110番 口コミ」「ハウスクリーニング110番 評判」の検索上位のページを確認した範囲では、利用者の投稿を件数と日付つきで読める第三者のページは見つかりませんでした。主なページの状況は次のとおりです。
            </p>
            <div className="mt-4">
              <Table
                head={["ページ", "口コミの掲載状況（2026年12月16日確認）"]}
                rows={[
                  ["EPARKくらしのレスキュー", "口コミ欄はありますが、投稿の表示はありません"],
                  ["生活110番（同じ運営会社）", "口コミ0件"],
                  ["AnyLIFE（紹介記事）", "利用者へのインタビューとして、良い口コミと悪い口コミを1件ずつ掲載。利用時期の記載はありません"],
                  ["kk-bless.com（紹介記事）", "口コミの傾向を紹介。評価は「みん評などの口コミをもとにした、独自評価」と記載され、評価の算出に使った件数の記載はありません"],
                  ["公式サイト「お客様の声」", "運営会社が自社で掲載している感想です"],
                ]}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 break-all">
              出典：https://rescue.epark.jp/detail/3647 ・ https://www.seikatsu110.jp/service/clean/cl_house/681092/ ・ https://anylife.jp/house-cleaning/house-cleaning-110/ ・ https://kk-bless.com/article/housecleaning110ban-kuchikomi/ ・ https://www.hoycambiomibombilla.com/voice/ （2026年12月16日確認）
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              件数や投稿日を確かめられないため、当サイトではこれらを評価の根拠とせず、良い・悪いの判断は控えています。検索結果には「おそうじ110番」など名前の似た別の事業者の口コミも表示されますので、運営会社名をご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              作業の質や対応は、訪問する加盟店によって変わります。見積もりの際に加盟店名を確認し、その店舗の口コミ・作業範囲・総額・作業後の補償を比べたうえで判断されることをおすすめします。同じ運営会社の評判は<Link href="/company/seikatsu110" className={linkCls}>生活110番の口コミ・評判</Link>、口コミの件数が多い事業者は<Link href="/company/osouji-honpo/" className={linkCls}>おそうじ本舗の口コミ・評判</Link>に掲載しています。
            </p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className={h2Cls}>エアコンクリーニングとほかの場所の料金</h2>
            <Table
              head={["メニュー", "料金（税抜）", "料金（税込）"]}
              rows={[
                ["エアコン分解洗浄", "13,818円〜", "15,200円〜"],
                ["エアコン分解洗浄（自動おそうじ付き）", "17,818円〜", "19,600円〜"],
                ["キッチン", "17,818円〜", "19,600円〜"],
                ["レンジフード", "14,818円〜", "16,300円〜"],
                ["換気扇", "8,818円〜", "9,700円〜"],
                ["浴室", "17,818円〜", "19,600円〜"],
                ["浴室エプロン内部清掃（オプション）", "+4,000円〜", "+4,400円〜"],
                ["洗面所", "12,818円〜", "14,100円〜"],
                ["トイレ", "8,818円〜", "9,700円〜"],
                ["ベランダ", "8,818円〜", "9,700円〜"],
                ["窓（1枚）", "2,000円〜", "2,200円〜"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              料金はいずれも「〜」の表記で、正確な金額は加盟店の現地調査後の見積もりで決まります。公式サイトには、一部地域では出張費用が発生する場合があると記載されています。お掃除機能（自動おそうじ）が付いているかで料金が4,400円（税込）変わるため、見積もりの前にリモコンや型番で確認しておくと安心です（見分け方は<Link href="/guide/auto-clean-function/" className={linkCls}>お掃除機能付きエアコンの解説</Link>）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              ほかの事業者の壁掛けエアコンの公式料金は<Link href="/guide/cheap-cleaning/" className={linkCls}>エアコンクリーニングを安く頼む方法</Link>、相場は<Link href="/cost/cleaning-fee/" className={linkCls}>エアコンクリーニング料金の比較</Link>に掲載しています。
            </p>
            <p className="mt-2 text-xs text-slate-500 break-all">出典：ハウスクリーニング110番「料金のご案内」https://www.hoycambiomibombilla.com/price/ （{CHECKED}）</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className={h2Cls}>相談から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["無料相談", "電話で状況を伝えます。受付は24時間365日です。"],
                ["加盟店による現地での見積もり", "加盟店のスタッフが現地調査を行い、作業内容の説明と見積もりを提示します。"],
                ["検討", "予算やほかの事業者と比べて、依頼するかを検討します。見積もりのみの利用もできると記載されています。"],
                ["作業日の確定", "都合に合わせて作業日を決めます。"],
                ["作業", "加盟店のスタッフが訪問し、作業内容の説明のあとに清掃を行います。"],
                ["支払い", "作業完了の報告のあとに、見積もり時の料金を支払います。加盟店によっては作業前の支払いを求められる場合があります。"],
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
            <p className="mt-2 text-xs text-slate-500 break-all">出典：ハウスクリーニング110番「ご相談から作業完了まで」https://www.hoycambiomibombilla.com/flow/ （{CHECKED}）</p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className={h2Cls}>依頼前にご確認いただきたい点</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>作業と契約の相手は加盟店です。訪問した加盟店の名前と、見積もりの総額・作業範囲を書面で受け取ってから依頼すると、後から確認しやすくなります。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>現地調査・見積もりは原則無料ですが、エリア・加盟店・現場状況により費用がかかる場合があると公式サイトに記載されています。費用がかかる場合は事前に確認があるとされています。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>一部地域では出張費用が発生する場合があります。見積もりの際に出張費が含まれているかをご確認ください。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>分解の範囲は事業者によって異なります。違いは<Link href="/guide/disassembly-cleaning/" className={linkCls}>完全分解洗浄と通常洗浄の違い</Link>、依頼時のトラブルを避ける方法は<Link href="/guide/cleaning-failure/" className={linkCls}>エアコンクリーニングの失敗例と対策</Link>でご説明しています。</span></li>
            </ul>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className={h2Cls}>よくある質問</h2>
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
            <h2 className={h2Cls}>まとめ</h2>
            <p className="leading-8 text-slate-700">
              ハウスクリーニング110番は、生活110番を運営するシェアリングテクノロジー株式会社のハウスクリーニングの相談窓口で、エアコン分解洗浄は15,200円〜（税込）、自動おそうじ付きは19,600円〜（税込）です。24時間365日受け付けており、加盟店の現地調査で見積もりを確認してから依頼でき、見積もり後の追加料金はないと案内しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコンとキッチン・浴室などをまとめて相談したい方や、夜間・休日に問い合わせたい方に向いています。作業する加盟店によって支払い方法や出張費の扱いが異なる場合があるため、見積もりの際に総額とあわせてご確認ください。
            </p>
            <FelmatBanner
              slug="house-cleaning-110"
              heading="エアコンのニオイ・汚れが気になる方へ"
              note="ご依頼前に、公式サイトにて最新の料金と受付をご確認ください。"
            />
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニング料金の比較" },
                { href: "/company/seikatsu110", label: "生活110番の口コミ・評判と運営会社" },
                { href: "/company/osouji-nikotto/", label: "おそうじニコッとの料金・運営会社" },
                { href: "/company/kajitaku/", label: "カジタクの会社情報" },
                { href: "/company/duskin-servicemaster/", label: "ダスキンの会社情報" },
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
