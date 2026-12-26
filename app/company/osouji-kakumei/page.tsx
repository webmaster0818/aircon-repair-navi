import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "おそうじ革命の口コミ・評判｜電話番号0120-963-933・予約とキャンセル料・料金を調査【2026年12月】",
  description:
    "おそうじ革命の口コミ・評判を、みん評の全64件から分類しています。本部の電話番号0120-963-933と問い合わせフォーム、キャンセル料（前日50％・当日100％）、料金、破損時の補償の対象外、年末年始の休業も公式で確認しました。",
  alternates: { canonical: "/company/osouji-kakumei" },
};

const UPDATED = "2026年12月26日";

const toc = [
  { id: "summary", label: "おそうじ革命とは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "contact", label: "電話番号・問い合わせ方法とキャンセル料" },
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
    q: "おそうじ革命はエアコン修理もしてくれますか？",
    a: "おそうじ革命はエアコンクリーニング(分解洗浄)を中心としたハウスクリーニングのサービスです。故障の修理ではなく、内部のカビ・ホコリ・汚れを洗い流し、ニオイや効きの改善を目的とするサービスである点にご注意ください。故障の場合は、修理業者やメーカーへご相談ください。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "公式サイトでは「全国の各エリアに対応しています（一部を除く）」と案内されています（2026年10月24日・公式確認）。フランチャイズ展開のため、店舗によって対応状況が異なる場合があります。お申し込み時に、最寄り店舗の対応エリアと空き状況をご確認ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトでは、壁掛け(お掃除機能なし)が1台目9,980円、お掃除機能付きが18,700円、壁埋め込み型が14,300円と案内されています(税込・2026年12月26日確認)。2台目以降は1台につき最大2,000円引きです。室外機+3,300円、防カビ抗菌コート+2,750円などのオプションがあります。公式サイトには「全国一律価格」とも記載されています。",
  },
  {
    q: "追加料金が発生することはありますか？",
    a: "公式サイトでは「追加料金絶対なし宣言」を掲げ、事前提示した料金で確定すると案内しています。駐車場代や出張料も別途かからないとされています。ただし公式FAQには、夕方から夜の作業では時間外料金が発生する場合があると記載されています（2026年12月26日確認）。夜間を希望する場合は、見積もりの時点でご確認ください。",
  },
  {
    q: "古いエアコンでも、故障したときに補償されますか？",
    a: "製造から10年以上経過したエアコンは、補償の対象外です。公式FAQでは、損害賠償保険に加入しているため作業中の破損事故は補償可能とする一方、エアコンは製造から10年以上経過している製品を対象外としています（2026年12月26日確認）。申し込みの前に、本体のシールで製造年をご確認ください。",
  },
  {
    q: "作業は何人で、どのくらいの時間がかかりますか？",
    a: "公式FAQでは、基本は1名での作業で、作業時間は1台あたり2〜3時間程度が目安と案内されています（2026年12月26日確認）。スタッフの指名も可能とされています。立ち会いは、作業開始時か完了時のどちらかだけでも対応可能です。",
  },
  {
    q: "受付時間と連絡先を教えてください。",
    a: "公式サイトでは、おそうじ革命本部の電話番号として0120-963-933（フリーダイヤル）が案内されています。本部所在地は東京都港区です。電話の受付時間は、公式サイトのフッター・お問い合わせページ・よくあるご質問のいずれにも記載がありませんでした（2026年12月26日・公式確認）。公式FAQでは、年末年始を除き土日祝日も営業しており、スケジュールに空きがあれば当日の訪問も可能とされています。電話のほか、公式サイトのお問い合わせフォームからも依頼できます。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "公式FAQでは、作業日の2日前までのキャンセルは無料、前日のキャンセルは作業料金の50％、当日のキャンセルは100％のキャンセル料がかかると案内されています（2026年12月26日・公式確認）。日程が変わる可能性がある場合は、2日前までに連絡することをおすすめします。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "おそうじ革命の口コミ・評判｜電話番号0120-963-933・予約とキャンセル料・料金を調査【2026年12月】",
  datePublished: "2026-06-28",
  dateModified: "2026-12-26",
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
          { name: "おそうじ革命の口コミ・評判", href: "/company/osouji-kakumei" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            おそうじ革命の口コミ・評判
            <br className="hidden md:block" />
            電話番号・予約とキャンセル料・料金を調査【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-26">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="osouji-kakumei" name="おそうじ革命" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            全国対応の大手で、料金体系が明確なエアコンクリーニングを探す際の候補の一つが
            <strong className="font-semibold text-slate-900">おそうじ革命</strong>
            です。本記事では、全国の各エリア（一部を除く）に対応するおそうじ革命について、みん評の口コミ64件（全件）から読み取れる好評・不満の傾向、料金の目安、対応エリアと特徴、メリット・注意点を中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※おそうじ革命は故障の「修理」ではなく、内部を分解洗浄する「エアコンクリーニング」のサービスです。本記事では、みん評で公開されている口コミについて、本文の転載・創作は行わず、確認できた傾向の要約のみを掲載しています。料金や対応内容は時期・地域・店舗により変わるため、最新の情報はお申し込み時にご確認ください（公式サイトの料金・規定は2026年12月26日、口コミは2026年11月12日に確認）。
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">おそうじ革命とは</h2>
            <p className="leading-8 text-slate-700">
              おそうじ革命は、全国の各エリア（一部を除く）に対応するハウスクリーニングのサービスで、エアコンクリーニングにも幅広く対応しています。壁掛け・お掃除機能付き・壁埋め込み型・天井埋め込み型・床置き型など、家庭用から業務用まで多様な機種に対応している点が特徴です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              「追加料金絶対なし宣言」による料金の透明性、自社開発のエコ洗剤、損害保険による保証、満足できない場合の無料再作業などを掲げています。運営会社は株式会社KIREI produceで、公式のお知らせでは全国460店舗の清掃ブランドと説明されています（2026年12月1日付）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              公式サイトが公表している第三者の評価は、オリコン顧客満足度調査のハウスクリーニング「コストパフォーマンス」で2020〜2025年の6年連続第1位と、商品比較サービス「マイベスト」の「mybest AWARD 2026」ハウスクリーニング部門の最優秀賞（総合評価5.00・2026年11月25日付のお知らせ）の2つです。一方、次の章のとおり、みん評の口コミでは評価が分かれています。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "おそうじ革命"],
                    ["運営会社", "株式会社KIREI produce（代表取締役 福井智明・資本金2,000万円）"],
                    ["店舗数", "全国460店舗（2026年12月1日付の公式のお知らせ）。2026年12月〜2027年1月に19店舗が新規開店と案内"],
                    ["サービス内容", "エアコンクリーニング／ハウスクリーニング 等"],
                    ["対応エリア", "全国の各エリア（一部を除く・公式の表記）。フランチャイズ展開のため店舗ごとに異なる（2026年10月24日・公式確認）"],
                    ["本部所在地", "東京都港区海岸1-9-18 国際浜松町ビル7F"],
                    ["料金体系", "追加料金絶対なし宣言(公称)／自社開発エコ洗剤使用"],
                    ["保証", "損害賠償保険に加入（製造から10年以上のエアコンは補償の対象外）／3日以内の連絡で再作業（公式の記載）"],
                    ["支払い方法", "現金／クレジットカード／電子マネー／バーコード決済／法人請求書払い"],
                    ["電話番号", "0120-963-933(公式記載)"],
                    ["公式サイト", "www.osoujikakumei.jp"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://www.osoujikakumei.jp/company/about" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">公式「会社情報」</a>・<a href="https://www.osoujikakumei.jp/faq/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">よくあるご質問</a>・<a href="https://www.osoujikakumei.jp/news/archives/205" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">12月1日付のお知らせ</a>・<a href="https://www.osoujikakumei.jp/news/archives/207" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">12月21日付のお知らせ</a>（2026年12月26日確認）。</p>
          </section>

          <section id="contact" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">電話番号・問い合わせ方法とキャンセル料</h2>
            <p className="leading-8 text-slate-700">
              「0120-963-933」は、公式サイトのヘッダーとフッターに「おそうじ革命本部」の電話番号として掲載されているフリーダイヤルです。当サイトが2026年12月26日に公式サイトのトップページ・お問い合わせページ・よくあるご質問を確認した内容を、以下の表にまとめました。
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["電話番号", "0120-963-933（おそうじ革命本部・フリーダイヤル）"],
                    ["電話の受付時間", "公式サイトに記載なし（トップ・お問い合わせ・よくあるご質問を確認）"],
                    ["Webからの依頼", "公式サイトのお問い合わせフォーム。エアコンの場合は型式番号の入力欄があり、型式番号がわかる写真（7MBまで）を添付できます"],
                    ["営業日", "年末年始を除き土日祝日も営業。土日祝日も料金は変わりません"],
                    ["年末年始（2026〜2027年）", "2026年12月30日〜2027年1月3日は休業。1月4日から通常営業で、休業中の問い合わせへの返信も1月4日以降。店舗ごとの休業日は各店舗へ確認。予約済みの作業は通常どおり実施"],
                    ["予約できる時期", "電話・メールで依頼した日から半年先が目安。空きがあれば翌日・当日の訪問も可能"],
                    ["予約が取りやすい時期", "比較的9〜10月と1〜2月（公式FAQの記載）"],
                    ["作業前日の連絡", "作業日前日などの事前連絡はしていない（公式FAQの記載）"],
                    ["キャンセル料", "2日前まで無料／前日は作業料金の50％／当日は100％"],
                    ["来訪するスタッフ", "通常はお住まいの近隣店舗のスタッフ。混雑状況などにより近隣以外の店舗が対応する場合あり。基本は1名で作業し、指名も可能"],
                    ["作業時間", "1台あたり2〜3時間程度が目安"],
                    ["立ち会い", "作業開始時か完了時のどちらかだけでも対応可能"],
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
              みん評の口コミでは、「問い合わせ・予約に返信が来ない」「予約が確定しない」という内容が不満の中で最も多く見られました（下の「口コミ・評判の傾向」を参照）。公式サイトのお問い合わせページには、当社からのメールが届かない場合は迷惑メールフォルダ等を確認するよう注記があります。フォームで依頼した後に返信がない場合は、迷惑メールフォルダを確認したうえで、本部の電話番号へ問い合わせる方法が考えられます。また、作業前日の連絡は行わない運用のため、予約日時は確定時の連絡内容で控えておくと安心です。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://www.osoujikakumei.jp/faq/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">おそうじ革命「よくあるご質問」</a>・<a href="https://www.osoujikakumei.jp/contact/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">お問い合わせ</a>・<a href="https://www.osoujikakumei.jp/news/archives/208" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">年末年始休業のお知らせ</a>（いずれも2026年12月26日確認）。受付時間・キャンセル規定は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、口コミ本文の転載・創作を控え、確認できた<strong className="font-semibold">傾向の要約</strong>のみを掲載しています。おそうじ革命については、2026年11月12日にみん評のエアコンクリーニングの口コミ64件をすべて確認しました。満足度の内訳は、★5が21件・★4が5件・★3が1件・★2が4件・★1が26件・無評価が7件で、高い評価と低い評価に分かれています。以前掲載していた好評の傾向のうち、「大手が運営している点」を評価する内容は今回の64件で確認できなかったため削除しました。
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">好評の傾向（★4〜5の26件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>作業前の説明や、作業後に写真・汚れた水を見せながらの説明がわかりやすかったという内容</li>
                  <li>作業が丁寧で、においが消えた・きれいになったという内容</li>
                  <li>担当者の言葉づかいや気づかいが丁寧だったという内容</li>
                  <li>料金がほかの業者より抑えめだったという内容</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
                <h3 className="font-bold text-amber-800 mb-3">不満の傾向（★1〜2・無評価の37件）</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>問い合わせ・予約に返信が来ない、予約が確定しない、直前にキャンセルされたという内容（最も多い）</li>
                  <li>清掃後に部品の破損・不具合や、床などの傷が見つかったとする内容</li>
                  <li>担当する店舗・スタッフによって作業の丁寧さや対応に差があるという内容</li>
                  <li>設置状況により一部しか清掃できなかった際の料金や、トラブル後の本部の対応に不満があったという内容</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">※確認日：2026年11月12日（みん評のエアコンクリーニングの口コミ64件・2019年〜2026年の投稿）。評価は時期・担当スタッフ・地域(店舗)により異なります。おそうじ革命はフランチャイズ方式で、依頼先の店舗によって対応が変わる点に触れた口コミもありました。上記は口コミ原文の転載ではなく、当サイトが全件を読んで分類した傾向の要約です。</p>
            <p className="mt-2 text-xs text-slate-500">出典：<a href="https://minhyo.jp/osoujikakumei/tags/aircon" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">みん評「おそうじ革命 エアコンクリーニングの口コミ・評判」</a>（平均3.14・64件（カテゴリ平均3.05）・2026年11月12日取得）。みん評は低い評価の投稿が多くなりやすいと同サイト自身が注記しています。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              みん評では高い評価と低い評価が分かれており、フランチャイズ展開のサービスという性質上、
              <strong className="font-semibold">店舗・担当スタッフによって対応や仕上がりに差が出る場合がある</strong>
              点にご留意ください。お申し込み時には、以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>フランチャイズ展開のため、店舗・スタッフによって対応に差が生じる場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>製造から10年以上経過したエアコンは、作業中に破損しても補償の対象外です（公式FAQ）。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>夕方から夜の作業は、時間外料金が発生する場合があります（公式FAQ）。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>故障の「修理」ではなくクリーニングのサービスのため、目的に合うかをご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>繁忙期(夏前など)は予約が取りにくく、希望日に作業できない場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>家具・壁紙の養生やオプション内容は、作業前に範囲をご確認ください。</li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>全国の各エリア（一部を除く）に対応しており、多くの地域で依頼できます。</li>
                  <li>「追加料金絶対なし宣言」により、料金が明確に示されています（公称）。</li>
                  <li>損害賠償保険に加入しており、仕上がりに満足できない場合は3日以内の連絡で再作業を依頼できます（公式の記載。製造から10年以上のエアコンは補償の対象外）。</li>
                  <li>各種キャッシュレス決済に幅広く対応しています。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>店舗・スタッフにより、対応に差が生じる場合があります。</li>
                  <li>故障修理ではなく、クリーニングのサービスです。</li>
                  <li>繁忙期は予約が取りにくくなる場合があります。</li>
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
                  <li>全国規模の大手で、料金の明確さを重視したい方</li>
                  <li>コストパフォーマンスを重視してエアコンを洗浄したい方</li>
                  <li>ニオイや効きの悪さを内部洗浄で改善したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>製造から10年以上のエアコンを、破損時の補償つきで洗浄したい方</li>
                  <li>清掃ではなく、故障の修理を頼みたい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              おそうじ革命の公式サイトでは、エアコンクリーニングの費用の目安が以下のとおり案内されています（税込・2026年12月26日確認）。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["壁掛け(お掃除機能なし)", "9,980円(2台目以降7,980円〜)"],
                    ["お掃除機能付き", "18,700円(2台目以降16,700円〜)"],
                    ["壁埋め込み型", "14,300円(2台目以降12,300円〜)"],
                    ["天井埋め込み型(家庭用)", "20,900円(2台目以降18,900円〜)"],
                    ["天井埋め込み型(業務用・天カセ)", "26,400円(2台目以降24,400円〜)"],
                    ["床置き型(家庭用)", "14,300円(2台目以降12,300円〜)"],
                    ["室外機", "+3,300円（床に設置しているタイプのみ）"],
                    ["防カビ抗菌コート", "+2,750円"],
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
              公式サイトには「全国一律価格」と記載されています。計算例として、お掃除機能なしの壁掛け2台は17,960円〜（9,980円＋7,980円〜）、これに2台分の防カビ抗菌コートを付けると23,460円〜です（当サイトの計算）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              割引は、公式トップページに「当サイト見積もりフォーム限定 2,000円割引中」の表示があります。終了日と、2台目以降の割引との併用の可否は、確認した範囲では記載を見つけられませんでした。ペットを飼っている方は、注文時に申請すると総額から3％引きになります（定期清掃は対象外）。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://www.osoujikakumei.jp/aircon-cleaning/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">公式「エアコンクリーニング」</a>・<a href="https://www.osoujikakumei.jp/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">公式トップページ</a>・<a href="https://www.osoujikakumei.jp/news/archives/206" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">ペット割引の記載があるお知らせ</a>（2026年12月26日確認）。料金・割引は変更される場合があります。</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webでの相談", "機種や台数、汚れの状況を伝えます。最寄り店舗の対応エリアを確認します。"],
                ["日程の調整", "都合の良い日時を調整します。料金は事前に提示されます。"],
                ["訪問・養生", "スタッフが訪問し、周囲を養生します。"],
                ["分解洗浄", "エアコンを分解し、エコ洗剤で内部のカビ・ホコリを洗浄します。"],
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
              おそうじ革命は、全国の各エリア（一部を除く）に対応し、料金の明確さとコストパフォーマンスを強みとするエアコンクリーニングのサービスです。みん評の口コミ64件では、説明の丁寧さや仕上がり、料金の抑えめさを評価する内容がある一方、問い合わせ・予約の連絡に関する不満が最も多く見られます。あわせて、フランチャイズ展開のため店舗・スタッフによる差がある点や、故障の修理ではなくクリーニングである点にご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金は機種・台数・オプションにより異なります。お申し込み時に総額と作業範囲、エアコンの製造年（10年以上は補償の対象外）を確認したうえで依頼することをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">ご利用前に、公式サイトにて料金と最寄り店舗の空き状況をご確認ください。</p>
              <a href="https://www.osoujikakumei.jp/aircon-cleaning/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                おそうじ革命公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking", label: "エアコン修理業者ランキング" },
                { href: "/cost/cleaning-fee", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/cheap-cleaning", label: "安いエアコンクリーニングの料金比較" },
                { href: "/guide/ten-years-no-cleaning", label: "10年以上のエアコンのクリーニングと補償" },
                { href: "/company/osouji-honpo", label: "おそうじ本舗の口コミ・評判" },
                { href: "/company/r-cleaning", label: "アールクリーニングの口コミ・評判" },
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
