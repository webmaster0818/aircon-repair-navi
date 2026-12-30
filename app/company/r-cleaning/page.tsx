import type { Metadata } from "next";
import { StickyCta, MiniCta } from "@/app/components/AffCta";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";
import AffiliateBanner from "@/app/components/AffiliateBanner";

export const metadata: Metadata = {
  title:
    "アールクリーニングの口コミ・評判｜悪い口コミ・料金・追加料金・電話番号【2026年12月】",
  description:
    "エアコンクリーニング「アールクリーニング」の口コミ・評判・レビューをまとめました。くらしのマーケット・みん評で公開されている口コミの件数と内訳、料金の目安、対応エリア、受付方法、メリットと利用前の注意点を中立的な立場で解説します。",
  alternates: { canonical: "/company/r-cleaning" },
};

const UPDATED = "2026年12月31日";

const toc = [
  { id: "summary", label: "アールクリーニングとは" },
  { id: "latest", label: "2026年10月の料金と他社比較" },
  { id: "review-summary", label: "口コミ総評" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "良い口コミ・評判の傾向" },
  { id: "bad", label: "悪い口コミ・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "flow-detail", label: "申し込み〜作業完了までの流れ【詳細版】" },
  { id: "menu-price", label: "機種・メニュー別の料金の見方" },
  { id: "pack", label: "時間制パックプラン・リピーター割引" },
  { id: "payment", label: "支払い方法・キャンセル規定・ギフト券" },
  { id: "extra-fee", label: "追加料金がかかるケース（公式の注意事項）" },
  { id: "checklist", label: "見積もりで確認すべきチェックポイント" },
  { id: "confusion", label: "同名・類似業者との混同に注意" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "アールクリーニングは追加料金がかかりますか？",
    a: "公式サイトでは「余計な追加料金は頂きません」と案内されています。ただし、駐車スペースがない場合のパーキング料金、対応エリア外の出張料金(3,000円〜)、領収書の再発行手数料(1回1,000円・税抜)、前日15:00以降のキャンセル料(100%)は別途かかると注意事項に記載されています(2026年10月21日確認)。",
  },
  {
    q: "アールクリーニングはエアコン修理にも対応していますか？",
    a: "アールクリーニングはエアコンクリーニング(分解洗浄)を中心としたハウスクリーニングのサービスです。故障の修理ではなく、内部のカビ・ホコリ・汚れを洗い流して、ニオイや効きの改善を目指すサービスである点に注意してください。故障の場合は修理業者やメーカーへの相談が必要です。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "東京都(23区および多摩地域)、埼玉県、神奈川県、千葉県を中心に対応しています。公式サイトではエリア外でも出張料金(3,000円〜)で対応可能と案内されています。地域によって対応可否が異なるため、申し込み時にご確認ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトでは、壁掛けタイプが特別価格8,800円(税込9,680円・2台目以降は1台につき税込9,350円・通常価格は税込19,350円)、家庭用天井埋込(1・2方向)が19,800円(税込21,780円)と案内されています（2026年12月21日・公式確認。特別価格は「12月31日までの受付」と表示されています。12月20日の確認時点では同じ金額で受付期限が「12月20日まで」、12月11日・15日の確認時点では同じ受付期限で1台目税込10,780円・2台目以降税込9,680円でした。2027年1月以降の価格は公式に掲載されていませんが、12月31日の確認時点で、公式トップページに「新春早割キャンペーン」として、1月以降の掃除を今予約すると会計が10%引きになる先着100名の案内が掲載されています。特別価格との併用の可否などの条件は、当サイトでは確認できていません）。12月1日の確認時点では特別価格・受付期限の表示がなく、2台目以降は税込10,280円と表示されていました）。台数・機種・オプションで総額が変わり、料金は時期によって変わる場合があるため、申し込み時に最新の料金を確認してください。",
  },
  {
    q: "受付時間を教えてください。",
    a: "2026年12月31日に公式サイト（トップ・エアコンクリーニング・埋め込み型エアコン・よくある質問の4ページ）を確認したところ、ページ下部の案内は「Web予約なら24時間受付中」となっており、電話番号と電話の受付時間は表示されていませんでした。12月26日の確認時点では、電話0120-007-601・年中無休9時〜18時と表示されていました。電話受付が終了したのか、一時的な変更なのかは公式サイトで確認できていないため、申し込みや相談は公式サイトのWeb予約・お問い合わせフォームをご利用ください。",
  },
  {
    q: "0120-007-601はどこの電話番号ですか？",
    a: "アールクリーニングの公式サイト(r-cleaning.com)に、問い合わせ・申し込みの受付番号として2026年12月26日の確認時点まで掲載されていた番号です(当時の受付は年中無休9時〜18時)。2026年12月31日に確認した公式サイトの4ページでは、この番号の表示がなくなり、Web予約の案内のみになっていました。現在もこの番号で受け付けているかは、当サイトでは確認できていません。公式サイトには、この番号から利用者へ折り返し・確認の電話をするかどうかの記載はありません。心当たりのない着信の場合は、すぐにかけ直さず、公式サイトのお問い合わせフォームからご確認ください。",
  },
  {
    q: "アールクリーニングに時間制のパックプランはありますか？",
    a: "あります。公式サイトでは「激トク3時間パック」(税込27,390円)を案内しており、3時間以内であればエアコン(1台1.0時間・2台2.0時間)やキッチン、浴室、レンジフードなどを組み合わせて依頼できます。埋め込み型エアコンは選択項目に含まれていません。4時間・6時間のパックもあります(2026年10月31日確認)。",
  },
  {
    q: "リピーター向けの割引はありますか？",
    a: "公式サイトのお知らせ(2026年7月27日掲載)では、依頼した方全員に次回以降使える1,000円OFFクーポン(依頼金額が税込10,000円以下の場合は500円OFF)を作業当日に渡すと案内しています。家族・友人も使えますが、他のクーポンや割引キャンペーンとは併用できません(2026年10月31日確認)。",
  },
  {
    q: "アールクリーニングのギフト券はありますか？",
    a: "公式サイトの「おそうじギフト券」ページでは、1枚10,000円(税込)の商品券を案内しています。エアコンクリーニングを含む全メニューで使え、有効期限は購入から1年間、利用できるのは東京都・埼玉県・神奈川県・千葉県の対応エリア内に限られます。購入は公式サイトの申し込みフォームまたは電話で行い、ギフト券は送料無料で郵送されると記載されています(2026年10月30日確認)。",
  },
  {
    q: "防カビ・抗菌コートは追加料金がかかりますか？",
    a: "公式サイトの作業工程では、最後に防カビ・抗菌イオンコーティングをして組み立てる流れが標準として案内されています（「無料」という表記は確認できませんでした・2026年10月15日確認）。内容や条件は時期によって変わる場合があるため、申し込み時にご確認ください。",
  },
  {
    q: "キャンセルや日程変更はいつまで無料ですか？",
    a: "公式サイトでは、予約日前日の14:59までの連絡であればキャンセル料はかからないと案内されています。前日15:00以降のキャンセル・日程変更は料金の100%が発生すると明記されているため、予定が変わる可能性がある場合は、早めにご連絡ください(2026年8月2日公式確認)。",
  },
  {
    q: "お掃除機能付きエアコンの料金はいくらですか？",
    a: "公式サイトのエアコンクリーニングページでは、お掃除機能付きエアコンは特別価格17,000円(税込18,700円・通常価格は税込24,750円)と案内されています(2026年12月5日確認。2台目以降の金額は記載がありません。12月1日の確認時点では2台目以降税込18,200円の表示がありました。8月2日の確認時点では16,000円)。料金は時期により変わる場合があるため、申し込み時に最新の金額を確認してください。",
  },
  {
    q: "作業時間はどのくらいかかりますか？",
    a: "公式サイトでは、壁掛けタイプのエアコンクリーニングの作業時間は約1.5時間と案内されています(2026年8月2日確認)。台数や汚れの状況、オプションの有無によって前後する場合があります。",
  },
  {
    q: "室外機やドレンホースの掃除も依頼できますか？",
    a: "オプションとして、室外機清掃(税込4,510円/台・通常価格8,800円。2026年12月9日確認。12月5日の確認時点では4,500円)、ドレンホース洗浄(税込2,530円/箇所。12月5日の確認時点では2,500円)、防虫キャップ取付(1,650円/箇所)が公式サイトに案内されています。価格・条件は時期により変わるため、申し込み時にご確認ください。",
  },
  {
    q: "製造から10年以上経ったエアコンでも依頼できますか？",
    a: "公式サイトでは、10年以上経過している設備については保障できない場合があると案内されています。洗浄起因の故障への保証は製造10年未満のエアコンが対象とされているため、古い機種を依頼する場合は、事前に保証の扱いをご確認ください(2026年8月2日確認)。",
  },
  {
    q: "作業後に不具合が見つかったらどうすればよいですか？",
    a: "公式サイトでは、作業後の不具合の報告は2週間以内に申し付けるよう案内されています(2026年8月2日確認)。作業完了時に動作を一緒に確認し、気になる点があれば早めに連絡窓口へお伝えください。",
  },
  {
    q: "他のサイトで見かける「1台9,500円〜」「作業実績20万件」は現在の情報ですか？",
    a: "現在の公式表示とは異なります。「1台9,500円〜（通常19,350円から51%オフ）」「作業実績20万件」は、2024年に公開された比較・体験記事の【PR】枠などに掲載されている情報で、キャンペーンの受付期限は2025年2月28日と記載されています。2026年12月21日に公式サイトを確認した時点では、壁掛けタイプは税込9,680円（2台目以降は税込9,350円。「12月31日までの受付」の特別価格・通常価格税込19,350円）、作業実績は50万件と表示されています。料金は時期によって変わるため、申し込み前に公式サイトの最新の表示をご確認ください。",
  },
  {
    q: "比較記事にある「壁掛け9,000円〜」「年間19,000件超」「キャンセルは2日前まで無料」は公式の情報ですか？",
    a: "公式サイトの表示とは一致しません。「アールクリーニング 口コミ」の検索上位に出る比較記事（ハウスケアラボ、2026年11月12日閲覧）には、壁掛けエアコン9,000円〜／9,800円〜（記事内の表で金額が異なります）、実績「年間19,000件超」、キャンセルは「2日前まで」または「前日まで」無料（記事内で記載が分かれています）といった数字があり、口コミの件数や出典は示されていません。公式サイトでは、作業実績50万件、壁掛けタイプは税込9,680円（2台目以降は税込9,350円・12月31日受付分までの特別価格・12月21日確認）、キャンセル・日程変更は予約日前日の14:59まで無料・15:00以降は料金の100%と表示されています（よくある質問ページ・2026年11月12日確認、埋め込み型ページで12月5日に再確認）。申し込みの判断には、公式サイトの最新の表示をお使いください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "アールクリーニングの口コミ・評判｜悪い口コミ・料金・追加料金・他社比較【2026年12月】",
  datePublished: "2026-06-28",
  dateModified: "2026-12-31",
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
          { name: "アールクリーニングの口コミ・評判", href: "/company/r-cleaning" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            アールクリーニングの口コミ・評判
            <br className="hidden md:block" />
            悪い口コミ・料金・他社比較の調査結果【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-31">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="r-cleaning" name="アールクリーニング" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンのニオイや効きが気になり、費用を抑えて内部まで洗浄したい場合に、候補となるのが
            <strong className="font-semibold text-slate-900">アールクリーニング</strong>
            です。本記事では、首都圏を中心に対応するアールクリーニングについて、くらしのマーケット・みん評で公開されている口コミの件数と内訳、料金の目安、対応エリア、受付時間、メリットと注意点を、中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※アールクリーニングは故障の「修理」ではなく、内部を分解洗浄する「エアコンクリーニング」のサービスです。本記事では、くらしのマーケット・みん評で公開されている口コミについて、本文の転載・創作は行わず、件数と出典を確認できた内容の要約のみを掲載しています。料金や対応内容は時期・地域により変わるため、最新の情報は申し込み時にご確認ください(初回調査：2026年6月／料金・キャンペーン：10月21日公式再確認／口コミの評点・件数：くらしのマーケット・みん評とも12月22日再確認)。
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
            <div className="flex justify-center mb-4"><a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+601S1" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www22.a8.net/svt/bgt?aid=260628928542&wid=013&eno=01&mid=s00000022947001008000&mc=1" /></a></div>
            <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+61C2Q" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">アールクリーニング公式サイトを見る →</a>
            <p className="mt-3 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">アールクリーニングとは</h2>
            <p className="leading-8 text-slate-700">
              アールクリーニングは、東京都を中心に埼玉・神奈川・千葉の首都圏に対応するエアコンクリーニング・ハウスクリーニングのサービスです。壁掛けタイプから埋め込み型まで対応し、独自の洗剤と高圧洗浄で内部の汚れを落とす点を強みに掲げています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              公式サイトでは作業実績50万件、評価4.7(2026年8月31日現在の表示)、「口コミNo1を3冠獲得」を掲げ、作業工程の中で防カビ・抗菌コートを標準で施工すると案内しています(3冠の調査主体はトップページに記載がありません。比較サイトでは日本トレンドリサーチの「ハウスクリーニング業者満足度調査」とする紹介がありますが、当サイトでは調査元の公表資料を確認できていません〈2026年10月31日時点〉)。壁掛けタイプは税込9,680円（2台目以降は税込9,350円）です（2026年12月21日・公式確認。「12月31日までの受付」の特別価格で、通常価格は税込19,350円です。12月11日・15日の確認時点では1台目税込10,780円・2台目以降税込9,680円でした。12月1日の確認時点では特別価格の表示がなく、2台目以降は税込10,280円でした）。
            </p>
            <AffiliateBanner
              slug="r-cleaning"
              heading="公式サイトで詳細・料金を確認する"
              note="首都圏にお住まいの方は、公式サイトで料金と空き状況をご確認ください。"
            />
          </section>

          <section id="latest" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2026年10月の料金と他社比較（公式で再確認）</h2>
            <p className="leading-8 text-slate-700 mb-4">
              2026年10月14日に公式サイト（r-cleaning.com）を再確認しました。壁掛けタイプは通常価格19,350円に対し、キャンペーン価格9,800円（税込10,780円）の表示です。お掃除機能付きは8月時点の16,000円から<strong className="font-semibold">17,000円（税込18,700円）</strong>に変更されています。キャンペーンの受付期限は「10月20日まで」と表示されており、室外機清掃は10月限定4,500円（通常8,800円）です。
            </p>
            <p className="leading-8 text-slate-700 mb-4">
              2026年10月21日に公式サイトを再確認したところ、特別価格の受付期限は「10月31日まで」と表示されていました。金額は10月20日までと同じで、壁掛けタイプ1台目が9,800円（税込10,780円）、2台目以降が8,800円（税込9,680円）、お掃除機能付きが17,000円（税込18,700円）です。11月1日以降の価格は同日時点で公式に掲載されていないため、期限後に申し込む場合は公式サイトの最新表示をご確認ください。当サイトでは期限後に公式サイトを再確認し、本ページを更新します。
            </p>
            <p className="leading-8 text-slate-700 mb-4">
              2026年11月1日に公式サイト（トップ・エアコンクリーニングページ）を再確認したところ、特別価格の受付期限は「11月10日まで」に延長されていました。金額は10月と同じで、壁掛けタイプ1台目が9,800円（税込10,780円）、2台目以降が税込9,680円、お掃除機能付きが税込18,700円です。室外機清掃の割引は「11月限定」で4,500円（通常8,800円）と表示されています。11月11日以降の価格は同日時点で公式に掲載されていないため、期限後に申し込む場合は公式サイトの最新表示をご確認ください。
            </p>
            <p className="leading-8 text-slate-700 mb-4">
              2026年11月11日に公式サイト（トップ・エアコンクリーニングページ）を再確認したところ、特別価格の受付期限は「11月20日まで」にさらに延長されていました。金額は変わらず、壁掛けタイプ1台目が9,800円（税込10,780円）、2台目以降が8,800円（税込9,680円）、お掃除機能付きが17,000円（税込18,700円）、埋め込み型が19,800円（税込21,780円）です。室外機清掃の割引も引き続き「11月限定」で4,500円（通常8,800円）と表示されています。11月21日以降の価格は11月11日時点で公式に掲載されていません。
              2026年11月21日に公式サイト（トップ・エアコンクリーニングページ）を再確認したところ、特別価格の受付期限は「11月30日まで」に延長されていました。金額は11月11日と同じで、室外機清掃の割引も「11月限定」の4,500円のままです。12月以降の価格は11月21日時点で公式に掲載されていません。
            </p>
            <p className="leading-8 text-slate-700 mb-4">
              2026年12月1日に公式サイト（トップ・エアコンクリーニングページ・埋め込み型ページ）を再確認したところ、「特別価格」「通常価格」と受付期限の表示はなくなっており、2台目以降は1台につき税込10,280円と表示されていました。その後、2026年12月5日の再確認では、<strong className="font-semibold">「12月10日までの受付」の特別価格の表示が再び掲載</strong>されていました。壁掛けタイプは1台目9,800円（税込10,780円）・2台目以降8,800円（税込9,680円）、通常価格は税込19,350円で、11月までと同じ金額です。お掃除機能付きは税込18,700円（通常価格税込24,750円・2台目以降の記載なし）、家庭用天井埋込は1・2方向が税込21,780円・4方向が税込32,780円、室外機清掃は税込4,500円（通常価格税込8,800円）です。12月11日以降の価格は12月5日時点で公式に掲載されていません。2026年12月9日の再確認では、本体の料金と「12月10日までの受付」の表示は12月5日と同じで、オプションの室外機清掃が税込4,510円、ドレンホース洗浄が税込2,530円に変わっていました。2026年12月11日の再確認では、特別価格の受付期限が「12月20日までの受付」に延長されていました。本体の料金（壁掛け税込10,780円・2台目以降税込9,680円・お掃除機能付き税込18,700円・家庭用天井埋込1・2方向税込21,780円・4方向税込32,780円）とオプションの料金は12月9日と同じです。2026年12月20日の再確認では、受付期限は「12月20日までの受付」のまま、<strong className="font-semibold">壁掛けタイプの特別価格が1台目8,800円（税込9,680円）・2台目以降8,500円（税込9,350円）に下がっていました</strong>（12月15日の確認時点では1台目税込10,780円・2台目以降税込9,680円）。お掃除機能付き・家庭用天井埋込・オプションの料金は12月11日と同じです。2026年12月21日の再確認では、<strong className="font-semibold">特別価格の受付期限が「12月31日までの受付」に延長</strong>されていました。本体・オプションの料金は12月20日と同じです。2027年1月以降の価格は12月21日時点で公式に掲載されていません。
            </p>
            <p className="leading-8 text-slate-700 mb-4">同じ日に公式サイトで確認した、ほかのエアコンクリーニング業者の壁掛けタイプの料金との比較は次のとおりです（税込）。</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {["業者", "壁掛け（お掃除機能なし）", "お掃除機能付き", "対応エリア"].map((h) => (
                      <th key={h} className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["アールクリーニング", "9,680円（12月31日受付分までの特別価格・12月21日確認）", "18,700円（12月21日確認）", "東京・埼玉・神奈川・千葉"],
                    ["ダスキン", "15,400円", "26,400円", "全国"],
                    ["エアコンクリーニング清風", "13,200円", "18,700円", "関東・関西・東海の10都府県"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      {r.map((v, i) => (
                        <td key={i} className={`border border-slate-300 px-3 py-2 leading-7 ${i === 0 ? "font-semibold whitespace-nowrap" : ""}`}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              アールクリーニングは首都圏限定で、表の中ではもっとも安い表示です。11月までは期限つきのキャンペーン価格として表示され、12月1日の確認時点では期限の表示がなくなりましたが、12月5日の確認では「12月10日までの受付」の特別価格として再び表示され、12月11日の確認では受付期限が「12月20日まで」に延長され、12月20日の確認では同じ受付期限のまま壁掛けタイプの金額が下がり、12月21日の確認では受付期限が「12月31日まで」に延長されていました。料金は時期によって変わる場合があります。ダスキンは全国対応で価格は固定、清風はキャンペーンを行わず通常価格の定額としている点が異なります。各社の詳細は<Link href="/company/duskin-servicemaster/" className="text-sky-600 underline underline-offset-2">ダスキンの口コミ・評判</Link>・<Link href="/company/seifu-ac/" className="text-sky-600 underline underline-offset-2">清風の口コミ・評判</Link>、相場全体は<Link href="/cost/cleaning-fee/" className="text-sky-600 underline underline-offset-2">エアコンクリーニングの料金相場</Link>にまとめています。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：各社公式サイトの掲載価格（2026年10月14日確認。アールクリーニングは2026年12月22日に再確認）。キャンペーン・料金は変わる場合があります。</p>
          </section>

          <section id="review-summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ総評</h2>
            <p className="leading-8 text-slate-700">
              アールクリーニングは、くらしのマーケットの店舗ページで総合4.73/5.0・口コミ662件(2026年12月22日確認。8月1日・10月28日の確認時点から変わらず)という高い評価を得ています。当サイトが2026年11月19日に「トップレビュー」のうちエアコンクリーニングの口コミ15件を読んだところ、スタッフの対応に触れたものが12件、連絡・予約の早さや柔軟さに触れたものが4件、作業前後の写真や汚れた水を見せてもらえたという内容が2件でした（重複あり）。662件全体の内訳ではありません。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              一方、みん評の口コミは15件(2026年12月22日確認)と少数ながら評価が二極化しており、水漏れで部屋が濡れたという報告や、洗浄範囲・トラブル後の対応への不満といった否定的な声も確認できます。2026年7月以降に投稿された5件は、星1以下が4件、星3が1件でした。掲載先によって評価が分かれているため、作業範囲と万一の際の補償を申し込み時にご確認ください。
            </p>
            <h3 className="mt-6 font-bold text-slate-900">口コミサイト別の評価（2026年12月22日確認）</h3>
            <p className="mt-2 leading-8 text-slate-700">
              評価はサイトによって大きく異なります。件数の多いくらしのマーケットでは星5が全体の約8割を占める一方、件数の少ないみん評では平均が3点を下回ります。どちらか一方だけで判断せず、件数と低評価の内容をあわせてご確認ください。
            </p>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold">口コミサイト</th>
                    <th className="text-left px-4 py-3 font-semibold">評価</th>
                    <th className="text-left px-4 py-3 font-semibold">件数・内訳</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["くらしのマーケット", "4.73／5.0", "662件（星5：545件・星4：83件・星3：18件・星2：7件・星1：9件。星1〜2は合計16件・約2.4%）"],
                    ["みん評", "2.72", "15件（星5：4件・星4：1件・星3：1件・星1：8件・星なしの「論外」：1件。当サイト集計）"],
                    ["公式サイトの表示", "4.7", "件数の記載なし（2026年8月31日現在の表示）"],
                  ].map(([k, v, n], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 px-4 py-3 border-t border-slate-100">{k}</th>
                      <td className="align-top text-slate-700 px-4 py-3 border-t border-slate-100 whitespace-nowrap">{v}</td>
                      <td className="text-slate-700 px-4 py-3 border-t border-slate-100">{n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://curama.jp/600123749/review/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">くらしのマーケット アールクリーニングの口コミ</a>（2026年12月22日確認）／<a href="https://minhyo.jp/r-cleaning" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">みん評 アールクリーニング</a>（2026年12月22日確認）／公式サイト。評価・件数は投稿により変動します。</p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "アールクリーニング"],
                    ["運営会社", "株式会社Fire Works(東京都杉並区上高井戸)"],
                    ["サービス内容", "エアコンクリーニング／ハウスクリーニング 等"],
                    ["対応エリア", "東京都・埼玉県・神奈川県・千葉県(エリア外は出張料金3,000円〜で対応の案内あり)"],
                    ["受付方法", "Web予約は24時間受付（公式サイトの表示・2026年12月31日確認）"],
                    ["施工内容", "独自洗剤＋高圧洗浄による分解洗浄／防カビ・抗菌コートを標準工程で施工"],
                    ["支払い方法", "各種クレジットカード／電子マネー"],
                    ["電話番号", "公式サイトの4ページに表示なし（2026年12月31日確認）。12月26日の確認時点では0120-007-601・年中無休9時〜18時の表示"],
                    ["公式サイト", "r-cleaning.com"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式サイトの掲載情報(運営会社は2026年10月14日確認)。受付時間や料金は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">良い口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトの方針として、口コミ本文の転載・創作は行わず、件数を数えられた内容の要約のみをお伝えしています。くらしのマーケットの店舗ページ（総合4.73／5.0・口コミ662件、2026年11月19日確認）で、初期表示の「トップレビュー」20件を当サイトで読み、エアコンクリーニングの口コミ15件が何に触れているかを数えました（残り5件は浴室・トイレ・キッチンのクリーニングの口コミです）。
            </p>
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">エアコンクリーニングの口コミ15件が触れていた内容（1件で複数に該当あり）</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>スタッフの対応（丁寧・手際がよい・感じがよい）：12件</li>
                <li>汚れ・臭い・音の改善（きれいになった、カビ臭さや運転音がなくなった）：6件</li>
                <li>連絡・予約の早さや柔軟さ（質問への返答が早い、前日や大型連休中の依頼に対応）：4件</li>
                <li>作業前後の写真や汚れた水を見せてもらえた：2件</li>
                <li>提示どおりの料金で追加料金がなかった：1件</li>
              </ul>
              <p className="mt-3 text-slate-700 text-[0.95rem] leading-7">15件のうち星4の1件は「思ったよりもエアコン自体に汚れが少なかった」ことを減点の理由としており、作業への不満を書いた口コミはこの15件にはありませんでした。</p>
            </div>
            <p className="mt-4 text-xs text-slate-400">※「トップレビュー」の並びはくらしのマーケットが決めており、表示された20件の投稿日は2020年7月〜2025年5月です。最近の口コミや低評価の口コミを代表するものではありません。低評価の内訳は上の「口コミサイト別の評価」と下の「悪い口コミ」の節をご覧ください。以前このページに掲載していた傾向の要約（2026年7月19日調査）とGoogleマップの評価件数は、件数と出典を確認し直せなかったため削除しました。</p>
            <p className="mt-2 text-xs text-slate-400">出典: <a href="https://curama.jp/600123749/review/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">くらしのマーケット アールクリーニングの口コミ（トップレビュー20件）</a>（2026年11月19日確認）</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">悪い口コミ・利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              高評価が多い一方で、口コミ件数の多いサービスという性質上、
              <strong className="font-semibold">スタッフによって対応や仕上がりの感じ方に差が出る場合がある</strong>
              点にご留意ください。申し込み時には、次の点を確認することをおすすめします。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>担当スタッフによって作業の丁寧さや仕上がりの感じ方に差が出る場合があります</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>故障の「修理」ではなくクリーニングのサービスのため、目的に合うかをご確認ください</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>繁忙期(夏前など)は予約が取りにくく、希望日に作業できない場合があります</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>料金やオプションは条件・期間が変わる場合があるため、申し込み時に総額をご確認ください</li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              なお、みん評では水漏れ事故や洗浄範囲への不満、トラブル後の対応に関する否定的な声も確認できます(件数は15件と少数で、評価は二極化しています)。万一に備え、補償の有無と連絡窓口を作業前にご確認ください。
            </p>
            <h3 className="mt-6 font-bold text-slate-900">2026年7月以降の投稿で挙がっている点と、依頼前の確認事項</h3>
            <p className="mt-2 leading-8 text-slate-700">
              みん評に2026年7月〜12月に投稿された5件の内容を、当サイトで要約しました。いずれも投稿者個人の体験で、当サイトが事実関係を確認したものではありません。
            </p>
            <ul className="mt-3 space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>作業当日に防カビなどの追加オプションをすすめられたという投稿が2件あります。必要なオプションと金額は、予約時に決めておくと比較しやすくなります</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>当日の追加分の扱い（割引価格が適用されない、追加を受けてもらえない）が事前の説明と違ったという投稿が2件あります。当日の追加が可能か、料金はいくらかを申し込み時にご確認ください</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>所要時間が案内より長かったという投稿が1件あります。作業後の予定には余裕を持たせることをおすすめします</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>作業後にGoogleへ評価を投稿すると500円引きになると案内されたという投稿が1件あります。口コミサイトの評点は、投稿の経緯によって偏る場合がある点もあわせてご覧ください</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>不用品回収を含む依頼で、受付と担当者の連絡が行き違ったという投稿が1件あります。クリーニング以外の依頼は、対応の可否を先にご確認ください</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">参照元: <a href="https://minhyo.jp/r-cleaning" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">みん評(アールクリーニングの口コミ・15件)</a>(2026年12月22日確認) ／ <a href="https://selectra.jp/home/review/r-cleaning" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">セレクトラのレビュー記事</a>(2026年8月1日確認)</p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+61C2Q" label="アールクリーニング公式サイトを見る" lead="口コミの傾向を踏まえてご検討ください。詳細は公式サイトでご確認いただけます" />

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>壁掛け税込9,680円（2台目以降は税込9,350円・12月31日受付分までの特別価格）で、表の3社の中ではもっとも安い表示（2026年12月21日・公式確認）</li>
                  <li>防カビ・抗菌コートを標準の作業工程として実施</li>
                  <li>作業実績50万件で口コミ件数が多く、評価の確認が容易</li>
                  <li>各種クレジットカード・電子マネーに対応</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリアが首都圏中心(エリア外は出張料金)</li>
                  <li>故障修理ではなくクリーニングのサービス</li>
                  <li>スタッフにより仕上がりの感じ方に差が出る場合あり</li>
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
                  <li>首都圏で費用を抑えてエアコンを洗浄したい方</li>
                  <li>口コミ件数の多いサービスから、評価を確認して選びたい方</li>
                  <li>ニオイや効きの悪さを内部洗浄で改善したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>対応エリアから大きく離れた地域にお住まいの方</li>
                  <li>清掃ではなく、故障の修理を依頼したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              アールクリーニングの公式サイトでは、エアコンクリーニングの料金の目安が次のように案内されています(税込・調査時点)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["壁掛けタイプ", "8,800円(税込9,680円)／2台目以降 8,500円(税込9,350円)"],
                    ["埋め込み型(家庭用天井埋込1・2方向)", "19,800円(税込21,780円)"],
                    ["室外機・追加オプション", "別途(申し込み時に確認)"],
                    ["防カビ・抗菌コート", "標準の作業工程で施工(公式)"],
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
              料金・キャンペーンは時期によって変わる場合があります（上記は2026年12月21日の公式表示）。台数や機種、オプションによって総額が変わるため、申し込み時に最新の料金と総額をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は公式サイト掲載の目安です。最新の金額は申し込み時にご確認ください。</p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+61C2Q" label="アールクリーニング公式サイトを見る" lead="料金の詳細と正確な見積もりは、公式サイトの無料相談でご確認いただけます" />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["Webで相談・予約", "機種や台数、汚れの状況を伝えます。公式サイトではWeb予約を24時間受け付けていると案内しています（2026年12月31日確認）。"],
                ["日程の調整", "都合の良い日時を調整します。質問への返答が早いという評価が見られます。"],
                ["訪問・養生", "スタッフが訪問し、周囲を養生します。"],
                ["分解洗浄", "独自洗剤と高圧洗浄で、内部のカビ・ホコリを洗浄します。"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み〜作業完了までの流れ【詳細版】</h2>
            <p className="leading-8 text-slate-700 mb-6">
              2026年8月2日に公式サイトの「ご依頼の流れ」ページとエアコンクリーニング詳細ページで確認できた情報をもとに、申し込みから作業完了までの流れをさらに詳しく整理しました。
            </p>
            <ol className="space-y-4">
              {[
                ["見積もり依頼", "掃除箇所・希望日程・住所などのほか、エアコンのお掃除機能の有無と駐車場の有無を確認されます。お掃除機能付きは料金が変わるため、機種名や室内機の型番を控えておくと手続きが円滑に進みます。見積金額が折り合わない場合はキャンセルでき、出張・見積もり費用はかからないと案内されています。"],
                ["前日までの準備", "作業箇所周辺の荷物は事前に移動しておくよう案内されています。キャンセル・日程変更は前日14:59までなら無料です(15:00以降は100%のキャンセル料)。"],
                ["訪問・作業前の確認", "スタッフが訪問し、作業前に清掃箇所を確認します。公式サイトでは「基本的に追加料金は発生しません」と案内されています。"],
                ["分解洗浄(壁掛けで約1.5時間)", "公式サイトでは、分解→養生→洗剤噴射→部品洗浄→内部洗浄→内部乾燥→組立という工程が案内されており、壁掛けタイプの作業時間は約1.5時間とされています。"],
                ["動作確認・支払い", "仕上がりと動作を確認し、現金・各種クレジットカード・電子マネー/QR決済(一部を除く)で支払って完了です。"],
                ["アフター対応", "作業後の不具合の報告は2週間以内に申し付けるよう案内されています。気になる点があれば早めにご連絡ください。"],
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
            <p className="mt-4 text-xs text-slate-400">※2026年8月2日公式確認。流れ・条件は変更される場合があります。最新の内容は申し込み時にご確認ください。</p>
          </section>

          <section id="menu-price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">機種・メニュー別の料金の見方</h2>
            <p className="leading-8 text-slate-700">
              アールクリーニングの料金は、2026年11月30日までは「通常価格」と「キャンペーン価格」の2種類で表示され、12月1日の確認時点では1つの価格のみの表示でしたが、12月5日の確認では「12月10日までの受付」の特別価格と通常価格の2種類の表示に戻っていました（12月11日の確認では、受付期限が「12月20日まで」に延長され、12月20日の確認では壁掛けタイプの金額が下がり、12月21日の確認では受付期限が「12月31日まで」に延長されていました）。2026年12月21日に公式サイトのエアコンクリーニング詳細ページ・埋め込み型ページで再確認した料金は次のとおりです。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["壁掛けタイプ(通常機) 1台目", "8,800円(税込9,680円)／12月15日の確認時点では税込10,780円"],
                    ["壁掛けタイプ(通常機) 2台目以降", "8,500円(税込9,350円)／12月15日の確認時点では税込9,680円"],
                    ["お掃除機能付き 1台目", "17,000円(税込18,700円)"],
                    ["お掃除機能付き 2台目以降", "記載なし（12月1日の確認時点では税込18,200円）"],
                    ["家庭用天井埋込(1・2方向)", "19,800円(税込21,780円)"],
                    ["家庭用天井埋込(4方向)", "29,800円(税込32,780円)"],
                    ["室外機清掃(オプション)", "4,510円(税込)/台（12月5日の確認時点では4,500円）"],
                    ["ドレンホース洗浄(オプション)", "2,530円(税込)/箇所（12月5日の確認時点では2,500円）"],
                    ["防虫キャップ取付(オプション)", "1,650円/箇所"],
                    ["防カビ・抗菌コート", "標準の作業工程で施工(公式)"],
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
              料金表を見るうえでのポイントは3点です。第一に、<strong className="font-semibold">2台目以降は1台目より安くなる複数台割引</strong>があるため、複数台まとめて依頼すると1台あたりの単価を下げられます。第二に、お掃除機能付きは通常機より高くなるため、<strong className="font-semibold">機種のお掃除機能の有無を正しく申告する</strong>ことが見積もりと請求の相違を防ぐうえで重要です。第三に、11月までのキャンペーン価格には期限が表示されており(10月20日まで→10月31日受付分まで→11月10日受付分まで→11月20日受付分まで→11月30日受付分までと、期限の表示が延長されてきました)、12月1日の確認時点では期限の表示がなくなり2台目以降の金額が変わりましたが、12月5日の確認では「12月10日までの受付」の特別価格に戻り、12月11日の確認では「12月20日までの受付」に延長され、12月20日の確認では同じ受付期限のまま壁掛けタイプが1台目税込9,680円・2台目以降税込9,350円に下がり、12月21日の確認では受付期限が「12月31日まで」に延長されていました。料金は時期によって変わる場合があります。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              対応範囲については、取り外しができない部品がある場合や機器が故障している場合は部分的な作業のみになると案内されています。また、洗浄起因の故障への保証は製造10年未満のエアコンが対象とされ、10年以上経過した設備は保証できない場合があると記載されています。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は2026年12月21日に公式サイト（エアコンクリーニングページ・埋め込み型ページ）で確認した掲載内容です（ドレンホース洗浄・防虫キャップ取付も同日に確認）。料金・キャンペーンの内容は時期により変わる場合があります。</p>
          </section>

          <section id="pack" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">時間制パックプラン・リピーター割引</h2>
            <p className="leading-8 text-slate-700">
              アールクリーニングは、箇所ごとの料金のほかに、<strong className="font-semibold">決まった時間内で掃除する箇所を選べる「激トク時間パック」</strong>を公式サイトで案内しています。エアコンクリーニングと水回りなどをまとめて依頼したい場合は、単品の合計額とパックの料金を比べてから申し込むことをおすすめします。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["激トク3時間パック", "税込27,390円（料金一律）。3時間以内で箇所を組み合わせる"],
                    ["エアコンの所要時間の目安（パック内）", "壁掛け1台1.0時間・2台2.0時間・室外機0.5時間。埋め込み型は選択項目に無し"],
                    ["ほかに選べる箇所", "キッチン・レンジフード・浴室・トイレ・洗面台・ベランダ・窓/サッシ/雨戸・追い焚き配管など"],
                    ["4時間・6時間パック", "あり（料金・条件は公式の各パックページで確認）"],
                    ["パックの注意事項", "10年以上経過した設備は保障できない場合あり／作業後の不具合・汚れ残りの申し出は2週間以内／キャンセルは予約日前日14:59まで無料"],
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
              たとえば壁掛けエアコン2台(2.0時間)と浴室を組み合わせる場合、パックの時間内に収まるかどうかは箇所の所要時間によって変わります。申し込み前に、希望する箇所の組み合わせが時間内に収まるかを公式サイトの申し込みフォームでご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              また、公式サイトのお知らせ(2026年7月27日掲載)では、依頼した方全員に<strong className="font-semibold">次回以降使える1,000円OFFクーポン</strong>(依頼金額が税込10,000円以下の場合は500円OFF)を作業当日に渡すと案内しています。家族・友人も使えますが、他のクーポンや割引キャンペーンとは併用できず、有効期限はお知らせに記載がありません。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：アールクリーニング公式サイト「激トク3時間パック」ページ・お知らせ「リピーター割引」(いずれも2026年10月31日確認)。4時間・6時間パックの料金はメニュー上の表示のみで、税込・税抜の別を確認できなかったため掲載していません。内容は変更される場合があります。</p>
          </section>

          <section id="payment" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">支払い方法・キャンセル規定・ギフト券</h2>
            <p className="leading-8 text-slate-700">
              支払いは作業完了後で、公式サイトでは<strong className="font-semibold">現金・各種クレジットカード・電子マネー/QR決済</strong>(一部を除く)に対応すると案内されています(2026年8月2日確認)。利用したい決済手段が決まっている場合は、申し込み時に利用可否をご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">キャンセル・日程変更の規定は次のとおり明記されています。</p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["予約日前日の14:59まで", "キャンセル料なし"],
                    ["予約日前日の15:00以降", "料金の100%(日程変更も同様)"],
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
              前日15:00を境に全額のキャンセル料が発生する規定のため、天候や体調により予定が変わる可能性がある場合は、<strong className="font-semibold">前日の昼までに連絡する</strong>ことをおすすめします。なお、見積もり段階で金額が折り合わない場合のキャンセルは可能で、出張・見積もり費用はかからないと案内されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              また、公式サイトでは<strong className="font-semibold">「おそうじギフト券」(1枚10,000円・税込)</strong>を販売しています。全メニューで使え、有効期限は購入から1年間、使えるのは東京都・埼玉県・神奈川県・千葉県の対応エリア内です。申し込みは公式サイトのフォームまたは電話で、ギフト券は送料無料で郵送されると案内されています(2026年10月30日確認)。口コミサイトや比較記事でも「贈り物や景品に使える」点が特徴として挙げられていますが、エリア外に住む方へ贈る場合は使えない点に注意が必要です。
            </p>
            <p className="mt-3 text-xs text-slate-400">※2026年8月2日公式確認。規定は変更される場合があります。</p>
          </section>

          <section id="extra-fee" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">追加料金がかかるケース（公式の注意事項）</h2>
            <p className="leading-8 text-slate-700">
              公式サイトのエアコンクリーニングページでは「当社は余計な追加料金は頂きません」と案内されています。ただし、同じページとよくある質問ページの注意事項には、料金に関わる次の記載があります（2026年10月21日確認）。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["駐車スペースがない場合", "当日のパーキング料金は利用者の負担"],
                    ["対応エリア（東京・埼玉・神奈川・千葉）外", "出張料金 3,000円〜"],
                    ["領収書の再発行", "1回あたり1,000円（税抜）"],
                    ["予約日前日15:00以降のキャンセル・日程変更", "料金の100%"],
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
              料金以外の注意事項として、取り外しができない箇所や故障している場合は部分的な作業のみになるか作業を受けられない場合があること、設備の劣化により塗装がはがれる場合があること、変質・染色による汚れは完全には落ちない場合があることも明記されています。当日は水道と電源を借りるほか、お風呂場やベランダのスペースを使う場合があります。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              一部の紹介記事では、大型機種や高所設置で料金が変わると説明されていますが、2026年10月21日時点の公式サイトのエアコンクリーニングページとよくある質問ページには、本体の幅や設置の高さによる追加料金の記載は確認できませんでした。該当しそうな機種の場合は、見積もり時に総額をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://r-cleaning.com/air-conditioner/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">公式サイト エアコンクリーニング</a>・<a href="https://r-cleaning.com/qa/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">よくある質問</a>（2026年10月21日確認）。条件は変更される場合があります。</p>
          </section>

          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見積もりで確認すべきチェックポイント</h2>
            <p className="leading-8 text-slate-700 mb-4">
              アールクリーニングは料金の表示が時期によって変わってきたため（2026年11月まではキャンペーン価格と期限の表示、12月1日の確認時点では期限の表示なし、12月5日の確認では「12月10日までの受付」、12月11日・20日の確認では「12月20日までの受付」、12月21日の確認では「12月31日までの受付」の特別価格を表示し、20日の確認では壁掛けタイプの金額が下がっていました）、見積もり時に条件を確定しておくことで、当日の相違を防げます。申し込み前に次の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">税込総額</strong>：台数(2台目以降の割引適用)・お掃除機能の有無・室外機やドレンホースなどオプションを含めた合計金額をご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">キャンペーンの適用条件</strong>：申し込み時点の価格と期限(時期により変動)をご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">機種の申告</strong>：お掃除機能付きかどうか(型番で確認)。申告漏れは当日の金額変更につながる場合があります</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">古い機種の保証</strong>：製造10年以上の機種は保証できない場合があるため、依頼可否と条件を事前にご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">エリア・駐車場</strong>：対応エリア外の場合の出張料金(3,000円〜)と、駐車場の有無をご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">キャンセル期限</strong>：前日14:59まで無料・15:00以降100%という規定を、あらためてご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">アフター窓口</strong>：不具合報告の期限は2週間以内です。連絡先を控えておくことをおすすめします</span></li>
            </ul>
            <p className="mt-5 leading-8 text-slate-700">
              補償体制については、公式サイトの「安心のための取り組み」ページに、<strong className="font-semibold">最大1億円の損害賠償保険に加入している</strong>ことと、作業後2週間の保証(気づかなかった不具合の報告に対応)が明記されています(2026年8月2日確認)。あわせて、使い捨てスリッパの持参、女性のみの世帯などへの女性スタッフの指名対応、予約前日のSMS確認、静音性の高い高圧洗浄機の使用、自社研修施設でのスタッフ教育といった取り組みも案内されています。一方、経年劣化(10年以上)による破損や落ちない変色、取り外せない部品などは保証の対象外になる場合があると注記されているため、古い機種は依頼前の確認が重要です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              なお、運営会社については、2026年8月2日の確認時点で公式サイトの運営会社ページに株式会社Fire Works(東京都杉並区上高井戸)と記載されていることが確認できました(それ以前の調査時点では会社名の明記が確認できませんでした)。営業時間は、2026年12月26日の確認時点まで9時〜18時・年中無休と表示されていましたが、12月31日に確認した公式サイトの4ページでは、電話番号とともに表示がなくなっていました。
            </p>
          </section>

          <section id="confusion" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">同名・類似業者との混同に注意</h2>
            <p className="leading-8 text-slate-700">
              「アールクリーニング」という名称は、自宅から衣類を預ける<strong className="font-semibold">宅配衣類クリーニングのサービス</strong>を指して使われている例も確認できます。本記事で紹介しているのは、東京都を拠点に首都圏でエアコンクリーニング・ハウスクリーニングを行うアールクリーニング(公式サイト: r-cleaning.com)で、衣類の宅配クリーニングとは業態が異なります。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              また、千葉県船橋市周辺には<strong className="font-semibold">「アールクリーン」という名前の似た別のクリーニング業者</strong>があり、ミツモアなどでは高評価・口コミ件数の多い店舗として表示されます（ミツモアの「アールクリーン」は千葉県船橋市・評価4.9・口コミ1,784件、2026年10月23日確認）。「アールクリーニング エアコンクリーニング」の検索結果にもミツモアの同店ページが表示されるため、当ページで紹介しているアールクリーニング（くらしのマーケット4.73・662件）の評価と混同しないようご注意ください。名称が一文字のみ異なるため、評価を確認する際は店名をよくご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              顧客満足度ランキングを参照する際も名称の確認が必要です。2026年11月11日に「オリコン顧客満足度ランキング ハウスクリーニング」2026年版（更新日2026年4月1日・回答5,211人）を確認したところ、調査対象13社にアールクリーニングは含まれていませんでした。調査対象には名称の似た「アールおそうじセンター」が含まれていますが、当サイトでは同社とアールクリーニング（運営：株式会社Fire Works）が同じ事業者であるかを確認できていません。ランキングの順位や得点をアールクリーニングの評価として扱わないようご注意ください。
            </p>
            <p className="mt-2 text-xs text-slate-400">参照元: <a href="https://life.oricon.co.jp/rank-house-cleaning/spot/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">オリコン顧客満足度ランキング（ハウスクリーニング・エアコンクリーニング部門 2026年版）</a>・2026年11月11日確認</p>
            <p className="mt-4 leading-8 text-slate-700">
              口コミや評判を調べる際は、次の点を確認すると別業態の同名サービスと取り違えるのを防げます。
            </p>
            <ul className="mt-3 space-y-2 text-slate-700 text-[0.95rem] leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>「エアコンクリーニング」「ハウスクリーニング」の文脈での評価かどうか(衣類の仕上がりの話であれば別サービスの可能性)</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>公式サイトのドメインが「r-cleaning.com」か</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>対応エリアが東京・埼玉・神奈川・千葉の首都圏か</li>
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
              アールクリーニングは、首都圏を中心に独自洗剤＋高圧洗浄でエアコンクリーニングを行うサービスです。くらしのマーケットでは総合4.73（662件）と高い評価ですが、みん評の15件では評価が二極化しています（いずれも2026年12月22日確認）。故障の修理ではなくクリーニングのサービスである点にもご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金は機種・台数・オプションで変わります。料金やキャンペーンは時期で変わる場合があるため、申し込み時に総額を確認し、納得したうえで依頼されることをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">首都圏にお住まいの方は、公式サイトで料金と空き状況をご確認ください。</p>
              <div className="flex justify-center mb-5">
                <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+601S1" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www22.a8.net/svt/bgt?aid=260628928542&wid=013&eno=01&mid=s00000022947001008000&mc=1" /></a>
              </div>
              <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+61C2Q" target="_blank" rel="sponsored nofollow" className="ac-btn ac-btn-cta px-10 py-4 text-lg">
                アールクリーニング公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場と業者別の口コミ" },
                { href: "/company/osoji-labo/", label: "おそうじLaboの口コミ・評判" },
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
      <StickyCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+8YP7WY+4X26+61C2Q" label="アールクリーニング公式サイトを見る" />
</article>
    </>
  );
}
