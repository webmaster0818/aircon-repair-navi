import type { Metadata } from "next";
import { StickyCta, MiniCta } from "@/app/components/AffCta";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";
import AffiliateBanner from "@/app/components/AffiliateBanner";

export const metadata: Metadata = {
  title:
    "エアコンクリーニング清風（せいふう）の評判・料金｜第三者の口コミはユアマイスター24件・エキテン1件・運営会社と対応エリア【2026年12月】",
  description:
    "エアコンクリーニング専門店「清風」の評判（ユアマイスター2店舗で計24件・エキテン1件）、税込・定額の料金、対応エリア、受付時間、メリットと利用前の注意点を中立的な立場で解説します。",
  alternates: { canonical: "/company/seifu-ac" },
};

const UPDATED = "2026年12月25日";

const toc = [
  { id: "summary", label: "エアコンクリーニング清風とは" },
  { id: "latest", label: "2026年10月の確認結果（運営会社・料金・保証）" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の確認結果" },
  { id: "bad", label: "気になる点・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "flow-detail", label: "予約から作業完了までの流れ（詳細版）" },
  { id: "menu-detail", label: "機種・メニュー別の対応範囲" },
  { id: "payment", label: "支払い方法・キャンセル規定" },
  { id: "checklist", label: "申し込み前に確認すべきチェックポイント" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "清風はエアコン修理にも対応していますか？",
    a: "清風はエアコンクリーニング(分解洗浄)の専門店です。故障の修理ではなく、内部のカビ・ホコリ・汚れを落として、ニオイや効きの改善を目指すサービスです。故障の場合は修理業者への相談が必要です。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "関東(東京・神奈川・千葉・埼玉)、関西(大阪・兵庫・京都・奈良)、東海(愛知・静岡)の主要都市圏に対応しています。対応エリアを限定しているため、対象外の地域では利用できない点にご注意ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトでは、家庭用壁掛けスタンダードが13,200円、お掃除機能付きが18,700円、天井埋込カセット型が26,400円(1台・税込)と案内されています。壁掛けは機種タイプで料金が異なり（天井埋込は全タイプ一律）、すべて税込・定額で汚れ具合や作業時間による追加料金はなしと明記されています。業務用は2〜3台で1台あたり33,000円になります(2026年10月14日確認)。最新の料金は申し込み時にご確認ください。",
  },
  {
    q: "お掃除機能付きエアコンも対応できますか？",
    a: "公式サイトでは、お掃除機能付きエアコンについて「ほぼ全機種対応」と案内されています（設置状況により一定の条件あり・2026年10月15日・公式確認）。専門店として年間実績3万台を掲げており、複雑な機種にも対応可能とされています。",
  },
  {
    q: "受付時間はいつですか？",
    a: "受付時間は9時〜18時で、土日祝はお休みと案内されています。受付は平日のみのため、希望日は早めにご相談ください。",
  },
  {
    q: "比較サイトに載っている料金・受付時間と公式サイトの表示が違うのはなぜですか？",
    a: "外部サイトに古い情報が残っているためと考えられます。2026年12月11日に当サイトで確認したところ、公式サイトは壁掛けスタンダード13,200円・お掃除機能付き18,700円（税込）、電話受付は月〜金9:00〜18:00（土日祝休）と表示しています。一方、比較サイト「ベアーズエアコンクリーニング」の清風紹介ページは壁掛け9,600円〜・お掃除機能付き15,800円・受付は月〜土曜日と記載しており、予約サイト「ユアマイスター」の清風の店舗ページも受付を月〜土と表示しています。また、公式のキャンペーンページには「現在、期間限定キャンペーンは実施しておりません。2021年より、キャンペーン価格を通常価格としてご提供しています」と記載されています。外部サイトの金額で予算を組むと実際の請求額と食い違うおそれがあるため、申し込み前に公式サイトの料金表または電話で最新の金額をご確認ください。",
  },
  {
    q: "キャンセルや日程変更はいつまでできますか？",
    a: "サービス前日の正午（12時）までに連絡すればキャンセル・変更できます。それ以降のキャンセルはサービス予定料金の全額（100%）がかかると公式の料金ページに明記されています（2026年8月2日公式確認）。予定が変わる可能性がある場合は、前日の午前中までにご連絡ください。",
  },
  {
    q: "土日祝や夜間の作業にも対応していますか？",
    a: "電話受付は平日9時〜18時のみですが、作業（サービス実施）は日曜・祝日も可能で、年末年始を除き無休と公式FAQに案内されています（2026年8月2日確認）。2026年の年末年始は、12月29日〜2027年1月3日が電話受付と作業の休業で、年内は12月28日18時まで、新年は1月4日9時から営業すると公式トップページに掲載されています。休業中もお問い合わせフォームは利用でき、1月4日から順に連絡するとのことです（2026年12月25日確認）。夜間については、一般家庭では日中〜遅くとも20時ごろまでが目安とされています。",
  },
  {
    q: "クレジットカードで支払えますか？",
    a: "使えますが、前日正午（12時）までにWeb決済（決済代行会社ゼウス経由）を済ませる必要があり、メールアドレスが必須です（2026年8月2日公式確認）。当日の支払いは現金またはPayPayになるため、カード払いを希望される場合は、予約時に手続き方法をご確認ください。",
  },
  {
    q: "古いエアコンでもクリーニングできますか？",
    a: "古いタイプでも洗浄自体は可能とされていますが、製造から約8年経過したエアコンについては洗浄時のトラブルの補償を行っていないと公式FAQに明記されています（2026年8月2日確認）。年式の古い機種は、この点を踏まえたうえで依頼するかをご判断ください。",
  },
  {
    q: "作業中は在宅が必要ですか？",
    a: "はい。公式FAQに「必ずご在宅いただけますようお願いいたします」と記載されています（2026年8月2日確認）。作業中は、立ち会いと別室での待機のいずれでも差し支えありません。また、浴室やベランダなど水が使える場所の提供が必要です。",
  },
  {
    q: "現地での見積もりは必要ですか？",
    a: "不要です。公式FAQに「現地でのお見積りは不要。電話で必要事項を聞かせてもらえれば正式な見積りを提案できる」と記載されています（2026年8月2日確認）。エアコンのメーカー・型番がわかるものを用意して問い合わせると、手続きが円滑に進みます。相談・見積もりは無料です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "エアコンクリーニング清風（せいふう）の評判・料金｜第三者の口コミはユアマイスター24件・エキテン1件・運営会社と対応エリア【2026年12月】",
  datePublished: "2026-06-28",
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
          { name: "エアコンクリーニング清風の口コミ・評判", href: "/company/seifu-ac" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニング清風（せいふう）の口コミ・評判
            <br className="hidden md:block" />
            運営会社・料金・対応エリアの調査結果【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-25">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="seifu-ac" name="エアコンクリーニング清風" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンのニオイや効きが気になる場合には、内部の分解洗浄(エアコンクリーニング)をおすすめします。
            本記事では、エアコンクリーニング専門店
            <strong className="font-semibold text-slate-900">清風(せいふう)</strong>
            について、確認できた口コミの件数、税込・定額の料金、対応エリア、受付時間、メリットと注意点を、中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※清風は故障の「修理」ではなく、内部を分解洗浄する「エアコンクリーニング」の専門店です。口コミは件数と出典を確認できたものだけを掲載しています。料金や対応内容は時期・地域により変わるため、最新の情報は申し込み時にご確認ください。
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
          <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-6 text-center">
            <p className="text-base font-bold text-slate-800 mb-3">公式サイトのご案内</p>
            <div className="flex justify-center mb-4"><a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BXYE9" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www24.a8.net/svt/bgt?aid=260628928539&wid=013&eno=01&mid=s00000020635002006000&mc=1" /></a></div>
            <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BX3J6" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">エアコンクリーニング清風 公式サイトを見る →</a>
            <p className="mt-3 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコンクリーニング清風とは</h2>
            <p className="leading-8 text-slate-700">
              清風は、エアコンクリーニングを専門に手がけるサービスです。家庭用の壁掛けエアコン(スタンダード・お掃除機能付き)から天井埋込カセット型、業務用エアコンまで対応し、室外機洗浄や防カビ・抗菌コートのオプションも用意されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              専門店として年間実績3万台を掲げ、お掃除機能付きもほぼ全機種に対応する点を強みとしています（設置状況により一定の条件あり）。汚れの度合いで追加料金が発生しない税込・定額の料金を採用しており、期間限定キャンペーンに左右されない価格設定である点も特徴です。
            </p>
            <AffiliateBanner
              slug="seifu-ac"
              heading="公式サイトで詳細・料金を確認する"
              note="対応エリア（関東・関西・東海）にお住まいの方は、公式サイトで料金と空き状況をご確認ください。"
            />
          </section>

          <section id="latest" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2026年10月の確認結果（運営会社・料金・保証）</h2>
            <p className="leading-8 text-slate-700 mb-4">
              2026年10月14日に公式サイト（seifu-ac.jp）の料金ページと会社概要を再確認しました。料金は8月の確認時点から変わっていません。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["運営会社", "株式会社アロン（大阪市中央区南船場1-7-8・2012年9月設立）"],
                    ["家庭用壁掛け", "スタンダード13,200円／お掃除機能付き18,700円（税込）"],
                    ["家庭用天井埋込", "26,400円（全タイプ一律）"],
                    ["キャンペーン", "「現在、期間限定キャンペーンは実施しておりません」と案内。2021年以降はキャンペーン価格を通常価格にしているとの説明"],
                    ["追加料金", "汚れ具合・作業時間による追加料金なし（駐車場は実費・上限2,000円）"],
                    ["キャンセル", "前日正午まで無料。それ以降は料金の100%"],
                    ["受付", "平日9:00〜18:00（土日祝休み）・0120-770-102"],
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
              注意すべき点は<strong className="font-semibold">損害保険・作業保証についての記載</strong>です。2026年10月14日時点で、公式サイトのトップページ・料金ページ・会社概要のいずれにも、損害賠償保険や作業後の保証の記載は見つかりませんでした。記載がないことは「保険に入っていない」という意味ではありませんが、万一の破損や水漏れに備えて、<strong className="font-semibold">予約の電話で保険加入の有無と作業後の連絡期限を確認しておく</strong>ことをおすすめします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              口コミについては、店舗情報サイトのエキテンに「エアコンクリーニングの清風（エアコンクリーニングノセイフウ）」の店舗ページがあり、2026年10月23日に直接確認したところ<strong className="font-semibold">評点3.28・口コミ1件</strong>でした。その1件（2024年9月24日投稿・「丁寧」の項目4.50）は、掃除後に冷えが良くなったことへの満足と、翌年も依頼したいという好意的な内容です。このほか、出張サービスの予約サイト「ユアマイスター」にも清風（大阪市中央区南船場・「年間実績3万台」の表記で出店）と「エアコンクリーニング清風 東京支店」の店舗ページがあり、2026年11月24日と12月25日の確認で計24件の口コミが掲載されていました（この間の増減はありません）（詳しくは下の「口コミ・評判の確認結果」）。ただし投稿は2017〜2020年のもので、最近の評判を示すものではありません。なお、エキテンの料金帯表示（8,624円〜30,800円）は公式サイトの料金表（壁掛けスタンダード13,200円〜）と一致しないため、料金は公式サイトの表示でご確認ください。なお「清風」は学校名など同じ名称の団体が多いため、口コミを検索する際は「清風 エアコンクリーニング」と業種を加えると、別の団体の情報が混在しにくくなります。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：エアコンクリーニング清風 公式サイト（料金表・会社概要、2026年10月14日確認）／<a href="https://www.ekiten.jp/shop_18681397/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">エキテン 清風の店舗ページ</a>（2026年10月23日確認）。</p>
          </section>


          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "エアコンクリーニングのプロ 清風"],
                    ["運営会社", "株式会社アロン(大阪市中央区南船場・2012年9月設立)"],
                    ["サービス内容", "家庭用・業務用エアコンクリーニング／室外機洗浄／防カビ・抗菌コート"],
                    ["対応エリア", "関東(東京・神奈川・千葉・埼玉)、関西(大阪・兵庫・京都・奈良)、東海(愛知・静岡)"],
                    ["受付時間", "9時〜18時(土日祝休み)"],
                    ["料金の特徴", "税込・定額（壁掛けはタイプ別料金）・汚れや作業時間による追加料金なし(公式明記)"],
                    ["実績", "年間実績3万台(公称)"],
                    ["支払い方法", "PayPay／クレジットカード決済"],
                    ["電話番号", "0120-770-102(公式記載)"],
                    ["公式サイト", "seifu-ac.jp"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の確認結果</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作を行わず、件数と出典を確認できた評価だけを掲載しています。清風について確認した結果は次のとおりです。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["エキテン（第三者）", "評点3.28・口コミ1件（2024年9月24日投稿・冷えが良くなったことへの満足と、翌年も依頼したいという内容）。2026年10月23日確認。エキテンは robots.txt で当サイトの調査に使う自動取得を拒否しているため、10月23日以降は再確認していません"],
                    ["ユアマイスター「清風」（第三者・大阪市中央区南船場の店舗）", "総合評価4.40・口コミ15件。このうち壁掛型エアコンクリーニングの14件の投稿日は2017年11月〜2020年6月で、2021年以降の投稿はありません（2026年11月24日確認。12月25日の確認でも評価・件数は同じでした）"],
                    ["ユアマイスター「エアコンクリーニング清風 東京支店」（第三者）", "評価4.39・口コミ9件。投稿日はすべて2018年6月〜8月です（2026年12月25日確認）"],
                    ["みん評・Yahoo!知恵袋・くらしのマーケット", "清風（エアコンクリーニング）の口コミは確認できませんでした（2026年8月1日確認。くらしのマーケットの「清風屋」は名称が異なる別の店舗です）"],
                    ["公式サイト", "トップページ・メニュー・ご利用ガイドに、利用者の声や口コミの掲載はありませんでした（2026年12月25日確認）"],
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
              件数を確認できた第三者の口コミはユアマイスターの計24件とエキテンの1件です。ただしユアマイスターの口コミは2017〜2020年の投稿で、現在の担当者・料金・サービス内容と同じとは限らないため、当サイトではこれらから現在の評判の傾向を判断していません。申し込み前に、Googleマップなどで最新の口コミをあわせてご確認ください。以前このページに掲載していた「評価の傾向」（2026年7月19日調査）は、件数と出典を確認できなかったため削除しました。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://www.ekiten.jp/shop_18681397/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">エキテン 清風の店舗ページ</a>（2026年10月23日確認）／<a href="https://yourmystar.jp/suppliers/seifu/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">ユアマイスター 清風の店舗ページ</a>・<a href="https://yourmystar.jp/suppliers/seifutokyo/reviews/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">同 東京支店の口コミ</a>（2026年11月24日確認）／<a href="https://seifu-ac.jp/" rel="noopener" target="_blank" className="underline hover:text-sky-700">エアコンクリーニング清風 公式サイト</a>（2026年11月17日確認）</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">気になる点・利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              対応エリアを三大都市圏に限定しているため、
              <strong className="font-semibold">地域によっては利用できない</strong>
              点にご留意ください。申し込み時には、次の点を確認することをおすすめします。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>対応エリアは関東・関西・東海の主要都市圏に限られています</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>受付は平日9時〜18時(土日祝休み)のため、希望日は早めにご相談ください</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>故障の「修理」ではなくクリーニングのサービスのため、目的に合うかをご確認ください</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>台数やオプション(室外機・防カビコート)で総額が変わるため、申し込み時にご確認ください</li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">参照元: <a href="https://helpful-magazine.com/212/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">Helpful Magazine</a>のレビュー記事でも、対応エリアの限定と繁忙期(5〜8月・12月)の予約の取りにくさが気になる点として挙げられています(2026年8月1日確認)。</p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BX3J6" label="エアコンクリーニング清風 公式サイトを見る" lead="料金・対応エリア・受付時間の詳細は公式サイトでご確認いただけます" />

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>エアコンクリーニング専門店で、お掃除機能付きもほぼ全機種に対応（公式）</li>
                  <li>税込・定額の料金で、汚れによる追加料金の発生なし（公式明記）</li>
                  <li>キャンペーンによらない通常価格の定額料金で、総額の把握が容易</li>
                  <li>作業員の丁寧な対応・手際の良さを評価する声が多数</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリアが三大都市圏に限定</li>
                  <li>受付は平日のみ(土日祝休み)</li>
                  <li>故障修理ではなくクリーニングのサービス</li>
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
                  <li>関東・関西・東海エリアでエアコンクリーニングを依頼したい方</li>
                  <li>お掃除機能付きエアコンの洗浄を専門店に依頼したい方</li>
                  <li>追加料金のない定額料金で依頼したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリア外にお住まいの方</li>
                  <li>清掃ではなく、故障の修理を依頼したい方</li>
                  <li>土日祝に電話で予約の相談をしたい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              清風の公式サイトでは、エアコンクリーニングの料金が次のように案内されています(税込・調査時点)。壁掛けはタイプ別、天井埋込は全タイプ一律の定額料金です(業務用は2〜3台で1台あたり33,000円)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["家庭用壁掛け スタンダード", "13,200円"],
                    ["家庭用壁掛け お掃除機能付き", "18,700円"],
                    ["家庭用 天井埋込カセット型", "26,400円(1台)"],
                    ["業務用(1台目／2〜3台)", "36,300円／33,000円(1台)"],
                    ["室外機洗浄(家庭用／業務用)", "5,500円／8,800円"],
                    ["防カビ・抗菌コート", "2,200円(1台)"],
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
              台数やオプションによって総額が変わります。料金は時期によって変更される場合があるため、申し込み時に最新の料金と総額をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は公式サイト掲載の目安です。最新の金額は申し込み時にご確認ください。</p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BX3J6" label="エアコンクリーニング清風 公式サイトを見る" lead="料金の詳細と正確な見積もりは、公式サイトの無料相談でご確認いただけます" />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webで相談", "機種や台数、汚れの状況を伝えます。受付は平日9時〜18時(土日祝休み)です。"],
                ["日程の調整", "都合の良い日時を調整します。希望日は早めにご相談ください。"],
                ["訪問・養生", "専門スタッフが訪問し、周囲を養生します。"],
                ["分解洗浄", "エアコンを分解し、内部のカビ・ホコリを洗浄します。"],
                ["動作確認・支払い", "仕上がりと動作を確認し、支払い(PayPay・クレジットカード対応)をして完了です。"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">予約から作業完了までの流れ（詳細版・2026年8月2日 公式確認）</h2>
            <p className="leading-8 text-slate-700">
              公式サイトの「ご利用の流れ」とFAQをもとに、各ステップの確認事項を整理しています。清風の特徴は<strong className="font-semibold">現地での見積もりが不要</strong>で、電話の時点で正式な見積もりが確定する点です。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["① 問い合わせ・見積もり", "電話（0120-770-102・平日9時〜18時）またはフォームで連絡。メーカー・型番を伝えると、電話で正式な見積もりが提示されます（相談・見積もり無料）"],
                    ["② 予約", "希望日を2〜3日分用意しておくと調整が円滑に進みます。予約時には氏名・住所・電話番号・エアコンの種別・メーカー・型番・駐車場の有無・メールアドレスの8項目を伝えます"],
                    ["③ 前日正午まで", "クレジットカード払いの場合は前日正午までにWeb決済。キャンセル・日程変更の無料期限も前日正午です"],
                    ["④ 当日：作業", "エアコン周りの片付けと、脚立を置くスペースの家具移動を事前に行っておくと作業が円滑に進みます。作業中は在宅が必要で、浴室・ベランダなど水が使える場所の提供が必要です。作業時間はスタンダード約1時間・お掃除機能付き1〜2時間です"],
                    ["⑤ 試運転・支払い", "仕上がりと動作を試運転で確認してから支払い（現金・PayPay。カードは前日決済済み）"],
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
              受付は平日のみですが、<strong className="font-semibold">作業自体は日曜・祝日も可能で、年末年始を除き無休</strong>と案内されています。2026年の年末年始は12月29日〜2027年1月3日が休業（電話受付・作業とも）で、年内の受付は12月28日18時まで、新年は1月4日9時からです（公式トップページ・2026年12月25日確認）。夜間は一般家庭では日中〜遅くとも20時ごろまでが目安です。土日に作業してほしい場合も、予約の連絡は平日の受付時間内に行う必要がある点にご注意ください。
            </p>
          </section>

          <section id="menu-detail" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">機種・メニュー別の対応範囲と作業時間（2026年8月2日 公式確認）</h2>
            <p className="leading-8 text-slate-700">
              公式のメニューページ・FAQをもとに、機種ごとの料金・作業時間・作業範囲を整理しました（税込・調査時点）。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["家庭用壁掛け スタンダード", "13,200円／作業時間 約1時間。熱交換器（アルミフィン）とシロッコファンの高圧洗浄、カバー・フィルター・ルーバー等のパーツ洗浄"],
                    ["家庭用壁掛け お掃除機能付き", "18,700円／作業時間 1〜2時間。複雑なお掃除ユニットも分解して内部を高圧洗浄"],
                    ["家庭用 天井埋込カセット型", "26,400円（全タイプ一律）"],
                    ["業務用（天井埋込・吊り下げ）", "36,300円／2〜3台の場合は1台あたり33,000円"],
                    ["オプション", "室外機5,500円（業務用8,800円）／防カビ・抗菌コート2,200円"],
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
              作業は「①道具の準備 ②エアコン付近の養生 ③カバーなどパーツの分解・洗浄 ④エアコン本体の養生 ⑤洗剤塗布・高圧洗浄 ⑥抗菌コート塗布 ⑦組み立て ⑧乾燥」の8工程と公式FAQに案内されています。古いエアコンも洗浄自体は可能ですが、<strong className="font-semibold">製造から約8年経過した機種は洗浄時トラブルの補償対象外</strong>とされている点を、依頼前にご確認ください。また、正常に動作しない場合や、分解に必要な隙間・スペースが確保できない場合は清掃できないことがある旨も明記されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              対応エリアは、関東（東京23区、横浜市・川崎市の全区、千葉・埼玉の主要都市）、関西（大阪市・堺市ほか、神戸市と阪神地域、京都・奈良の主要都市）、東海（名古屋市周辺、浜松市周辺）です。営業所の近隣エリアに絞って訪問することで「効率化と割安価格を実現」する方針が公式に示されており、エリア外の場合は地域の事業者を探せる「暮らしのプロ名鑑cocol」が案内されています。
            </p>
          </section>

          <section id="payment" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">支払い方法・キャンセル規定（2026年8月2日 公式確認）</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["支払い方法", "現金／PayPay／クレジットカード"],
                    ["カード払いの条件", "前日正午（12時）までのWeb決済が必要（決済代行会社ゼウスを利用・メールアドレス必須）。当日にカードで支払うことはできません"],
                    ["支払いタイミング", "サービス完了後、試運転で仕上がりを確認してから（カードは前日までのWeb決済）"],
                    ["キャンセル・日程変更", "サービス前日の正午（12時）までに連絡。それ以降のキャンセルはサービス予定料金の全額（100%）が発生（公式明記）"],
                    ["駐車料金", "実費（上限2,000円）"],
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
              期限がいずれも<strong className="font-semibold">「前日の正午」に揃っている</strong>のが清風のルールの特徴です。カード払いのWeb決済の期限と、無料でキャンセル・変更できる期限は、いずれも前日正午です。予定が変わる可能性がある場合やカード払いを希望される場合は、前日の午前中までに連絡・手続きを済ませてください。駐車場がない場合はコインパーキング実費（上限2,000円）がかかる点も、見積もり時に確認しておくことで総額の相違を防げます。
            </p>
          </section>

          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み前に確認すべきチェックポイント</h2>
            <p className="leading-8 text-slate-700 mb-4">
              料金の目安の表のとおり、清風は税込・定額の料金で「汚れがひどくても追加料金なし」と案内されており、金額面の不確定要素は比較的少ないといえます。そのうえで、申し込み前に確認すべき事項は次の6点です。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>エアコンの製造年</strong>——製造から約8年経過した機種は洗浄時トラブルが補償対象外です。本体ラベルで型番・製造年を確認してから問い合わせます</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>オプション込みの総額</strong>——室外機5,500円・防カビ抗菌コート2,200円などを付けるかを先に決め、台数分の合計を電話見積もりで確認します</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>駐車場の有無</strong>——駐車場がない場合はコインパーキング実費（上限2,000円）が加算されるため、予約時に伝えて総額に含めてもらいます</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>支払い方法</strong>——カード払いを希望される場合は前日正午までのWeb決済が必須です。当日は現金・PayPayのみのため、事前に支払い方法をお決めください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>設置環境</strong>——分解に必要な隙間・スペースがないと清掃できない場合があるため、エアコン周辺の隙間の状況を予約時に伝えます</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑥</span><span><strong>希望日の候補</strong>——受付は平日のみ（作業は日祝も可）。繁忙期は予約が取りにくいため、希望日を2〜3日分用意して早めに連絡します</span></li>
            </ul>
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
              清風は、関東・関西・東海の主要都市圏に対応するエアコンクリーニング専門店です。利用者の声では、作業員の丁寧で誠実な対応と手際の良さ、仕上がりへの満足を評価する内容が多く見られます。税込・定額の料金で、お掃除機能付きを含むほぼ全機種に対応している一方、対応エリアが限定されている点や、受付が平日のみである点にご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金は機種・台数・オプションで変わります。申し込み時に総額を確認し、納得したうえで依頼されることをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">対応エリアにお住まいの方は、公式サイトで料金と空き状況をご確認ください。</p>
              <div className="flex justify-center mb-5">
                <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BXYE9" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www24.a8.net/svt/bgt?aid=260628928539&wid=013&eno=01&mid=s00000020635002006000&mc=1" /></a>
              </div>
              <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BX3J6" target="_blank" rel="sponsored nofollow" className="ac-btn ac-btn-cta px-10 py-4 text-lg">
                エアコンクリーニング清風 公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場と業者別の口コミ" },
                { href: "/company/osoji-labo/", label: "おそうじLaboの口コミ・評判" },
                { href: "/company/r-cleaning/", label: "アールクリーニングの口コミ・評判" },
                { href: "/company/duskin-servicemaster/", label: "ダスキン サービスマスターの口コミ・評判" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      <StickyCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8WWX3M+4F7Y+BX3J6" label="エアコンクリーニング清風 公式サイトを見る" />
</article>
    </>
  );
}
