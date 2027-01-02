import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";
import { StickyCta, MiniCta } from "@/app/components/AffCta";
import FelmatBanner from "@/app/components/FelmatBanner";

export const metadata: Metadata = {
  title:
    "おそうじLabo（おそうじラボ）の口コミ・評判｜セーフリー31件の内訳と大阪・兵庫の料金【2026年12月】",
  description:
    "大阪・兵庫のエアコンクリーニング「おそうじLabo」の口コミを、セーフリーの31件（総合4.40・2027年1月3日確認）と公式掲載の声15件の内訳で整理しました。料金、対応エリア、受付時間、利用前の注意点もご説明します。",
  alternates: { canonical: "/company/osoji-labo" },
};

const UPDATED = "2027年1月3日";

const toc = [
  { id: "summary", label: "おそうじLaboとは" },
  { id: "latest", label: "2027年1月の最新料金・キャンペーン" },
  { id: "review-summary", label: "口コミ総評" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の内訳" },
  { id: "bad", label: "気になる点・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "flow-detail", label: "流れの詳細と作業時間の目安" },
  { id: "menu-detail", label: "機種・メニュー別の対応範囲" },
  { id: "payment", label: "支払い方法・キャンセル規定" },
  { id: "checklist", label: "申し込み前に確認すべきチェックポイント" },
  { id: "confusion", label: "同名・類似業者との混同に注意" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "おそうじLaboはエアコン修理にも対応していますか？",
    a: "おそうじLaboはエアコンクリーニング(分解洗浄)を中心としたサービスです。故障の修理ではなく、内部のカビ・ホコリ・汚れを洗い流して、ニオイや効きの改善を目指すサービスである点に注意してください。故障の場合は修理業者への相談が必要です。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "大阪府全域(大阪市全域、東大阪市、枚方市、豊中市、堺市ほか)と、兵庫県の一部(尼崎市、伊丹市、西宮市、宝塚市、芦屋市、川西市、猪名川町)に対応しています。地域密着型のため、対応エリアが大阪・兵庫に限られている点にご留意ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトでは、ノーマルタイプのエアコンが初回限定8,800円(2台目以降7,800円/台)、お掃除機能付きが初回限定17,000円(2台目以降16,000円/台)と案内されています。室外機洗浄は+3,300円/台。価格はキャンペーン等で変わるため、申し込み時に最新の料金をご確認ください。",
  },
  {
    q: "受付時間と連絡までの時間を教えてください。",
    a: "電話受付は10:00〜19:00、LINEは24時間受付とされています。問い合わせ後は、最短で当日中に連絡があると案内されています。",
  },
  {
    q: "作業は外注ではなく自社で行われますか？",
    a: "公式サイトでは「100%自社作業」で外注しないと案内されています。自社スタッフが対応するため、作業品質や接客にばらつきが生じにくいとされています。",
  },
  {
    q: "キャンセルや日程変更はいつまでできますか？",
    a: "キャンセル・日時変更は前々日までと公式サイトに明記されています。お客様都合によるキャンセル・日時変更には、予約日の前日は見積もり料金の50%、当日は100%のキャンセル料が発生します。不在などで作業ができなかった場合も、同様のキャンセル料がかかります（2027年1月3日公式確認）。予定が確定していない場合は、前々日までにご連絡ください。",
  },
  {
    q: "クレジットカード払いはいつ支払いますか？",
    a: "銀行振込・クレジットカード払いは、原則として作業日の2日前までの前払いと公式サイトに明記されています（2027年1月3日確認）。当日、作業完了後に支払えるのは現金とPayPayです。カード払いを希望される場合は、予約時に前払いの手続き方法をご確認ください。",
  },
  {
    q: "天井埋め込み型や業務用のエアコンも対応していますか？",
    a: "はい。家庭用天井埋め込み型は通常13,800円・初回限定12,800円（2台目以降11,800円）、作業時間90〜120分と案内されています。業務用も壁掛け型（初回12,000円・2台目以降11,000円）、天井埋め込み型・吊り下げ型（初回25,000円・2台目以降24,000円）に対応しています。ただし、業務用のお掃除機能付きは対応外です（いずれも税込・2027年1月3日公式確認）。",
  },
  {
    q: "作業時間はどのくらいかかりますか？",
    a: "公称の作業時間は、ノーマルタイプ60〜90分、お掃除機能付き120〜180分、天井埋め込み型90〜120分、業務用120〜180分です（2027年1月3日確認）。複数台を依頼する場合はその分長くなるため、予約時に全体の所要時間をご確認ください。",
  },
  {
    q: "仕上がりに不満があった場合はどうなりますか？",
    a: "公式サイトには、仕上がりに満足できなければ無料で追加作業を行う旨が記載されています。作業に起因する壁の破損・汚れ・エアコン本体の故障は、加入する損害保険の範囲内で原則対応すると明記されています。ただし、製造終了から約10年経過した機種の故障・不具合は補償されず、経年劣化による故障や臭い・カビの再発も対象外となる場合があります（2027年1月3日確認）。気になる点は、作業完了の確認時にその場でお伝えください。",
  },
  {
    q: "洗浄に使う水場がない場合はどうなりますか？",
    a: "洗浄時の水場はベランダ・風呂場・庭を優先し、使えない場合は洗面台を使用すると公式FAQに記載されています（2027年1月3日確認）。洗浄で使う水道代・電気代は利用者の負担です。水場の状況が特殊な場合は、予約時にお伝えいただくと当日の作業が円滑に進みます。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "おそうじLabo（おそうじラボ）の口コミ・評判｜セーフリー31件の内訳と大阪・兵庫の料金【2026年12月】",
  datePublished: "2026-06-28",
  dateModified: "2027-01-03",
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
          { name: "おそうじLaboの口コミ・評判", href: "/company/osoji-labo" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            おそうじLabo（おそうじラボ）の口コミ・評判
            <br className="hidden md:block" />
            セーフリー31件の内訳と大阪・兵庫の料金【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2027-01-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="osoji-labo" name="おそうじLabo" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンのニオイや効きの悪さが気になる場合には、エアコンクリーニングが選択肢となります。
            本記事では、大阪・兵庫を中心に対応する
            <strong className="font-semibold text-slate-900">おそうじLabo</strong>
            について、公開されている利用者の声、料金の目安、対応エリア、受付時間、メリットと注意点を、中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※おそうじLaboは故障の「修理」ではなく、内部を分解洗浄する「エアコンクリーニング」のサービスです。本記事の口コミは、セーフリー（第三者の比較サイト）に掲載された口コミと公式サイト掲載のお客様の声を、2026年11月16日に件数と内容まで確認して整理したものです。料金や対応内容は時期・地域により変わるため、最新の情報は申し込み時にご確認ください。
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

        <div className="max-w-3xl mx-auto px-5 mt-8">
          <div className="flex justify-center mb-4">
            <FelmatBanner slug="osoji-labo" heading="公式サイトのご案内" />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">おそうじLaboとは</h2>
            <p className="leading-8 text-slate-700">
              おそうじLaboは、株式会社ペイストレージが運営する、大阪・兵庫を中心としたエアコンクリーニングサービスです。家庭用エアコン(ノーマルタイプ・お掃除機能付き・天井埋め込み型)から業務用エアコン、ハウスクリーニングまで幅広く対応しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              すべての作業を外注せず「100%自社作業」で行う点が特徴で、損害保険にも加入しています。駐車料金を自社負担とするなど、追加費用が発生しにくい仕組みを掲げています。地域密着型で大阪・兵庫の一部に限定して対応しているため、エリア内にお住まいの方が相談しやすいサービスです。
            </p>
            <FelmatBanner
              slug="osoji-labo"
              heading="おそうじLabo公式サイトで料金・空き状況を確認する"
              note="大阪・兵庫エリアにお住まいの方は、公式サイトで料金と予約可能日をご確認ください。"
            />
          </section>

          <section id="latest" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2027年1月の最新料金・キャンペーン（公式で再確認）</h2>
            <p className="leading-8 text-slate-700 mb-4">
              2027年1月3日に公式サイト（osojilabo.com）で、料金・キャンペーン・対応エリアを再確認しました。料金は「通常価格」「初回限定価格」「2台目以降」の3種類で表示されています（税込）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {["機種", "通常", "初回限定", "2台目以降", "作業時間"].map((h) => (
                      <th key={h} className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["ノーマルタイプ", "9,800円", "8,800円", "7,800円", "60〜90分"],
                    ["お掃除機能付き", "18,000円", "17,000円", "16,000円", "120〜180分"],
                    ["家庭用天井埋め込み型", "13,800円", "12,800円", "11,800円", "90〜120分"],
                    ["業務用壁掛け型", "13,000円", "12,000円", "11,000円", "120〜180分"],
                    ["業務用天井埋め込み型・吊り下げ型", "26,000円", "25,000円", "24,000円", "120〜180分"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      {r.map((v, i) => (
                        <td key={i} className={`border border-slate-300 px-3 py-2 ${i === 0 ? "font-semibold min-w-[8rem]" : "whitespace-nowrap"}`}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[0.95rem] leading-7 text-slate-700">
              業務用エアコンは、いずれの型もお掃除機能付きの機種には対応していないと案内されています。業務用の室外機洗浄は1台＋3,300円、大型の室外機は1台＋8,800円です。
            </p>
            <h3 className="mt-6 mb-3 text-lg font-bold text-slate-900">複数台のセット料金（ノーマルタイプ・税込）</h3>
            <p className="leading-8 text-slate-700 mb-3">
              公式サイトでは、ノーマルタイプを複数台まとめて依頼する場合の合計額が台数別に掲載されています。2台目以降は1台7,800円の扱いで、お掃除機能付きを含める場合は該当する1台につき8,200円が加算されます（2027年1月3日・公式確認）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {["台数", "合計（通常）", "お掃除機能付きを含む場合"].map((h) => (
                      <th key={h} className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["2台", "17,600円", "該当1台につき＋8,200円"],
                    ["3台", "25,400円", "該当1台につき＋8,200円"],
                    ["4台", "33,200円", "該当1台につき＋8,200円"],
                    ["5台", "41,000円", "該当1台につき＋8,200円"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      {r.map((v, i) => (
                        <td key={i} className={`border border-slate-300 px-3 py-2 ${i === 0 ? "font-semibold" : "whitespace-nowrap"}`}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">※初めて依頼する場合は、上記の合計から1,000円引きと案内されています。電話予約の500円引きとの併用可否は、予約時にご確認ください。</p>
            <ul className="mt-4 space-y-2 text-slate-700 text-[0.95rem] leading-7">
              <li>・<strong className="font-semibold">実施中の特典</strong>：抗菌・防カビコート無料（終了時期は未定と案内）／電話予約で500円オフ／セット注文の初回1,000円オフ／室外機洗浄の依頼で防虫キャップ無料取付</li>
              <li>・<strong className="font-semibold">お掃除機能付きの例外</strong>：富士通「ノクリアX」・三菱「FZシリーズ」・パナソニック「CS-638CEX2-W」は一律27,000円（税込・作業約3〜4時間）です。シャープ「エアレスト」・三菱「霧ヶ峰 FZシリーズ」・パナソニック「CS-22DEXJ」は対応できないと案内されています。三菱のFZシリーズは両方に記載があるため、型番を伝えて予約時にご確認ください（2027年1月3日確認）</li>
              <li>・<strong className="font-semibold">予約状況</strong>：公式サイトでは「1月の予約が埋まり始めている」と案内されています（2027年1月3日確認）。希望日がある場合は、早めに空き日程をご確認ください</li>
              <li>・<strong className="font-semibold">対応エリア</strong>：大阪府（大阪市全域ほか）、兵庫県の尼崎市・伊丹市・西宮市・宝塚市・芦屋市・川西市・猪名川町</li>
              <li>・<strong className="font-semibold">受付</strong>：電話 10:00〜19:00（050-8893-3636）／LINE 24時間</li>
              <li>・<strong className="font-semibold">補償</strong>：作業に起因する壁の破損・汚れや本体故障は、加入する損害保険の範囲内で対応すると案内。製造終了から約10年経過した機種などは対象外です（詳細は「支払い方法・キャンセル規定」に記載）。仕上がりに不満があれば無料で追加作業、作業は外部委託なしの自社スタッフ</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">出典：おそうじLabo公式サイト（料金表・セット料金・特典・予約状況・特定商取引法に基づく表記。いずれも2027年1月3日確認）。特典の内容・期間は変わる場合があります。申し込み時に最新の金額をご確認ください。</p>
          </section>

          <section id="review-summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ総評（出典ベース）</h2>
            <p className="leading-8 text-slate-700">
              第三者のサイトで件数がまとまっているのは、比較サイト<strong className="font-semibold">セーフリーの31件（総合評価4.40）</strong>です（2027年1月3日確認）。件数は2026年11月16日の確認時と同じで、総合評価は4.38から4.40に変わりました。運営会社名（株式会社ペイストレージ）と所在地（大阪市中央区南船場）が当サイトの調べと一致しており、同じ事業者の掲載です。2026年11月16日に内容を読んだ28件は、すべて★4または★5で、★3以下の口コミはありませんでした。28件のうち15件がエアコンクリーニングの口コミで、分解した内部の汚れを見せてもらえたこと、ニオイが消えたこと、お手入れ方法の説明を評価する内容が中心です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              一方で、セーフリーは写真付きの口コミにキャッシュバックの謝礼を設けています（同社の案内）。また、エキテンのページは口コミ本文0件のまま（2026年10月23日確認。11月16日はアクセスが遮断され再確認できませんでした）、みん評・くらしのマーケットには該当ページが見つかっていません（くらしのマーケットの「おそうじラボ」は大分県別府市の別の店舗です。後述）。低評価の口コミがないことを「不満がない」と断定できる材料はないため、申し込み時に<strong className="font-semibold">「オプション込みの総額」「作業範囲」「仕上がりに不満があった場合の対応」</strong>を事前に確認されることをおすすめします。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "おそうじLabo"],
                    ["運営会社", "株式会社ペイストレージ"],
                    ["サービス内容", "エアコンクリーニング／業務用エアコン洗浄／ハウスクリーニング 等"],
                    ["対応エリア", "大阪府全域、兵庫県の一部(尼崎・伊丹・西宮・宝塚・芦屋・川西・猪名川町)"],
                    ["受付時間", "電話 10:00〜19:00／LINE 24時間受付"],
                    ["連絡の早さ", "最短で当日中に連絡(公称)"],
                    ["施工体制", "100%自社作業・損害保険加入"],
                    ["支払い方法", "現金／銀行振込／クレジットカード(VISA・Mastercard・Amex)／PayPay"],
                    ["電話番号", "050-8893-3636(公式記載)"],
                    ["公式サイト", "osojilabo.com"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の内訳</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作は行わず、件数と内容を確認した結果のみを掲載しています。2026年11月16日に、セーフリーの掲載口コミ（「もっと見る」で表示できた28件すべて）と、公式サイト掲載のお客様の声15件を読みました。なお、ユアマイスターに掲載のある「株式会社おそうじラボ」は東京の別法人のため（後述）、同社の口コミは本記事では扱っていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {["掲載先", "件数・評価", "内訳"].map((h) => (
                      <th key={h} className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">セーフリー（第三者の比較サイト）</td>
                    <td className="border border-slate-300 px-3 py-2">31件・総合4.40（2027年1月3日確認）。★別の割合は★5 85%・★4 14%・★3以下 0%（2026年11月16日確認）</td>
                    <td className="border border-slate-300 px-3 py-2">表示28件（投稿日 2026年3月21日〜8月4日）：★5 24件・★4 4件。分野別はエアコンクリーニング15件（★5 13・★4 2）、水回り4件、お風呂4件、キッチン2件、不動産賃貸2件、窓1件</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">公式サイト（運営会社が掲載）</td>
                    <td className="border border-slate-300 px-3 py-2">15件・すべて★5</td>
                    <td className="border border-slate-300 px-3 py-2">日付は2025年10月〜11月。投稿者名・地域の記載はありません</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">エキテン</td>
                    <td className="border border-slate-300 px-3 py-2">口コミ本文0件</td>
                    <td className="border border-slate-300 px-3 py-2">2026年10月23日確認。11月16日はアクセスが遮断され再確認できませんでした</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">セーフリーのエアコンクリーニング15件に見られる内容</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>・分解した内部の汚れを見せてもらえた、ニオイ・カビがなくなったという内容が複数あります</li>
                <li>・作業後に、お手入れ方法や室外機の手入れを教わったという内容があります</li>
                <li>・外注ではなく自社スタッフが来ることを決め手にしたという口コミが1件あります</li>
                <li>・室外機洗浄に付く防虫キャップの無料取付に触れた口コミが1件あります</li>
                <li>・「予約は少し先になりました」と、希望日に入りにくかったことに触れた口コミが1件あります</li>
              </ul>
              <p className="mt-3 text-xs text-slate-500">※★4の口コミでは、項目別評価の「料金」を3とした投稿が2件ありました。セーフリーの★別の割合（85%・14%）は、ページの表示をそのまま記載しています。</p>
            </div>
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-bold text-slate-700 text-sm mb-2">公式サイト掲載の声について</p>
              <p className="text-[0.9rem] leading-7 text-slate-600">
                15件はいずれも運営会社が選んで掲載したもので、第三者による検証はできません。また、「料金説明も分かりやすく、追加費用もなく安心でした」「普段の使い方やカビ予防の方法も教えていただきました」「次回もこちらに依頼します」の3つの文は、それぞれ15件のうち3件に同じ文面で入っています。
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-bold text-slate-700 text-sm mb-2">参照元（口コミの内容は2026年11月16日、セーフリーの件数と総合評価は2027年1月3日に確認）</p>
              <ul className="space-y-2 text-[0.9rem] leading-7 text-slate-600">
                <li>・<a href="https://safely.co.jp/hc/member/osojilabo/" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">セーフリー（おそうじLaboの口コミ・評判ページ）</a>——会社概要欄の運営会社・所在地が公式と一致</li>
                <li>・公式サイト（osojilabo.com）トップページの「お客様の声」</li>
                <li>・<a href="https://www.ekiten.jp/shop_27504638/" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">エキテン（おそうじLabo店舗ページ）</a>——2026年10月23日確認時点で口コミ本文0件</li>
              </ul>
              <p className="mt-3 text-xs text-slate-400">※みん評・くらしのマーケットでは該当ページを確認できていません（みん評は11月16日にアクセスが遮断され、検索できませんでした）。評価は時期・担当スタッフにより異なります。</p>
            </div>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">気になる点・利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              地域密着型のサービスという性質上、
              <strong className="font-semibold">対応エリアが大阪・兵庫の一部に限られる</strong>
              点にご留意ください。申し込み時には、次の点を確認することをおすすめします。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>対応エリアが大阪・兵庫の一部に限られているため、エリア外では利用できません</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>故障の「修理」ではなくクリーニングのサービスのため、目的に合うかをご確認ください</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>繁忙期(夏前など)は予約が取りにくく、希望日に作業できない場合があります</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>キャンペーン料金や初回限定価格は条件・期間が変わるため、申し込み時に最新料金をご確認ください</li>
            </ul>
          </section>

          <MiniCta href="https://t.felmat.net/fmcl?ak=A11875S.1.V1646036.X138222G" label="おそうじLabo公式サイトを見る" lead="口コミの内訳を踏まえてご検討ください。詳細は公式サイトでご確認いただけます" />

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>100%自社作業による、品質や接客のばらつきが生じにくい体制</li>
                  <li>損害保険に加入し、駐車料金は自社負担</li>
                  <li>LINEは24時間受付のため、相談が容易</li>
                  <li>初回限定価格やキャンペーン(抗菌防カビコート無料など)を実施</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリアは大阪・兵庫の一部に限定</li>
                  <li>故障修理ではなくクリーニングのサービス</li>
                  <li>繁忙期は予約が取りにくくなる場合あり</li>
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
                  <li>大阪・兵庫エリアでエアコンクリーニングを依頼したい方</li>
                  <li>外注ではなく自社スタッフによる作業を希望される方</li>
                  <li>ニオイや効きの悪さを、内部洗浄で改善したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリア外(大阪・兵庫以外)にお住まいの方</li>
                  <li>清掃ではなく、故障の修理を依頼したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              おそうじLaboの公式サイトでは、エアコンクリーニングの料金の目安が次のように案内されています(税込・調査時点)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["ノーマルタイプ", "初回限定 8,800円／2台目以降 7,800円(1台)"],
                    ["お掃除機能付き", "初回限定 17,000円／2台目以降 16,000円(1台)"],
                    ["室外機洗浄", "+3,300円(1台)"],
                    ["抗菌防カビコート", "通常+2,200円(キャンペーン時 無料)"],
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
              初回限定価格やキャンペーンは時期によって変わります。台数や機種、オプションによって総額が変わるため、申し込み時に最新の料金と総額をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は公式サイト掲載の目安です。最新の金額は申し込み時にご確認ください。</p>
            <FelmatBanner
              slug="osoji-labo"
              heading="最新の料金・キャンペーンを公式で確認する"
              note="初回限定価格やキャンペーンは時期により変わります。申し込み時に最新料金をご確認ください。"
            />
          </section>

          <MiniCta href="https://t.felmat.net/fmcl?ak=A11875S.1.V1646036.X138222G" label="おそうじLabo公式サイトを見る" lead="料金の詳細と正確な見積もりは、公式サイトの無料相談でご確認いただけます" />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・LINEで相談", "機種や台数、汚れの状況を伝えます。電話は10:00〜19:00、LINEは24時間受付です。"],
                ["日程の調整", "都合の良い日時を調整します。問い合わせ後は、最短で当日中に連絡があります。"],
                ["訪問・養生", "自社スタッフが訪問し、周囲を養生します。"],
                ["分解洗浄", "エアコンを分解し、内部のカビ・ホコリを洗浄します。"],
                ["動作確認・支払い", "仕上がりと動作を確認し、支払いをして完了です。"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">流れの詳細と作業時間の目安（2027年1月3日 公式確認）</h2>
            <p className="leading-8 text-slate-700">
              公式サイトの案内をもとに、予約から作業完了までの確認事項を時系列で整理しています。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["予約〜前々日", "電話（10:00〜19:00）またはLINE（24時間）で見積もり・予約。問い合わせへの返信は最短当日中です。キャンセル・日時変更は、前々日までに連絡すれば対応可能です"],
                    ["支払いの準備", "銀行振込・クレジットカード払いは、原則として作業日の2日前までに前払い（2027年1月3日確認）。当日払いは現金かPayPayになるため、支払い方法と手続きのタイミングは予約時に決めておくことをおすすめします"],
                    ["当日：訪問・説明", "自社スタッフが訪問し、作業前に内容を説明します。洗浄にはベランダ・風呂場・庭などの水場を使用します（使えない場合は洗面台）"],
                    ["作業", "公称の作業時間はノーマルタイプ60〜90分／お掃除機能付き120〜180分／天井埋め込み型90〜120分／業務用120〜180分"],
                    ["確認・完了後", "仕上がりと動作を確認します。仕上がりに満足できなければ無料で追加作業を行うと案内されています。作業後の不安・疑問に対応するアフターフォローも明記されています"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">※作業時間は公式サイト掲載の目安です。汚れの状態・台数・設置環境により前後します（2027年1月3日確認）。</p>
          </section>

          <section id="menu-detail" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">機種・メニュー別の対応範囲と作業時間（2027年1月3日 公式確認）</h2>
            <p className="leading-8 text-slate-700">
              公式サイトには、家庭用・業務用エアコンとハウスクリーニングのメニューが掲載されています。エアコン関連の主なメニューと公称の作業時間は次のとおりです（税込・調査時点）。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["家庭用ノーマルタイプ", "初回8,800円／2台目以降7,800円（作業60〜90分）"],
                    ["家庭用お掃除機能付き", "初回17,000円／2台目以降16,000円（作業120〜180分）"],
                    ["家庭用天井埋め込み型", "通常13,800円・初回限定12,800円／2台目以降11,800円（作業90〜120分）"],
                    ["業務用壁掛け型", "初回12,000円／2台目以降11,000円（作業120〜180分）"],
                    ["業務用天井埋め込み型・吊り下げ型", "初回25,000円／2台目以降24,000円（作業120〜180分）"],
                    ["オプション", "室外機洗浄+3,300円／業務用の大型室外機洗浄+8,800円／抗菌・防カビコート（キャンペーン時 無料）"],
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
              エアコン以外にも、レンジフード（9,800円〜）・キッチン・浴室・トイレ・洗面所の単品クリーニング、水回りセット（28,800円〜）、在室・空室のまるごとクリーニング、ベランダ・バルコニー清掃まで対応メニューが公開されています。エアコンクリーニングとあわせて依頼する場合は、合計金額と全体の所要時間を予約時にご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金・メニューは公式サイト掲載の内容（2027年1月3日確認）。キャンペーン等により変わる場合があります。</p>
          </section>

          <section id="payment" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">支払い方法・キャンセル規定・補償（2027年1月3日 公式確認）</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["支払い方法", "現金／銀行振込／クレジットカード（VISA・Mastercard・American Express）／PayPay"],
                    ["支払いタイミング", "銀行振込・カード払いは、原則として作業日の2日前までに前払い（振込手数料は利用者負担）。現金・PayPayは当日、作業完了後に支払い（公式明記）"],
                    ["キャンセル・日時変更", "前々日までの連絡で対応（公式明記）"],
                    ["キャンセル料", "お客様都合によるキャンセル・日時変更は、予約日の前日が見積もり料金の50%、当日が100%。不在などで作業ができなかった場合も同様のキャンセル料が発生（公式明記）"],
                    ["補償の範囲", "作業に起因する本体の故障や壁の破損・汚損は、加入する損害保険の範囲内で原則対応"],
                    ["補償の対象外", "経年劣化・サビなど既存の不具合による故障、臭いやカビの再発は対象外となる場合あり。製造終了から約10年経過した機種の故障・不具合は補償なし（故意・重過失の場合を除く）"],
                    ["駐車料金", "おそうじLaboが負担。有料コインパーキングを使う場合も実費を負担（公式明記）"],
                    ["水道代・電気代", "洗浄で使う分は利用者の負担（公式明記）"],
                    ["完全に分解できない場合", "機種や設置状況によっては、安全上の理由で部分洗浄となることがある。その際の料金（返金・一部返金など）は、状況に応じて説明のうえ対応（公式明記）"],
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
              キャンセル料は<strong className="font-semibold">前日が見積もり料金の50%、当日が100%</strong>と規定されているため、予定が確定していない場合は前々日までにご連絡ください。カード払い・銀行振込は作業日の2日前までの前払いが原則のため、支払い方法は予約時に決めておくことをおすすめします。年式の古いエアコンは補償の対象外となる場合があるため、製造年を確認し、予約時にお伝えください。駐車料金が自社負担と明記されている点は、駐車場の確保が難しい都市部のマンションなどで利点となります。
            </p>
          </section>

          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み前に確認すべきチェックポイント</h2>
            <p className="leading-8 text-slate-700 mb-4">
              料金の目安の表に記載した初回限定価格・オプションについて、実際に申し込む際の確認事項を整理しています。予約の連絡時に次の6点を確認しておくことで、当日の認識の相違を防げます。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>初回限定価格の適用条件</strong>——「初回」がどの単位で適用されるか（世帯か・キャンペーン期間か）、2台目以降の価格とあわせて総額で確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>オプション込みの総額</strong>——室外機洗浄（+3,300円）・抗菌防カビコートを付けるかどうかを先に決め、台数分の合計を見積もりで確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>キャンペーンの期限</strong>——抗菌・防カビコート無料などのキャンペーンは時期で変わるため、申し込み時点で適用されるかを確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>支払い方法と前払いの期限</strong>——カード・振込は原則として作業日の2日前までの前払いのため、手続きの方法を予約時に確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>補償の適用手順</strong>——作業に起因する壁の破損・汚れ・本体の故障は、損害保険の範囲内で原則対応と明記されています。製造終了から約10年経過した機種などは対象外のため、製造年を伝え、万一の際の連絡先・手順とあわせて作業前に確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑥</span><span><strong>対応エリアの確認</strong>——大阪府全域と兵庫県の一部が対象で、近郊は「要相談」。エリアの境界付近にお住まいの場合は、最初に確認します</span></li>
            </ul>
          </section>

          <section id="confusion" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">同名・類似業者との混同に注意</h2>
            <p className="leading-8 text-slate-700 mb-4">
              東京都には<strong className="font-semibold">「株式会社おそうじラボ」という同名（表記違い）の別法人</strong>が実在し、ハウスクリーニング予約サイトの<a href="https://yourmystar.jp/suppliers/osoujilab/" target="_blank" rel="nofollow noopener" className="text-sky-700 underline">ユアマイスターに出店</a>しています（壁掛けエアコンクリーニングの口コミ1件・評点5.0／2026年8月1日時点）。カタカナ・英字の表記のみが異なる名称のため、ユアマイスター上の高評価口コミを大阪の「おそうじLabo」のものと誤認しやすい状況ですが、<strong className="font-semibold">両者は別の会社</strong>です。本記事でも東京の同名法人の口コミは、大阪のおそうじLaboの評価として扱っていません。
            </p>
            <p className="leading-8 text-slate-700">
              また「おそうじラボ」で検索すると、<strong className="font-semibold">宮城県仙台市の「スッキリおそうじラボ」</strong>（ミツモアで評価4.9・口コミ87件、2026年10月23日確認）や、全国チェーンの「おそうじ本舗」の口コミページも上位に表示されます（2026年10月14日確認）。いずれも本記事のおそうじLaboとは別の事業者であり、口コミの件数や評点も別個のものです。
            </p>
            <p className="leading-8 text-slate-700 mt-4">
              「おそうじラボ 口コミ」「おそうじラボ 評判」で検索した場合に上位に表示される口コミページも、2026年11月21日・12月12日に当サイトで確認したところ、いずれも本記事のおそうじLaboとは別の事業者のものでした。
            </p>
            <ul className="mt-3 space-y-2 text-slate-700 leading-7">
              <li>・<strong className="font-semibold">おうちにプロの「おそうじラボ」</strong>：提供会社は東京都豊島区の株式会社おそうじラボ（上記ユアマイスターと同じ東京の別法人）で、対応エリアは東京・神奈川・埼玉・千葉です。口コミは3件・評点4.2で、最新の利用日は2017年6月です</li>
              <li>・<strong className="font-semibold">くらしのマーケットの「おそうじラボ」</strong>：店舗の所在地は大分県別府市で、ハウスクリーニングの口コミ22件・評点4.72が掲載されています</li>
              <li>・<strong className="font-semibold">「お掃除ラボ〜tsubasa〜」</strong>：埼玉県川越市のハウスクリーニング事業者の公式サイトで、同サイトの口コミページはこの事業者のものです</li>
              <li>・<strong className="font-semibold">ユアマイスターの「ハウスクリーニング ラボ」</strong>：所在地は大阪府枚方市で、対応地域は大阪府北部・東部と大阪市、奈良県生駒市・奈良市です。口コミは63件（総合評価は店舗ページで4.75、口コミ一覧で4.74と表示）で、最新の投稿は2020年5月です（2026年12月12日確認）。名称が似ており同じ大阪府内の事業者ですが、運営元・所在地がおそうじLabo（大阪市中央区・株式会社ペイストレージ）と異なるため、別の事業者として扱っています</li>
            </ul>
            <p className="leading-8 text-slate-700 mt-4">
              本記事で扱う「おそうじLabo」は、<strong className="font-semibold">株式会社ペイストレージ運営・大阪市中央区南船場拠点・公式ドメイン osojilabo.com</strong>のサービスです。口コミを調べる際は、運営法人名と所在地（大阪か東京か）が一致しているかをご確認ください。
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
              おそうじLaboは、大阪・兵庫を中心に「100%自社作業」でエアコンクリーニングを行うサービスです。第三者の比較サイトのセーフリーでは31件・総合4.40で（2027年1月3日確認）、2026年11月16日に内容を読んだ28件はすべて★4以上でした。エアコンクリーニングの口コミでは、汚れを見せてもらえたこと、ニオイの解消、お手入れ方法の説明を評価する内容が中心です。ただし、セーフリーには写真付き口コミへの謝礼があり、公式サイト掲載の声15件は運営会社が選んだものです。対応エリアが大阪・兵庫の一部に限られている点や、故障の修理ではなくクリーニングのサービスである点にご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金は機種・台数・オプションで変わります。初回限定価格やキャンペーンは時期で変動するため、申し込み時に総額を確認し、納得したうえで依頼されることをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">大阪・兵庫エリアにお住まいの方は、公式サイトで料金と空き状況をご確認ください。</p>
              <a href="https://t.felmat.net/fmcl?ak=A11875S.1.V1646036.X138222G" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">
                おそうじLabo公式サイトを見る
              </a>
              <p className="mt-4 text-xs text-sky-200">※本リンクはプロモーション（PR）です。</p>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場と業者別の口コミ" },
                { href: "/company/r-cleaning/", label: "アールクリーニングの口コミ・評判" },
                { href: "/company/seifu-ac/", label: "エアコンクリーニング清風の口コミ・評判" },
                { href: "/company/duskin-servicemaster/", label: "ダスキン サービスマスターの口コミ・評判" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      <StickyCta href="https://t.felmat.net/fmcl?ak=A11875S.1.V1646036.X138222G" label="おそうじLabo公式サイトを見る" />
</article>
    </>
  );
}
