import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

// 2026-12-15 新設（A8 おそうじ本舗の承認分の受け皿）。口コミは本文を転載せず、みん評「エアコンクリーニング」タグ102件を全件読んで分類した件数のみ掲載。
// 公式・みん評・オリコン・運営会社のページは 2026-12-15 に確認。
// A8 おそうじ本舗 s00000026415001（2026-12-14設置）。ASP支給コードをバイト厳密一致でそのまま描画する（改変禁止）。例外は <a> の表示文言のみブランド名に変更
const A8_OSOUJIHONPO_HTML =
  '<a href="https://px.a8.net/svt/ejp?a8mat=4BGO4M+3VX576+5NTI+6H72A" rel="nofollow">おそうじ本舗のエアコンクリーニング</a> <img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BGO4M+3VX576+5NTI+6H72A" alt="">';

export const metadata: Metadata = {
  title:
    "おそうじ本舗のエアコンクリーニングの口コミ・評判｜みん評102件を分類、料金と補償30日も確認【2026年12月】",
  description:
    "おそうじ本舗のエアコンクリーニングの口コミ・評判を、みん評の102件（平均3.32）とオリコン顧客満足度調査（エアコンクリーニング部門79.8点・4位）で確認しました。不満が多い予約・故障の内容、壁掛け14,300円からの料金、作業後30日の補償も掲載しています。",
  alternates: { canonical: "/company/osouji-honpo/" },
};

const UPDATED = "2026年12月15日";
const CHECKED = "2026年12月15日確認";

const toc = [
  { id: "conclusion", label: "結論：評価は店舗によって分かれます" },
  { id: "reviews", label: "みん評102件の内訳と傾向" },
  { id: "oricon", label: "オリコン顧客満足度調査での評価" },
  { id: "price", label: "エアコンクリーニングの料金" },
  { id: "warranty", label: "補償と古い機種の扱い" },
  { id: "check", label: "口コミからわかる依頼時の確認事項" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "おそうじ本舗のエアコンクリーニングの評判は良いですか、悪いですか？",
    a: "出典によって異なります。みん評のエアコンクリーニングの口コミは平均3.32（102件）で、同サイトのカテゴリ平均3.05を上回る一方、★1が44件、★5が23件と評価が二つに分かれています。オリコン顧客満足度調査のエアコンクリーニング部門では79.8点で4位です（いずれも2026年12月15日確認）。作業は地域の加盟店が行うため、担当する店舗ごとの口コミもあわせてご確認ください。",
  },
  {
    q: "おそうじ本舗のエアコンクリーニングの料金はいくらですか？",
    a: "公式サイトの料金は、壁掛けタイプのお掃除機能なしが1台14,300円、お掃除機能付きが1台24,200円です。2台以上の同時注文では、それぞれ1台12,100円、22,000円になります。天井埋め込みタイプは1台27,500円です（いずれも税込・2026年12月15日確認）。",
  },
  {
    q: "クリーニング後にエアコンが故障した場合、補償はありますか？",
    a: "公式のよくあるご質問では、責任保険に加入しており、補償期間は作業後30日間と案内しています。まず担当店舗へ連絡し、連絡がつかない場合はフリーダイヤル0120-24-1000（9:00〜18:00・年末年始を除く）または問い合わせフォームを利用します。製造から9年以上経過した機種は、エアコン本体の交換等の補償の対象外と記載されています（2026年12月15日確認）。",
  },
  {
    q: "見積もりのあとに追加料金はかかりますか？",
    a: "公式サイトでは、基本的には発生しないと案内しています。ただし、遠方の場合の交通費や、駐車スペースがない場合の駐車場代が必要になる場合があります。また、富士通のノクリアXシリーズとシャープのAirestシリーズは、お掃除機能の有無に関わらずお掃除機能付きと同じ価格です（2026年12月15日確認）。型番と駐車場の有無を事前に伝えると、当日の金額の変更を避けやすくなります。",
  },
  {
    q: "完全分解洗浄は依頼したほうがよいですか？",
    a: "ドレンパンや送風ファンの奥まで洗浄したい場合の選択肢です。料金は1台8,800円（税込）の追加で、東芝・ダイキン製は対応店舗が限られ12,100円です。機種や設置状況により対応できない場合があると公式に記載があり、みん評にも、送風ファンを外せなかった、または完全分解されていなかったという口コミが3件ありました。対応できるかと、外せなかった場合の料金を、依頼前に型番を伝えてご確認ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "おそうじ本舗のエアコンクリーニングの口コミ・評判",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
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

function OfficialLink({ heading }: { heading: string }) {
  return (
    <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
      <p className="font-bold text-slate-900 mb-2">{heading}</p>
      <div className="text-sky-700 underline underline-offset-2 font-semibold" dangerouslySetInnerHTML={{ __html: A8_OSOUJIHONPO_HTML }} />
      <p className="mt-2 text-xs text-slate-500">※本リンクはプロモーション（PR）です。</p>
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
          { name: "おそうじ本舗の口コミ・評判", href: "/company/osouji-honpo/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">エアコンクリーニング業者レビュー</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            おそうじ本舗のエアコンクリーニングの口コミ・評判
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-15">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-2">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            おそうじ本舗のエアコンクリーニングは、<strong className="font-semibold text-slate-900">高い評価と低い評価に分かれており、担当する店舗による差が大きい</strong>と考えられます。当サイトでは、みん評に投稿されたエアコンクリーニングの口コミ102件をすべて読み、内容を分類しました。公式サイトの料金・補償とあわせてご説明します。
          </p>
          <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{CHECKED}）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>みん評：エアコンクリーニングは平均3.32・102件（同サイトのカテゴリ平均3.05）</li>
              <li>オリコン顧客満足度調査：エアコンクリーニング部門79.8点・4位</li>
              <li>不満の内容は、作業後の故障・破損と、予約や訪問時刻・連絡に関するものが中心</li>
              <li>料金：壁掛け14,300円、お掃除機能付き24,200円（1台・税込）</li>
              <li>補償期間は作業後30日間</li>
            </ul>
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

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="conclusion" className="scroll-mt-24">
            <h2 className={h2Cls}>結論：評価は店舗によって分かれます</h2>
            <p className="leading-8 text-slate-700">
              おそうじ本舗はフランチャイズチェーンで、訪問して作業するのは地域の加盟店です。口コミにも、以前の店舗と今回の店舗で対応が違ったという内容や、店舗・担当者による差を指摘する内容が複数あります。チェーン全体の平均点だけで判断せず、お住まいの地域を担当する店舗の口コミを確認してから依頼されることをおすすめします。
            </p>
            <Table
              head={["出典", "評価", "対象"]}
              rows={[
                ["みん評（エアコンクリーニング）", "平均3.32・102件", "エアコンクリーニングの利用者等の投稿。2019年〜2026年"],
                ["みん評（全サービス）", "平均3.22・252件", "水まわりなどを含むおそうじ本舗全体の投稿"],
                ["オリコン顧客満足度調査", "エアコンクリーニング部門79.8点・4位（総合79.4点）", "過去5年以内にハウスクリーニングを利用した5,211人への調査"],
              ]}
            />
            <p className="mt-2 text-xs text-slate-500 break-all">
              出典：<a href="https://minhyo.jp/osoujihonpo/tags/aircon" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">みん評「おそうじ本舗 エアコンクリーニングの口コミ・評判」</a>、<a href="https://life.oricon.co.jp/rank-house-cleaning/company/osoujihonpo/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">オリコン顧客満足度ランキング「おそうじ本舗の評判・口コミ」</a>（{CHECKED}）。みん評は、サイトの性質上、厳しい声が多くなると同サイト自身が注記しています。
            </p>
          </section>

          <section id="reviews" className="scroll-mt-24">
            <h2 className={h2Cls}>みん評102件の内訳と傾向</h2>
            <p className="leading-8 text-slate-700 mb-4">
              満足度の内訳は次のとおりです。★1と★5の合計が67件と全体の約3分の2を占め、中間の評価は少数です。2026年の投稿15件に限ると、★4〜5が3件、★1〜2が12件でした。
            </p>
            <Table
              head={["満足度", "件数"]}
              rows={[
                ["★5", "23件"],
                ["★4", "3件"],
                ["★3", "4件"],
                ["★2", "8件"],
                ["★1", "44件"],
                ["評価なし（点数を付けていない投稿）", "20件"],
              ]}
            />
            <h3 className="mt-8 mb-3 font-bold text-slate-900">不満の内容</h3>
            <Table
              head={["内容", "件数の目安", "主な内容"]}
              rows={[
                ["作業後の故障・破損・水漏れ", "23件", "異音やエラーの発生、パネルやルーバーの破損、水漏れ。メーカーの点検で部品の取り付けや配線の問題を指摘されたという内容も含みます"],
                ["予約・訪問時刻・連絡", "22件", "予約した時刻に来ない、遅れる際の連絡がない、申し込み後の折り返しがない、日程が決まるまでに時間がかかった"],
                ["汚れ・カビの残り、臭い", "14件", "作業後に内部を見るとカビが残っていた、数日から数週間で臭いが戻った"],
              ]}
            />
            <h3 className="mt-8 mb-3 font-bold text-slate-900">好評の内容</h3>
            <ul className="space-y-2 text-slate-700 leading-7 list-disc pl-5">
              <li>作業前の説明が丁寧で、途中や作業後に汚れの状態を見せてもらえた</li>
              <li>冷房の効きが良くなった、臭いが気にならなくなった</li>
              <li>訪問が時間どおりで、養生や使用した浴室の片付けまで行き届いていた</li>
              <li>完全分解洗浄で内部がきれいになった（3件）</li>
            </ul>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              ※当サイトが{UPDATED}に102件をすべて読み、内容で分類した件数です。1件の投稿を複数の項目に数えている場合があり、投稿内容の事実関係は確認していません。口コミ本文の転載は控え、傾向の要約のみを掲載しています。
            </p>
          </section>

          <section id="oricon" className="scroll-mt-24">
            <h2 className={h2Cls}>オリコン顧客満足度調査での評価</h2>
            <p className="leading-8 text-slate-700 mb-4">
              投稿型の口コミサイトは、不満を持った方の投稿が集まりやすい傾向があります。利用者へのアンケートによるオリコンの調査では、おそうじ本舗の得点は次のとおりで、みん評とは異なる結果になっています。
            </p>
            <Table
              head={["項目", "得点", "順位"]}
              rows={[
                ["エアコンクリーニング部門", "79.8点", "4位"],
                ["サービスのわかりやすさ", "78.9点", "4位"],
                ["コストパフォーマンス", "79.2点", "5位"],
                ["スタッフの接客力", "81.9点", "6位"],
                ["スタッフの技術力", "80.4点", "6位"],
                ["サポート体制", "77.6点", "順位の表示なし"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              再利用の意向があると答えた割合は92.9％です。掲載されている利用者の声には、仕上がりや説明の丁寧さを評価する内容がある一方、作業後しばらくして臭いが戻った、予約が取りにくいという内容もあり、不満の傾向はみん評と共通しています。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：オリコン顧客満足度ランキング「おそうじ本舗 ハウスクリーニングの評判・口コミ」（{CHECKED}）</p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className={h2Cls}>エアコンクリーニングの料金</h2>
            <Table
              head={["メニュー", "料金（税込）", "作業時間の目安"]}
              rows={[
                ["壁掛け・お掃除機能なし", "1台14,300円（2台以上は1台12,100円）", "約2時間"],
                ["壁掛け・お掃除機能付き", "1台24,200円（2台以上は1台22,000円）", "3〜4時間"],
                ["天井埋め込みタイプ", "1台27,500円", "約3時間"],
                ["完全分解洗浄（追加）", "1台8,800円（東芝・ダイキン製は12,100円）", "約1〜2時間"],
                ["防カビチタンコーティング（追加）", "1台3,300円", "—"],
                ["室外機（追加）", "1台5,500円", "—"],
                ["防虫キャップ・エコ洗浄・スチーム除菌（追加）", "各1台1,100円", "—"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              追加メニューの料金は壁掛けタイプのものです。たとえば、お掃除機能なし1台に完全分解洗浄と防カビチタンコーティングを加えると、合計は26,400円です（当サイトの計算）。床置きタイプとウィンドウタイプには対応していません。ほかの事業者との料金の比較は<Link href="/guide/cheap-cleaning/" className={linkCls}>エアコンクリーニングを安く頼む方法</Link>、ダスキンとの違いは<Link href="/guide/duskin-vs-osoujihonpo/" className={linkCls}>ダスキンとおそうじ本舗の比較</Link>に掲載しています。
            </p>
            <p className="mt-2 text-xs text-slate-500 break-all">出典：おそうじ本舗「壁掛けタイプエアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/wall/ ・「天井埋め込みタイプエアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/ceil/ （{CHECKED}）。キャンペーンやクーポンの内容は時期により変わります。</p>
            <OfficialLink heading="おそうじ本舗の公式サイトで料金・予約を確認する" />
          </section>

          <section id="warranty" className="scroll-mt-24">
            <h2 className={h2Cls}>補償と古い機種の扱い</h2>
            <p className="leading-8 text-slate-700">
              公式サイトでは、サービスの不備や事故に備えて責任保険に加入しており、<strong className="font-semibold text-slate-900">補償期間は作業後30日間</strong>と案内しています。連絡先は担当店舗で、連絡がつかない場合はフリーダイヤル（0120-24-1000）または問い合わせフォームを利用します。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              みん評には、作業から数か月後に不具合に気づき、補償期間を過ぎていると案内されたという口コミもありました。春や秋に依頼した場合、冷房や暖房を本格的に使い始めるころには30日を過ぎていることがあります。作業当日と、その後30日以内に運転を確かめ、異音・水漏れ・エラー表示があれば早めにご連絡ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              製造から9年以上経過した機種は、作業を断る場合や保証できない場合があります。清掃が原因の故障であっても、交換部品がないときは手直しでの補修となり、本体の交換等の補償の対象にはならないと記載されています。古い機種については<Link href="/guide/ten-years-no-cleaning/" className={linkCls}>エアコンを10年掃除していない場合</Link>もご覧ください。
            </p>
            <p className="mt-2 text-xs text-slate-500 break-all">出典：おそうじ本舗 よくあるご質問 https://www.osoujihonpo.com/house-cleaning/faq/42/ ・ https://www.osoujihonpo.com/house-cleaning/faq/53/ （{CHECKED}）</p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className={h2Cls}>口コミからわかる依頼時の確認事項</h2>
            <Table
              head={["確認事項", "理由"]}
              rows={[
                ["担当する店舗名", "店舗による差を指摘する口コミが複数あります。希望の店舗がある場合は、店舗へ直接問い合わせる方法があります"],
                ["訪問日時と、遅れる場合の連絡方法", "予約・訪問時刻・連絡の不満が22件ありました。日時はメール等の文面に残すと行き違いを防げます"],
                ["型番と製造年", "お掃除機能の有無、9年以上の機種、完全分解洗浄の可否で、料金や対応が変わります"],
                ["完全分解洗浄で部品を外せなかった場合の料金", "送風ファンを外せなかった、または完全分解されていなかったという口コミが3件ありました"],
                ["作業後の動作と内部の状態", "立ち会いのうえで、パネルの開閉・異音・水漏れと、送風ファンの汚れの残りをその場で確かめます"],
                ["キャンセル料と駐車場代", "公式サイトに、キャンセル料や駐車場代が発生する場合があると記載されています"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              作業後の不具合を避ける方法は<Link href="/guide/cleaning-failure/" className={linkCls}>エアコンクリーニングの失敗を防ぐ方法</Link>、水漏れが起きた場合の対応は<Link href="/guide/leak-after-cleaning/" className={linkCls}>クリーニング後の水漏れ</Link>でご説明しています。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className={h2Cls}>運営会社・基本情報</h2>
            <Table
              rows={[
                ["サービス名", "おそうじ本舗"],
                ["運営会社", "株式会社HITOWA ライフパートナーカンパニー"],
                ["所在地", "東京都港区港南2-15-3 品川インターシティC棟"],
                ["設立", "1997年2月"],
                ["作業を行う事業者", "フランチャイズの加盟店"],
                ["電話番号", "0120-24-1000（9:00〜18:00・年末年始を除く）"],
                ["支払い方法", "現金・クレジットカード・電子決済（カード・電子決済に対応できない店舗あり）"],
                ["公式サイト", "osoujihonpo.com"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              名前の似た「おそうじ革命」「おそうじLabo」「おそうじニコッと」は別の事業者です。口コミを調べる際は、事業者名をご確認ください。
            </p>
            <p className="mt-2 text-xs text-slate-500 break-all">出典：株式会社HITOWA ライフパートナーカンパニー「会社概要」https://www.hitowa.com/life-partner/company/ ・おそうじ本舗公式サイト（{CHECKED}）</p>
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
              おそうじ本舗は、料金と作業範囲、補償期間を公式サイトで確認でき、完全分解洗浄にも対応しているクリーニングサービスです。一方、みん評の102件では、予約や連絡、作業後の故障に関する不満も見られました。担当店舗の口コミ、型番による対応の可否、30日以内の動作確認の3点を押さえたうえでご検討ください。冷えない・エラーが表示されるなどの故障は、クリーニングではなく<Link href="/cost/repair-price/" className={linkCls}>修理</Link>の対象です。
            </p>
            <OfficialLink heading="お住まいの地域での対応・見積もりを確認する" />
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
                { href: "/company/duskin-servicemaster/", label: "ダスキンの口コミ・評判" },
                { href: "/company/osouji-kakumei", label: "おそうじ革命の口コミ・評判" },
                { href: "/company/house-cleaning-110/", label: "ハウスクリーニング110番の料金・運営会社" },
                { href: "/guide/disassembly-cleaning/", label: "完全分解洗浄と通常洗浄の違い" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニング料金の比較" },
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
