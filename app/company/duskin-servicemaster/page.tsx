import type { Metadata } from "next";
import { StickyCta, MiniCta } from "@/app/components/AffCta";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";
import AffiliateBanner from "@/app/components/AffiliateBanner";

export const metadata: Metadata = {
  title:
    "ダスキンのエアコンクリーニングの口コミ・評判｜悪い口コミ・料金・満足の保証の調査結果【2026年12月】",
  description:
    "ダスキンのエアコンクリーニング（サービスマスター）の口コミ・評判をまとめました。オリコン顧客満足度・みん評・セレクトラで公開されている利用者の評価、料金の目安、対応エリア、注意点、メリットを中立的な立場で解説します。",
  alternates: { canonical: "/company/duskin-servicemaster" },
};

const UPDATED = "2026年12月26日";

const toc = [
  { id: "summary", label: "ダスキン サービスマスターとは" },
  { id: "latest", label: "2026年11月の料金・キャンペーン・保証の申し出期限" },
  { id: "review-summary", label: "口コミ総評" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "良い口コミ・評判" },
  { id: "bad", label: "悪い口コミ・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "flow-detail", label: "申し込み〜作業完了までの流れ【詳細版】" },
  { id: "menu-price", label: "機種別の対応範囲と料金の見方" },
  { id: "payment", label: "支払い方法・キャンセル規定" },
  { id: "checklist", label: "見積もりで確認すべきチェックポイント" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "ダスキン サービスマスターはエアコン修理にも対応していますか？",
    a: "ダスキンのエアコンクリーニングは、内部を分解洗浄するハウスクリーニングのサービスです。故障の修理ではなく、カビ・ホコリ・汚れを洗い流して、ニオイや効きの改善を目指すサービスである点に注意してください。ダスキン公式のWEBお見積りページでも「部品の交換、クーラーガスの補充などは行っておりませんので、最寄りの電気店、修理店へのご相談をお願いします」と案内されています(2026年10月26日確認)。故障の場合はメーカーや修理業者へご相談ください。",
  },
  {
    q: "古いエアコンでもダスキンにクリーニングを頼めますか？",
    a: "ダスキン公式のWEBお見積りページでは、エアコンの補修用性能部品の保有期間が製造後9年であることを示したうえで、長期使用のエアコンについての確認事項を設けています。また「オーバーホール(分解点検・検査)ではございませんので熱交換器・ドレンパン等、取り外さない場合もございます」と記載されています(2026年10月26日確認)。製造から年数がたった機種は、申し込み時に対応の可否をご確認ください。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "ダスキンは全国に約1,200店舗を展開しており、幅広い地域に対応しています。実際の作業は地域の加盟店(フランチャイズ)が担当するため、店舗によって対応状況が異なる場合があります。申し込み時に、最寄り店舗の対応エリアと空き状況をご確認ください。",
  },
  {
    q: "料金はどのくらいですか？",
    a: "公式サイトでは、壁掛けタイプ1台15,400円(税込)、2台セット25,300円、お掃除機能付き26,400円などと案内されています(調査時点)。抗菌コート+2,750円、室外機+6,600円などのオプションがあります。土日祝・夜間は追加費用が生じる場合があるため、申し込み時に確認してください。",
  },
  {
    q: "他社より料金は高めですか？",
    a: "個人事業者や低価格帯の業者と比べると料金は高めの設定です。一方で、オリコン顧客満足度（エアコンクリーニング部門 2026年版）では80.8点・2位と評価されています。料金とサポート体制のどちらを重視するかに応じて選ぶことをおすすめします。",
  },
  {
    q: "作業前に確認しておくことはありますか？",
    a: "公式サイトでは、駐車スペースの確保が必要(なければ有料駐車場を利用)、対象は幅120cm未満のエアコン、といった条件が案内されています。土日祝・夜間作業は追加費用が生じる場合があるため、事前にご確認ください。",
  },
  {
    q: "キャンセル料はいつから発生しますか？",
    a: "公式のWEBお見積もりページでは、サービス実施日の変更・中止は少なくとも2日前(土・日・祝日を除く)までに連絡するよう案内されています。前日のキャンセルはサービス予定額(税抜)の15%、当日はサービス予定額(税抜)の30%のキャンセル料がかかると記載されています(2026年8月2日公式確認)。",
  },
  {
    q: "お掃除機能付きエアコンの料金はいくらですか？",
    a: "公式サイトでは、お掃除機能付きエアコンは1台26,400円、2台セット47,300円、3台目以降は1台につき23,650円(いずれも税込)と案内されています。また、本体両側にファンがついているタイプや特殊構造のタイプは、お掃除機能付きの料金が適用されると記載されています(2026年8月2日公式確認)。",
  },
  {
    q: "天井埋め込みタイプのエアコンにも対応していますか？",
    a: "対応しています。公式サイトでは天井埋込1・2方向タイプのエアコンクリーニングが34,100円(税込)〜と案内されています(2026年8月2日・11月13日公式確認)。機種や設置状況で金額が変わるため、正確な金額は見積もりで確認してください。",
  },
  {
    q: "支払いにクレジットカードは使えますか？",
    a: "公式のWEBお見積もりページには、クレジットカード決済を選択した場合にダスキンの会員プログラム(DDuet)のコインがサービス料金(税抜)の1%分付与されるという記載があり、クレジットカード決済に関する案内が確認できます(2026年8月2日確認)。現金などその他の支払い方法の可否は公式サイトに一覧の記載が確認できなかったため、担当店にご確認ください。",
  },
  {
    q: "最低利用金額はありますか？",
    a: "公式のWEBお見積もりページでは「サービスは1回あたり11,000円(税込)以上で承ります」と案内されています(2026年8月2日確認)。壁掛けタイプ1台(15,400円)であれば単体でこの条件を満たします。",
  },
  {
    q: "仕上がりに満足できなかった場合はどうなりますか？",
    a: "ダスキンには「満足の保証」という制度があり、サービスに満足できなかった場合には満足されるまで何度でもサービスをやり直すと公式サイトに明記されています。対象サービスにはサービスマスター(ハウスクリーニング)が含まれます(2026年8月2日確認)。申し出は作業終了時に仕上がりを確認してサインしたうえで、実施日を含む3日以内(土日祝を除く)に担当店へ連絡する決まりです(2026年10月14日確認)。",
  },
  {
    q: "ダスキンのエアコンクリーニングが「やばい」と検索されるのはなぜですか？",
    a: "「やばい」という検索は、みん評などで水漏れ・ルーバー破損といった作業後のトラブルの投稿が見られることが背景にあると考えられます。一方で、大手の体制や時間厳守を評価する声もあり、評価は加盟店(担当店)によって分かれます。ダスキンには不備があればやり直す「満足の保証」があり、申し出は実施日を含む3日以内(土日祝を除く)です。作業直後に動作と仕上がりを確認し、気になる点はその場または期限内に伝えることをおすすめします(2026年10月14日公式確認)。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "ダスキンのエアコンクリーニングの口コミ・評判｜悪い口コミ・料金・満足の保証の調査結果【2026年12月】",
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
          { name: "ダスキン サービスマスターの口コミ・評判", href: "/company/duskin-servicemaster" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコンクリーニング業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            ダスキンのエアコンクリーニングの口コミ・評判
            <br className="hidden md:block" />
            悪い口コミ・料金・満足の保証の調査結果【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-26">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="duskin-servicemaster" name="ダスキン サービスマスター" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            料金が高めでも実績のある大手に依頼したい場合に、候補となるのが
            <strong className="font-semibold text-slate-900">ダスキン サービスマスター</strong>
            のエアコンクリーニングです。本記事では、全国に約1,200店舗を展開するダスキンについて、オリコン顧客満足度やみん評・セレクトラなどで公開されている利用者の評価、料金の目安、対応エリア、メリットと注意点を、中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※ダスキンのエアコンクリーニングは故障の「修理」ではなく（公式でも部品交換・ガス補充は行わないと案内されています。故障は<Link href="/guide/where-to-repair/" className="text-sky-700 underline">エアコン修理の依頼先</Link>をご覧ください）、内部を分解洗浄する「クリーニング」のサービスです。本記事の口コミは、オリコン顧客満足度・みん評・セレクトラ・mybestで公開されている評価を、件数と確認日を添えて要約したものです。料金や対応内容は時期・地域・店舗により変わるため、最新の情報は申し込み時にご確認ください(初回調査：2026年6月／料金・保証は2026年10月14日（料金とキャンペーンは11月13日にも再確認）、口コミサイトの件数・傾向は2026年10月27日に再確認)。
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
            <div className="flex justify-center mb-4"><a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+60OXD" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www27.a8.net/svt/bgt?aid=260628928547&wid=013&eno=01&mid=s00000023342001011000&mc=1" /></a></div>
            <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+63WO2" target="_blank" rel="sponsored nofollow noopener" className="ac-btn ac-btn-cta px-10 py-4 text-lg">ダスキン サービスマスター公式サイトを見る →</a>
            <p className="mt-3 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ダスキン サービスマスターとは</h2>
            <p className="leading-8 text-slate-700">
              ダスキン サービスマスターは、株式会社ダスキンが展開するハウスクリーニングのブランドで、エアコンクリーニングにも対応しています。徹底分解洗浄により、内部のカビ・ホコリを洗い流し、公式サイトでは「風速約40%アップ」の効果を掲げています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              「30年以上」の経験、「300万件の実績」（家庭用エアコンクリーニングの2015年4月〜2025年3月末の実績）、全国1,208店舗（2025年2月末時点）での対応を公表しており、「満足の保証制度」も設けています（2026年10月15日・公式確認）。実際の作業は地域の加盟店が担当します。
            </p>
            <AffiliateBanner
              slug="duskin-servicemaster"
              heading="公式サイトで詳細・料金を確認する"
              note="大手の体制と仕上がりの品質を重視される方は、公式サイトで料金と最寄り店舗をご確認ください。"
            />
          </section>

          <section id="latest" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2026年11月の料金・キャンペーン・保証の申し出期限</h2>
            <p className="leading-8 text-slate-700 mb-4">
              2026年10月14日に公式サイト（duskin.jp）でエアコンクリーニングの料金ページと「満足の保証」のページを確認し直しました。料金は8月の確認時点から変わっていません（税込）。2026年11月13日にもエアコンクリーニングのページを確認し、壁掛けタイプの標準料金15,400円（税抜14,000円）・天井埋込1・2方向タイプ34,100円〜と、キャッシュレスキャンペーンの実施中表示に変更がないことを確かめました。2026年12月1日に同じページを確認したところ、標準料金（壁掛けタイプ15,400円・天井埋込1・2方向タイプ34,100円〜）に変更はなく、キャッシュレスキャンペーン第2弾（11月30日まで）の表示はなくなっていました。新しいキャンペーンの有無は、依頼の前に公式サイトでご確認ください。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["壁掛け（幅120cm未満）", "1台15,400円／2台セット25,300円／3台目以降1台12,650円"],
                    ["壁掛け（幅120cm以上・お掃除機能なし）", "18,700円"],
                    ["お掃除機能付き", "1台26,400円／2台セット47,300円／3台目以降1台23,650円"],
                    ["お掃除機能なし＋付きの2台", "36,300円"],
                    ["作業時間の目安", "お掃除機能なし1〜1.5時間／付き1.5〜3時間"],
                    ["キャンペーン", "キャッシュレスキャンペーン第2弾（2026年9月1日〜11月30日・20,000円以上を対象の決済で支払うと1,500ポイント）は終了しました（2026年12月1日に公式のエアコンクリーニングのページで表示がないことを確認）"],
                    ["満足の保証の申し出期限", "作業終了時に仕上がりを確認してサイン → 実施日を含む3日以内（土日祝を除く）に担当店へ連絡"],
                    ["問い合わせ", "ダスキンコンタクトセンター 0120-100-100（365日 8:00〜20:00）"],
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
              口コミで多く見られる「作業後の水漏れ・部品の破損」に備えるうえで重要なのが、<strong className="font-semibold">満足の保証の申し出期限が短い</strong>点です。作業当日に運転して水漏れや異音がないかを確認し、気になる点は3日以内（土日祝を除く）に担当店へお伝えください。料金は「条件があります」と注記されており、本体の両側にファンがある機種はお掃除機能付きの料金になる、土日祝や夜間は受けられない・追加費用がかかる場合がある、作業前に下見の訪問がある、といった条件が公式サイトに記載されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              他社との料金比較は、首都圏の<Link href="/company/r-cleaning/" className="text-sky-600 underline underline-offset-2">アールクリーニング</Link>（壁掛け9,680円・12月31日受付分までの特別価格・12月21日確認）、関東・関西・東海の<Link href="/company/seifu-ac/" className="text-sky-600 underline underline-offset-2">清風</Link>（壁掛け13,200円）など、同日に確認した各社の料金を<Link href="/cost/cleaning-fee/" className="text-sky-600 underline underline-offset-2">エアコンクリーニングの料金相場</Link>とあわせて見ると判断しやすくなります。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：ダスキン公式サイト（エアコンクリーニング料金ページ・満足の保証、2026年10月14日確認／料金・キャンペーン表示は11月13日に再確認）。料金の適用条件は担当店にご確認ください。</p>
          </section>

          <section id="review-summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ総評</h2>
            <p className="leading-8 text-slate-700">
              ダスキンのエアコンクリーニングは、大手ならではの安心感や2名体制での効率的な作業・時間厳守を評価する声(「料金に見合う内容」とする評価など)が確認できる一方、口コミサイト「みん評」のエアコンクリーニング関連の口コミ(127件・2026年8月1日時点)では低評価の投稿が多数を占めていることも確認でき、評価が分かれるサービスです。2026年10月23日に再確認したところ、同ページは約130件(検索結果の表示で126〜128件)・平均3.33で、エアコンクリーニングのカテゴリ平均(3.05〜3.06)をわずかに上回る水準でした。口コミサイトには不満を持った方の投稿が集まりやすい傾向があるため、平均点は単独ではなくカテゴリ平均との比較で見ることをおすすめします(みん評は当サイトから直接閲覧できないため、検索結果に表示された件数・平均で確認しています)。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              否定的な声の中心は、水漏れ・ルーバー破損など作業起因のトラブル報告、加盟店(フランチャイズ)ごとの品質のばらつき、トラブル時の対応の遅さ、料金が品質に対して割高という指摘です。当サイトが検索結果に表示されたみん評の投稿を確認した日ごとに、見られた投稿の内容と、そこから利用前に確認しておきたい点を次の表にまとめました（いずれも個別の投稿であり、全体の傾向を示すものではありません。本文の転載ではなく当サイトによる要約です）。
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-[0.9rem]">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="text-left px-3 py-2 font-semibold">確認日（みん評の件数・平均）</th>
                    <th className="text-left px-3 py-2 font-semibold">見られた投稿の内容（個別の投稿）</th>
                    <th className="text-left px-3 py-2 font-semibold">利用前に確認しておきたいこと</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="align-top px-3 py-3 border-b border-slate-100 whitespace-nowrap text-slate-600">2026年10月27日</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">作業後にエアコンが運転しなくなった・冷えなくなったのに担当店の対応に納得できなかった／WEB予約の後に担当店から連絡が来ないまま取り消した</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">作業当日の動作確認と、予約後に連絡が来るまでの目安を申し込み時に確認する</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="align-top px-3 py-3 border-b border-slate-100 whitespace-nowrap text-slate-600">2026年11月1日（126件・3.33、カテゴリ平均3.05で10月23日と同じ）</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">作業後の不具合に担当店がすぐ対応し、修理費用を担当店側で負担した（肯定的な投稿）</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">作業後のトラブルへの対応は担当店によって分かれている</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="align-top px-3 py-3 border-b border-slate-100 whitespace-nowrap text-slate-600">2026年11月12日</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">お掃除機能付きの機種で作業後に自動お掃除が動かなくなり、フィルターの取り付けに不備があった／作業後の不具合の申し出が保証の期限を過ぎていたため対応されなかった</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">お掃除機能付きの機種は、作業後に自動お掃除運転まで動かして確認する</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="align-top px-3 py-3 border-b border-slate-100 whitespace-nowrap text-slate-600">2026年11月14日（126件・3.33で変わらず）</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">作業後もニオイが取れなかった／2台を依頼したところ担当者がそれぞれ1台ずつ作業し、事前の説明がなかった</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">ニオイの改善が目的なら、送風ファン・ドレンパンまで洗浄の範囲に含まれるかを申し込み時に確認し、作業当日に運転してニオイを確かめる</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="align-top px-3 py-3 border-b border-slate-100 whitespace-nowrap text-slate-600">2026年11月15日</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">予約後に担当店の都合で作業日を2回変更された</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">繁忙期は予定に余裕のある日を選び、担当店から日程変更の連絡があったときの再調整の方法を申し込み時に確認する（お客様側からの変更・中止の連絡期限は「支払い方法・キャンセル規定」を参照）</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="align-top px-3 py-3 border-b border-slate-100 whitespace-nowrap text-slate-600">2026年11月17日（126件・3.33で変わらず）</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">作業後に送風しか出なくなり、修理業者から内部に水が入っていると指摘されたが、担当店からは保証の期間外として修理の対象外とされた</td>
                    <td className="align-top px-3 py-3 border-b border-slate-100 text-slate-700">「満足の保証」の申し出期限は実施日を含む3日以内（土日祝を除く・公式で確認）。投稿には対象期間を「数日から1か月程度」と受け止めている例もあるため、症状に気付いたら期限内に担当店へ連絡し、修理業者の指摘は書面や写真で残す</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              Yahoo!知恵袋でも評判を尋ねる質問にネガティブ寄りの回答が付いた例が確認できます。なお、みん評のダスキン全体の口コミ422件はモップレンタル・家事代行なども含む全サービス混在の数字のため、エアコンクリーニング単体の評価はタグ絞り込みページの127件で見る必要があります。大手の体制を評価する声も実在するため、依頼時は担当加盟店の対応と保証条件を個別に確認することをおすすめします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              口コミサイトとは別に、比較サイト「mybest」もダスキンのエアコンクリーニングを検証しています。2026年12月1日に同ページを再確認したところ、総合スコアは3.66で、エアコンクリーニング11サービス中10位でした(検証データは2026年10月8日時点。11月3日の確認時は総合3.74・検証データ2026年3月3日時点でした)。項目別では「2台以上の料金割引額」が5.00、「利用のしやすさ」が4.18、「予約のしやすさ」が4.10(11月3日の確認時は5.00)、料金の安さ(壁掛け・お掃除機能付き・天井埋め込み型)はいずれも3.00です。本文では、2台以上の割引額が大きいこと、ネット予約で土日・早朝・深夜も指定できること、仕上がり保証があることを良い点に、料金が全体に割高であることと有料駐車場代が別にかかることを気になる点に挙げています。12月1日の確認では、同ページが実施したアンケートで利用者が最も多かったという結果と、ニオイの改善や清掃員の清潔さ・説明のわかりやすさを評価した人の割合が高いという記述も加わっていました。当サイトの口コミの傾向(大手の体制は評価され、料金は割高と受け止められやすい)とおおむね一致します。なお、同ページの一覧表示には「9,900円/1回〜」という料金も出ていますが、本文の料金(壁掛け15,400円など)は当ページに掲載している公式料金と同じです。料金は公式のWEBお見積もりページで確認してください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              利用者アンケートによる評価としては、「オリコン顧客満足度ランキング ハウスクリーニング」2026年版のエアコンクリーニング部門で、ダスキン サービスマスター／メリーメイドは80.8点の2位でした（1位はアイ・コーポレーション81.6点、3位はカジタク80.4点）。同ランキングは過去5年以内にハウスクリーニングを利用し、作業に立ち会った人を対象とした調査で、回答者数は5,211人、本調査の期間は2025年12月4日〜22日、更新日は2026年4月1日です（2026年11月11日確認）。口コミサイトの平均点（みん評3.33）とは集計方法が異なるため、両方をあわせて見ると、利用者全体の満足度は高い水準にある一方で、作業後のトラブル対応に不満を持った方の投稿が口コミサイトに集まっている状況と考えられます（当サイトの見方です）。
            </p>
            <p className="mt-2 text-xs text-slate-400">参照元: <a href="https://life.oricon.co.jp/rank-house-cleaning/spot/" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">オリコン顧客満足度ランキング（エアコンクリーニング部門 2026年版）</a>・2026年11月11日確認</p>
            <p className="mt-2 text-xs text-slate-400">参照元: <a href="https://my-best.com/products/170344" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">mybest(ダスキン エアコンクリーニングの検証ページ)</a>・2026年12月1日確認（初回確認2026年11月3日）</p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "ダスキン サービスマスター(エアコンクリーニング)"],
                    ["運営会社", "株式会社ダスキン"],
                    ["サービス内容", "エアコンクリーニング／ハウスクリーニング 等"],
                    ["対応エリア", "全国(約1,200店舗・地域の加盟店が対応)"],
                    ["施工内容", "徹底分解洗浄／公称「風速約40%アップ」"],
                    ["対象", "幅120cm未満のエアコン(公称)"],
                    ["注意事項", "土日祝・夜間は追加費用が生じる場合あり／駐車スペース確保が必要"],
                    ["公式サイト", "www.duskin.jp"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：公式サイトの掲載情報。料金・対応内容は店舗・時期により変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">良い口コミ・評判</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトの方針として、口コミ本文の転載・創作は行わず、件数と出典を確認できた評価だけをお伝えしています。以下は2026年11月18日に各ページを確認した結果です。</p>
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">件数と出典を確認できた評価</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>セレクトラの利用者口コミは3件（平均4.0／5、3件とも4点・投稿は2024年10〜11月）です。内訳は、エアコンがきれいになり冷えが良くなったという投稿が1件、女性スタッフ2名の訪問と、乳児がいる家庭への「大きな音が出るので別室で待機を」という案内を評価する投稿が1件、エアコンとレンジフードの依頼を「プロのお仕事」と評価する投稿が1件です。</li>
                <li>みん評のエアコンクリーニング関連の口コミでは、2名体制での効率的な作業や時間厳守を挙げ「料金に見合う内容」とする評価が確認できます（2026年8月1日確認。みん評は当サイトから直接閲覧できず、11月18日も接続を拒否されたため、件数ごとの内訳は確認していません）。</li>
                <li>「オリコン顧客満足度ランキング ハウスクリーニング」2026年版のエアコンクリーニング部門では、80.8点で2位です（回答者数5,211人・2026年11月11日確認）。</li>
                <li>比較サイト「mybest」の検証では、2台以上の割引額が大きいこと、ネット予約で土日・早朝・深夜も指定できること、仕上がり保証があることが良い点として挙げられています（2026年12月1日再確認・総合3.66・11サービス中10位）。</li>
              </ul>
            </div>
            <p className="mt-4 text-xs text-slate-400">※2026年11月18日確認。評価は時期・担当店舗・地域により異なります。口コミの件数が少ない出典（セレクトラ3件）は、全体の傾向を示すものではありません。</p>
            <p className="mt-2 text-xs text-slate-400">参照元: <a href="https://minhyo.jp/duskin/tags/aircon" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">みん評(ダスキンのエアコンクリーニング関連口コミ・127件)</a>では、2名体制の効率的な作業や時間厳守など「料金に見合う内容」とする肯定的な評価も確認できます(2026年8月1日確認)。<a href="https://selectra.jp/home/review/duskin/customer-reviews" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">セレクトラの利用者口コミ</a>は平均4.0／5・3件(ページ更新2026年8月11日、当サイト2026年10月31日確認)で、3件ともエアコンクリーニングを含む依頼への4点評価です。件数が少ないため、件数の多いみん評(平均3.33・約130件)とあわせてご確認ください。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を洗浄するクリーニング作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">悪い口コミ・利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              評価が高い一方で、フランチャイズ展開のサービスという性質上、
              <strong className="font-semibold">料金は他社より高めで、店舗によって対応に差が出る場合がある</strong>
              点にご留意ください。申し込み時には、次の点を確認することをおすすめします。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>個人事業者や低価格帯の業者と比べると、料金は高めに設定されています</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>加盟店(フランチャイズ)が対応するため、店舗によって対応に差が出る場合があります</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>繁忙期(5〜7月)の土日は予約が取りにくくなる場合があります</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>土日祝・夜間の追加費用と駐車スペースの有無は、事前の確認をおすすめします</li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              また、口コミサイトでは水漏れやルーバー破損など作業起因のトラブル報告や、トラブル時の連絡・対応の遅さを指摘する声も確認できます。10年を超えた機種は保証が制限される場合があるという声もあるため、古い機種を依頼する際は事前に保証条件をご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">参照元: <a href="https://minhyo.jp/duskin/tags/aircon" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">みん評(エアコンクリーニング関連の口コミ・127件)</a> ／ <a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q10307121805" rel="nofollow noopener" target="_blank" className="underline hover:text-sky-700">Yahoo!知恵袋(ダスキンのエアコンクリーニングの評判に関するQ&A)</a>(いずれも2026年8月1日確認)。みん評のダスキン全体の口コミ(422件)は全サービス混在のため、エアコンクリーニング単体の傾向は上記の絞り込みページを参照しています。</p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+63WO2" label="ダスキン サービスマスター公式サイトを見る" lead="口コミの傾向を踏まえてご検討ください。詳細は公式サイトでご確認いただけます" />

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>30年以上の実績と、直近10年で300万件の実績を公表</li>
                  <li>全国約1,200店舗で幅広い地域に対応</li>
                  <li>オリコン顧客満足度（エアコンクリーニング部門 2026年版）で80.8点・2位</li>
                  <li>仕上がりに満足できない場合にやり直す「満足の保証」がある（申し出は実施日を含む3日以内・土日祝を除く）</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>料金は他社より高めの設定</li>
                  <li>店舗(加盟店)により対応に差が出る場合あり</li>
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
                  <li>料金よりも、大手の体制と品質を重視したい方</li>
                  <li>説明・養生の丁寧さやサポート体制を求める方</li>
                  <li>ニオイや効きの悪さを内部洗浄で改善したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>料金の安さを最優先したい方</li>
                  <li>清掃ではなく、故障の修理を依頼したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              ダスキンの公式サイトでは、エアコンクリーニング(壁掛けタイプ)の料金の目安が次のように案内されています(税込・調査時点)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["壁掛けタイプ 1台", "15,400円"],
                    ["壁掛けタイプ 2台セット", "25,300円"],
                    ["3台目以降(1台)", "12,650円"],
                    ["お掃除機能付き", "26,400円"],
                    ["抗菌コート", "+2,750円"],
                    ["室外機", "+6,600円"],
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
              土日祝・夜間作業は追加費用が生じる場合があります。台数や機種、オプションによって総額が変わるため、申し込み時に最新の料金と総額をご確認ください。
            </p>
            <h3 className="mt-6 font-bold text-slate-900">他社との料金比較（壁掛け1台・税込・各社公式の掲載額）</h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="text-left font-semibold text-slate-600 px-4 py-3">業者</th>
                    <th className="text-left font-semibold text-slate-600 px-4 py-3">お掃除機能なし</th>
                    <th className="text-left font-semibold text-slate-600 px-4 py-3">お掃除機能付き</th>
                    <th className="text-left font-semibold text-slate-600 px-4 py-3">確認日</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["ダスキン", "15,400円（2台セット25,300円）", "26,400円", "2026年10月14日・11月13日（壁掛け）"],
                    ["おそうじ本舗", "14,300円（2台以上は1台12,100円）", "24,200円（2台以上は1台22,000円）", "2026年12月26日"],
                    ["アールクリーニング", "9,680円（12月31日受付分までの特別価格・通常19,350円。12月21日確認）", "18,700円", "2026年10月14日・12月21日"],
                    ["エアコンクリーニング清風", "13,200円", "18,700円", "2026年10月14日"],
                  ].map(([a, b, c, d], i) => (
                    <tr key={a} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-700 px-4 py-3 border-t border-slate-100 whitespace-nowrap">{a}</th>
                      <td className="text-slate-700 px-4 py-3 border-t border-slate-100">{b}</td>
                      <td className="text-slate-700 px-4 py-3 border-t border-slate-100">{c}</td>
                      <td className="text-slate-500 px-4 py-3 border-t border-slate-100 whitespace-nowrap">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              ダスキンは掲載額では高めですが、全国約1,200店舗の体制と、不備があればやり直す「満足の保証」がある点が他社との違いです。アールクリーニングは首都圏、清風は関東・関西・東海が対応エリアのため、お住まいの地域で依頼できるかもあわせてご確認ください。各社の詳細は<Link href="/company/r-cleaning/" className="text-sky-600 underline underline-offset-2">アールクリーニング</Link>・<Link href="/company/seifu-ac/" className="text-sky-600 underline underline-offset-2">清風</Link>の各ページと<Link href="/cost/cleaning-fee/" className="text-sky-600 underline underline-offset-2">エアコンクリーニングの料金相場</Link>でご覧いただけます。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は公式サイト掲載の目安です。店舗・時期により異なる場合があります。最新の金額は申し込み時にご確認ください。他社の金額は当サイトが各社公式サイトで確認した時点のもので、キャンペーン価格は期間により変わります。</p>
          </section>

          <MiniCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+63WO2" label="ダスキン サービスマスター公式サイトを見る" lead="料金の詳細と正確な見積もりは、公式サイトの無料相談でご確認いただけます" />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webで相談", "機種や台数、汚れの状況を伝え、最寄り店舗の対応を確認します。"],
                ["日程の調整", "都合の良い日時を調整します。料金・作業内容を提示してもらえます。"],
                ["訪問・養生", "加盟店のスタッフが訪問し、周囲を養生します。"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み〜作業完了までの流れ【詳細版】</h2>
            <p className="leading-8 text-slate-700 mb-6">
              2026年8月2日に公式サイト(WEBお見積もりページ・エアコンクリーニング詳細ページ)で確認できた情報をもとに、申し込みから作業完了までの流れをさらに詳しく整理しました。ダスキンは見積もりの段階が丁寧に設計されており、多くの場合はWEB上で概算金額まで確認できます。
            </p>
            <ol className="space-y-4">
              {[
                ["WEBお見積もりまたは電話で相談", "公式のWEBお見積もりは「サービスを選ぶ→情報を入力→見積り結果→写真登録」の4ステップで、多くの場合は自宅への訪問なしで概算金額を確認できます。エアコンは壁掛けタイプ・天井埋込タイプが対象です。"],
                ["訪問見積もり(必要な場合)", "規定のサイズを超えるエアコンなどは、無料の訪問見積もりが案内されます。なお、サービスは1回あたり11,000円(税込)以上での受付と案内されています。故障している機器は対応を断られる場合があります。"],
                ["実施日の決定", "サービス実施日は、後日担当店から連絡があり、相談のうえで決定すると案内されています。土日祝・夜間を希望する場合は、追加費用の有無もこの段階でご確認ください。"],
                ["作業前の動作確認・養生", "公式サイトでは、作業前にエアコンの動作確認を行うと案内されています。作業時は壁・床を養生カバーで保護します。駐車スペースがない場合は有料駐車場の利用料が利用者負担となります。"],
                ["分解・高圧洗浄", "熱交換器とファンを分解し、高圧洗浄で内部のカビ・ホコリを洗い流します。取り外した部品も洗浄し、作業で出た汚水は持ち帰って処理すると案内されています。"],
                ["動作確認・完了", "仕上がりと動作を確認して完了です。万一仕上がりに満足できない場合は、後述の「満足の保証」の対象になります。"],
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">機種別の対応範囲と料金の見方</h2>
            <p className="leading-8 text-slate-700">
              ダスキンのエアコンクリーニングは、機種のタイプによって適用される料金が変わります。公式サイトのメニューを2026年8月2日に確認したところ、機種別の料金は次のように案内されていました(いずれも税込)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["壁掛けタイプ(通常) 1台", "15,400円"],
                    ["壁掛けタイプ(通常) 2台セット", "25,300円"],
                    ["壁掛けタイプ(通常) 3台目以降", "1台につき12,650円"],
                    ["お掃除機能付き 1台", "26,400円"],
                    ["お掃除機能付き 2台セット", "47,300円"],
                    ["お掃除機能付き 3台目以降", "1台につき23,650円"],
                    ["天井埋込1・2方向タイプ", "34,100円〜"],
                    ["抗菌コート(オプション)", "1台につき+2,750円"],
                    ["室外機クリーニング(オプション)", "+6,600円"],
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
              2台以上をまとめて申し込むと、1台ずつ依頼する場合より安くなります。2026年10月29日に公式のWEBお見積もりページで同じ料金(壁掛け・横幅120cm未満)を再確認し、当サイトで差額を計算したところ、通常タイプは2台セット25,300円で、1台料金15,400円×2台(30,800円)より<strong className="font-semibold">5,500円安く</strong>、1台あたり12,650円(1台料金の約18%引き)でした。お掃除機能付きは2台セット47,300円で、26,400円×2台(52,800円)より5,500円安く、1台あたり23,650円(約10%引き)です。3台目以降も同じ1台あたりの料金で追加できるため、リビングと寝室など複数台を同じ日に依頼すると割安になります。なお、横幅120cm以上の壁掛けタイプ（お掃除機能なし）は、公式のエアコンクリーニングのページで1台18,700円と案内されています(2026年12月26日確認)。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              天井埋込1・2方向タイプは、公式の詳細ページでさらに細かい料金が案内されています(税込・2026年8月2日確認)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["天井埋込 1台目", "34,100円"],
                    ["天井埋込 2台目", "30,800円"],
                    ["天井埋込 3台目以降", "追加1台につき27,500円"],
                    ["フィルター自動お掃除機能付き 1台目", "39,600円"],
                    ["フィルター自動お掃除機能付き 2台目", "36,300円"],
                    ["フィルター自動お掃除機能付き 3台目以降", "追加1台につき33,000円"],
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
              天井埋込タイプの対象はルームエアコン(吹出口1〜2方向)で、三菱電機・三菱重工製は別途費用がかかる可能性があると注記されています。また、長期経年機種や不具合のある機器は対応を断られる場合があります。オプションの抗菌コート(1台2,750円)は天井埋込タイプにも用意されています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              壁掛けタイプの料金表を見るうえでのポイントは次の3点です。第一に、対象は<strong className="font-semibold">幅120cm未満の壁掛けタイプ</strong>で、本体の両側にファンがついているタイプや特殊構造のタイプは、見た目が通常タイプでも「お掃除機能付き」の料金が適用されると案内されています。第二に、製造から長期間経過した機種は対応できない場合があると記載されています。第三に、公式サイトには「サービスマスター 地域別料金一覧」があり、都道府県ごとに料金を確認できる仕組みのため、実際の金額はお住まいの地域のページでご確認ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は2026年8月2日に公式サイトで確認した掲載内容です。店舗・地域・時期により異なる場合があります。</p>
          </section>

          <section id="payment" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">支払い方法・キャンセル規定</h2>
            <p className="leading-8 text-slate-700">
              公式のWEBお見積もりページには、クレジットカード決済を選択した場合にダスキンの会員プログラム(DDuet)のコインがサービス料金(税抜)の1%分付与されるという記載があり、クレジットカード決済に関する案内が確認できます。一方、現金などその他の支払い方法の可否は公式サイトに一覧の記載が確認できませんでした。実際の作業は地域の加盟店が担当するため、希望の支払い方法がある場合は、申し込み時に担当店へご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              キャンセル・日程変更の規定は、公式のWEBお見積もりページに次のように明記されています(2026年8月2日確認)。
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["実施日の2日前(土日祝除く)まで", "変更・中止の連絡期限(キャンセル料の記載なし)"],
                    ["前日のキャンセル", "サービス予定額(税抜)の15%"],
                    ["当日のキャンセル", "サービス予定額(税抜)の30%"],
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
              「サービス実施日の変更・中止は少なくとも2日前(土・日・祝日を除く)までにご連絡ください」というのが公式の案内です。繁忙期は日程の再調整に時間がかかることもあるため、予定が変わる可能性がある場合は、早めに担当店へご連絡ください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※2026年8月2日公式確認(WEBお見積もりページの記載)。規定は変更される場合があります。</p>
          </section>

          <section id="checklist" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">見積もりで確認すべきチェックポイント</h2>
            <p className="leading-8 text-slate-700 mb-4">
              ダスキンはフランチャイズ展開のため、最終的な条件は担当店との間で決まります。見積もり・申し込みの段階で次の点を確認しておくと、当日の行き違いを防げます。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">税込総額</strong>：台数・お掃除機能の有無・抗菌コートや室外機などオプションを含めた合計金額</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">機種の扱い</strong>：幅120cm未満か、両側ファン・特殊構造で「お掃除機能付き」料金にならないか、製造から年数が経った機種でも対応可能か</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">追加費用</strong>：土日祝・夜間の追加費用の有無と金額</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">駐車スペース</strong>：確保できない場合の有料駐車場代の負担</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">キャンセル期限</strong>：実施日の2日前(土日祝除く)を過ぎると前日15%・当日30%(いずれも税抜)のキャンセル料</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong className="font-semibold">支払い方法</strong>：クレジットカード以外を希望する場合の可否</span></li>
            </ul>
            <p className="mt-5 leading-8 text-slate-700">
              また、ダスキンには「満足の保証」という制度があります。公式サイトでは、スタッフが身分証を携帯・提示すること、料金を事前にはっきり伝えること、そして<strong className="font-semibold">サービスに満足できなかった場合には満足されるまで何度でもやり直す</strong>ことが宣言されており、対象サービスにはサービスマスター(ハウスクリーニング)が含まれます(2026年8月2日確認)。仕上がりに不満があった場合の申し出先(担当店の連絡先)も、作業前に控えておくことをおすすめします。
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
              ダスキン サービスマスターは、30年以上の実績（直近10年で300万件）と全国約1,200店舗のネットワークを持つ大手のエアコンクリーニングサービスです。オリコン顧客満足度（エアコンクリーニング部門 2026年版）では80.8点・2位で、セレクトラの利用者口コミ（3件・いずれも4点）には仕上がりやスタッフの配慮を評価する投稿があります。一方で、料金は他社より高めで、加盟店によって対応に差が出る場合がある点にご留意ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              料金は機種・台数・オプションや曜日・時間帯で変わります。申し込み時に総額と追加費用の条件を確認し、納得したうえで依頼されることをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">大手の体制と仕上がりの品質を重視される方は、公式サイトで料金と最寄り店舗をご確認ください。</p>
              <div className="flex justify-center mb-5">
                <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+60OXD" rel="sponsored nofollow" target="_blank"><img width={300} height={250} alt="" src="https://www27.a8.net/svt/bgt?aid=260628928547&wid=013&eno=01&mid=s00000023342001011000&mc=1" /></a>
              </div>
              <a href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+63WO2" target="_blank" rel="sponsored nofollow" className="ac-btn ac-btn-cta px-10 py-4 text-lg">
                ダスキン サービスマスター公式サイトを見る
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
                { href: "/company/seifu-ac/", label: "エアコンクリーニング清風の口コミ・評判" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      <StickyCta href="https://px.a8.net/svt/ejp?a8mat=4B66KG+91ODXU+503W+63WO2" label="ダスキン サービスマスター公式サイトを見る" />
</article>
    </>
  );
}
