import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "EPARKくらしのレスキューの評判・口コミ｜エアコン修理で予約できるのは掲載55業者中10業者【2026年10月】",
  description:
    "EPARKくらしのレスキューの評判を公式サイトの掲載内容から調査しました（2026年12月17日確認）。エアコン修理の掲載55業者のうち予約できるのは10業者で、10業者の口コミ件数・受付時間・料金を一覧にしました。運営会社はトラブルを仲介しません。",
  alternates: { canonical: "/company/epark" },
};

const UPDATED = "2026年12月17日";

// EPARK公式 エアコン修理カテゴリの一覧（2026年12月17日確認）で予約できる10業者
const bookable = [
  ["エアコントラブルセンター", "4.41・114件", "8:00〜22:00", "基本料金3,300円〜／修理8,800円〜／故障特定診断費8,800円〜／ガスチャージ8,800円〜"],
  ["松本総合サービス", "4.95・20件", "9:00〜22:00", "点検・故障診断費5,500〜8,800円／ガス充填は作業費5,500円＋ガス代16,500円〜。訪問当日のキャンセルは一律3,300円"],
  ["Blue Wash株式会社", "4.83・18件", "8:00〜19:00", "点検調査3,300円／ガスチャージ（R32・R410A）11,000円〜"],
  ["エアコンのトラブル相談センター", "5・4件", "9:00〜20:00", "基本料金3,300円〜"],
  ["ホンダ水道エアコンサービス", "5・1件", "8:00〜17:00", "基本料金8,800円（作業ごとの金額は問い合わせ）"],
  ["エアコン110番", "4・1件", "24時間", "取り付け8,800円〜／修理は「別途ご相談」で金額なし"],
  ["LTS総合設備", "表示なし", "9:00〜20:00", "修理3,300円〜。料金確認後のキャンセルは出張料金なしと記載"],
  ["SSS2022合同会社", "表示なし", "8:00〜21:00", "点検8,000円／ガス補充18,000円／水漏れ15,000円"],
  ["合同会社お庭のみつば", "表示なし", "9:00〜19:00", "出張点検5,500円〜／ガスチャージ19,800円〜（部材費別）"],
  ["エアゴンタ", "表示なし", "8:00〜22:00", "エアコン工事3,980円〜（修理の金額なし）"],
];

const toc = [
  { id: "summary", label: "EPARKくらしのレスキューとは" },
  { id: "listing", label: "エアコン修理カテゴリの掲載状況と予約できる10業者の料金" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ件数の内訳" },
  { id: "bad", label: "制限条件・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の仕組み" },
  { id: "flow", label: "依頼から修理完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "EPARKくらしのレスキューの評判は良いですか？",
    a: "サービス全体の評価は公開されておらず、評判は掲載業者ごとに分かれます。エアコン修理カテゴリ（2026年12月17日確認）では掲載55業者のうち口コミ評価を表示している業者は6業者で、口コミは合計158件です。このうち114件（約72%）をエアコントラブルセンター（4.41）が占めます。件数が1〜20件程度の業者は評価点が高くても母数が少ないため、件数とあわせてご確認ください。",
  },
  {
    q: "予約をキャンセルすると料金はかかりますか？",
    a: "業者により異なります。2026年12月17日の一覧では、松本総合サービスが訪問当日のキャンセルに一律3,300円のキャンセル料を明記しています。LTS総合設備は、料金を確認した後にキャンセルしても出張料金などは発生しないと記載しています。ほかの業者は一覧に金額の記載が見当たらないため、予約時の電話でご確認ください。",
  },
  {
    q: "エアコン修理を依頼できる業者は何件掲載されていますか？",
    a: "2026年12月17日時点で、エアコン修理カテゴリの掲載業者一覧には55件が表示されていました（10月29日から変わらず）。そのうち45件には「※この業者様は当サイトでは受付できません。」との表示があり、EPARKくらしのレスキューから予約できるのは10業者です。料金を表示しているのもこの10業者で、受付できない45件は主に地域の電器店です。",
  },
  {
    q: "EPARKくらしのレスキューはどんなサービスですか？",
    a: "エアコン修理・水まわり・鍵・ガラス・害虫駆除などの駆けつけ業者を、全国47都道府県で検索・比較して予約できるプラットフォームです。運営は株式会社REsta（旧・株式会社EPARKくらしのレスキュー、2024年11月に社名変更）です。EPARKグループの一員で、設立2020年・資本金9,000万円の企業です（2026年7月7日公式確認）。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "EPARK自体は料金を設定しておらず、掲載業者ごとの料金が適用されます。エアコン修理カテゴリで予約できる10業者では、修理の最低料金は3,300円〜または8,800円〜、ガス補充は8,800円〜22,000円〜と差があります（2026年12月17日確認）。予約前に、業者ページにて料金とキャンセル料をご確認ください。",
  },
  {
    q: "トラブルが発生した場合、運営は対応しますか？",
    a: "利用規約上、運営は利用者と業者間の相談等を「仲介・代理・斡旋・保証等するものではない」と明記されており、トラブルは当事者間での解決が原則です。契約は業者との直接契約となるため、作業前の見積もり確認と、業者選びの段階での口コミの確認が重要です。",
  },
  {
    q: "支払い方法を教えてください。",
    a: "施工完了後に業者へ直接後払いする方式です。クレジットカードやスマホ決済の可否は業者によって異なるため、カード払いをご希望の場合は、予約時にご確認ください。",
  },
  {
    q: "24時間対応していますか？",
    a: "受付時間は掲載業者ごとに異なります。24時間受付の業者もあれば10:00〜24:00等の業者もあり、到着目安（最短10分等）も個別業者の表記です。お急ぎの場合は、業者ページで受付時間をご確認のうえご予約ください。",
  },
  {
    q: "掲載されている業者は信頼できますか？",
    a: "公式には「厳選された業者のみを掲載」とありますが、具体的な審査基準や必要許認可は公開されていません（2026年7月7日確認）。業者ページの口コミや料金表記の具体性（実額の記載があるか、キャンセル料が明記されているか）をご自身で確認したうえで選ぶことをおすすめします。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "EPARKくらしのレスキューの評判・口コミ｜エアコン修理で予約できるのは掲載55業者中10業者【2026年10月】",
  datePublished: "2026-06-10",
  dateModified: "2026-12-17",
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
          { name: "EPARKくらしのレスキューの口コミ・評判", href: "/company/epark" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            EPARKくらしのレスキューの評判・口コミ
            <br className="hidden md:block" />
            エアコン修理で予約できるのは掲載55業者中10業者【2026年10月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-17">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="epark" name="EPARK" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンが急に効かなくなった際には、口コミを参考に信頼できる業者を選ぶことが大切です。
            本記事では、生活トラブルの駆けつけ業者を検索・予約できるプラットフォーム
            <strong className="font-semibold text-slate-900">EPARKくらしのレスキュー</strong>
            のエアコン修理について、予約できる業者の口コミ件数と料金、運営会社や受付時間、メリット・デメリットを、良い点と注意すべき点の両面から中立的な立場でまとめています。
          </p>
          <div className="mt-6 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-6">
            <p className="font-bold text-slate-900 mb-3">本記事の要点</p>
            <ul className="space-y-2 text-[0.95rem] leading-7 text-slate-700">
              <li>・<strong>評判の結論</strong>：エアコン修理カテゴリの掲載55業者のうち、<strong>45業者は「当サイトでは受付できません」の表示で、EPARKから予約できるのは10業者</strong>です。口コミが100件を超えるのはエアコントラブルセンター（4.41・114件）の1業者で、評価を表示している業者は6業者にとどまります（2026年12月17日 公式確認）</li>
              <li>・<strong>料金の差</strong>：ガス補充の表示額は、最も安いエアコントラブルセンターが8,800円〜、松本総合サービスは作業費とガス代の合計で22,000円〜です（<a href="#listing" className="text-sky-700 underline">10業者の一覧</a>）</li>
              <li>・検索上位に表示される「EPARK」の口コミサイトの評価は、飲食店・病院の予約やポイントなど<strong>EPARK全体についての口コミ</strong>が中心で、くらしのレスキューのエアコン修理に限った評価ではありません（2026年10月29日 検索結果で確認）</li>
              <li>・EPARKくらしのレスキューは<strong>業者を比較して選べる検索プラットフォーム</strong>です。料金・受付時間・キャンセル料は<strong>すべて掲載業者ごとに異なります</strong>（運営は料金を決めていません）</li>
              <li>・利用規約上、<strong>契約は利用者と業者の直接契約で、運営はトラブルを仲介・保証しません</strong>。そのため、業者選びが重要です</li>
              <li>・複数業者の掲載条件や口コミを比較して、ご自身で選びたい方に適しています。選ぶ手間を省きたい方は、当サイトの<Link href="/cost/price-index/" className="text-sky-700 underline">各社の料金調査</Link>から、料金の実額を公開している業者を選ぶ方法もあります</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">※利用規約は2026年7月7日、運営会社情報は2026年10月18日、エアコン修理カテゴリの掲載状況は2026年12月17日に公式サイトで確認した内容です。</p>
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
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">EPARKくらしのレスキューとは</h2>
            <p className="leading-8 text-slate-700">
              EPARKくらしのレスキューは、エアコン修理をはじめ、水まわり・鍵・ガラス・害虫駆除・生活家電修理など、暮らしの「困った」に駆けつける業者をWeb上で検索・比較し、電話で予約できるプラットフォームです。各業者の特徴・料金・口コミを見比べて依頼先を選べます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              さまざまな分野のサービスを掲載する大手「EPARK」グループのサービスのひとつで、運営は株式会社REstaです。エアコンの「冷えない・効かない」「水漏れ」「ガス漏れ」といったトラブルに対応する業者が掲載されており、口コミを参考に業者を選べる点が特徴です。
            </p>
          </section>

          {/* 仲介型と直接依頼型の違い（中立の比較導線・2026-07-02追加） */}
          <section className="scroll-mt-24">
            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-sky-900 mb-2">「仲介型」と「直接依頼型」の違い</h2>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                EPARKくらしのレスキューのような「仲介・マッチング型」は、複数の登録業者から比較して選べるのが利点です。一方で、実際の作業は登録業者が行うため、料金や対応品質は担当業者によって幅があります。急ぎの修理では、業者へ直接依頼する「直接依頼型」（例：<Link href="/company/take-service" className="text-sky-600 font-bold hover:underline">テイクサービス</Link>＝24時間受付・最短即日対応を公称）と並行して見積もりを取り、条件と到着までの時間で比較することをおすすめします。
              </p>
              <p className="text-sm text-slate-700 leading-relaxed mb-3"><strong>選び方の目安</strong>：当日または翌日中に修理したい場合は直接依頼型、複数の見積もりを比較してから決めたい場合は仲介型が適しています。</p>
              <Link href="/ranking" className="inline-flex items-center gap-1 text-sky-600 font-bold hover:underline text-sm">仲介型・直接型を含む業者比較ランキングを見る →</Link>
            </div>
          </section>

          <section id="listing" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコン修理カテゴリの掲載状況と、予約できる10業者の料金（2026年12月17日 公式確認）</h2>
            <p className="leading-8 text-slate-700 mb-4">
              EPARKくらしのレスキューの評判は、どの掲載業者に依頼するかで大きく変わります。当サイトでは、公式サイトのエアコン修理カテゴリ（rescue.epark.jp/category/kaden/aircon）に表示されている掲載業者を数え、料金と口コミの表示状況を整理しました。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["掲載業者数", "55件（掲載業者一覧の表示件数。10月29日から変わらず）"],
                    ["EPARKから予約できる業者", "10件（残り45件は「※この業者様は当サイトでは受付できません。」の表示）"],
                    ["料金を表示している業者", "10件（予約できる10業者すべて。受付できない45件は料金の表示なし）"],
                    ["口コミ件数が100件を超える業者", "1件（エアコントラブルセンター 4.41・114件）。次に多いのは松本総合サービスの20件です"],
                    ["キャンセル料の表示", "松本総合サービスが、訪問当日のキャンセルに一律3,300円と明記しています（ほかの9業者は一覧にキャンセル料の金額の記載なし）"],
                    ["絞り込み条件", "見積もり無料・キャンセル無料・出張無料・クーポンあり"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="font-bold text-slate-800 mb-3">EPARKから予約できる10業者の口コミ件数・受付時間・料金</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr>
                    {["業者", "評価・件数", "受付時間", "表示されている主な料金"].map((h) => (
                      <th key={h} className="border border-slate-300 bg-slate-100 px-3 py-2 text-left whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookable.map((b) => (
                    <tr key={b[0]}>
                      <th className="border border-slate-300 px-3 py-2 text-left font-semibold align-top">{b[0]}</th>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{b[1]}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{b[2]}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{b[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mb-4 text-xs leading-6 text-slate-500">※口コミ件数の多い順です。金額は一覧ページの記載どおりで、税込の表記がない業者もあります。「修理」と「ガス補充」では含まれる作業が業者ごとに違うため、見積もりの総額で比べてください。</p>
            <p className="leading-8 text-slate-700">
              評価点は各業者ページの口コミにもとづく公式の表示で、当サイトが付けた点数ではありません。口コミ件数が少ない業者は評価点が高く表示されやすいため、<strong className="font-semibold">点数だけでなく件数と、キャンセル料・出張費の表示があるか</strong>を比べることをおすすめします。口コミ件数が最も多いエアコントラブルセンターについては、公式サイトの料金表記との違いを<Link href="/company/aircon-trouble-center/" className="text-sky-700 underline">エアコントラブルセンターの口コミ・評判</Link>で整理しています。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：EPARKくらしのレスキュー エアコン修理カテゴリの掲載業者一覧（2026年12月17日確認）。掲載業者・評価点・件数は随時変わります。</p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "EPARKくらしのレスキュー"],
                    ["運営会社", "株式会社REsta（REsta, Inc.）"],
                    ["サービス形態", "生活トラブルの駆けつけ業者を検索・予約できるプラットフォーム"],
                    ["掲載カテゴリ", "エアコン修理・水まわり・鍵・ガラス・害虫駆除・生活家電 ほか"],
                    ["対応エリア", "全国（掲載業者の対応地域による）"],
                    ["受付時間", "業者により異なる（24時間受付対応の業者もあり）"],
                    ["料金確認", "各業者ページで料金・口コミを比較可能"],
                    ["公式サイト", "rescue.epark.jp"],
                    ["運営会社", "株式会社REsta（旧・株式会社EPARKくらしのレスキュー／2024年11月1日社名変更・EPARKグループ）"],
                    ["会社情報", "東京都港区芝5-15-2／設立2020年3月6日／資本金9,000万円／代表取締役 五十嵐博文（2026年10月18日 公式の運営会社ページで確認）"],
                    ["許認可の表示", "プラットフォーム運営のため、施工に関する許認可の主体ではありません。掲載業者の審査基準・必要な許認可は公開されていません（2026年7月7日確認）"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：EPARKくらしのレスキュー公式サイトの掲載情報。受付時間や対応エリアは変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ件数の内訳</h2>
            <p className="leading-8 text-slate-700">
              2026年12月17日の一覧で口コミ評価が表示されているのは、予約できる10業者のうち6業者です。件数の合計は158件で、<strong className="font-semibold">114件（約72%）がエアコントラブルセンター</strong>に集まっています。残りは松本総合サービス20件、Blue Wash株式会社18件、エアコンのトラブル相談センター4件、ホンダ水道エアコンサービスとエアコン110番が各1件です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              評価5の2業者は件数が4件と1件のため、点数だけで優劣は判断できません。4業者には評価の表示がありません。当サイトでは口コミ本文の転載はせず、件数で裏づけられない「好評・不評の傾向」も掲載していません。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：EPARKくらしのレスキュー エアコン修理カテゴリの掲載業者一覧（2026年12月17日確認）。割合は当サイトの計算です。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する修理作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">制限条件・利用前の注意点（利用規約・公式FAQ確認ベース）</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>運営はトラブルを仲介・保証しません</strong>——利用規約に「仲介・代理・斡旋・保証等するものではありません」「（トラブルは）利用者及び利用施設間で解決する」と明記されています。契約は利用者と業者の直接契約です</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>料金・キャンセル料は業者ごとに異なります</strong>——プラットフォーム共通の料金はなく、「業者によりキャンセル料が発生する場合がある」と公式FAQに記載されています。予約前に業者ページで条件をご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>加盟業者の審査基準は非開示</strong>——「厳選された業者のみ掲載」とありますが、具体的な基準・必要許認可は公開されていません（2026年7月7日確認）</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>サイト共通の保証制度はありません</strong>——アフター保証の有無・内容は各業者によって異なります</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>受付時間・到着目安も業者ごとに違います</strong>——「24時間」「最短10分」等はあくまで個別業者の表記です</span></li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>掲載業者の口コミを確認してから予約できます</li>
                  <li>EPARKグループの予約サービスとして運営されています</li>
                  <li>エアコン以外の生活トラブルもまとめて探せます</li>
                  <li>24時間受付に対応する業者も掲載されています</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>選ぶ業者によって、対応・料金に差が出ます</li>
                  <li>エアコン専門のサービスではありません</li>
                  <li>料金は症状によって変わるため、事前の見積もり確認が必要です</li>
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
                  <li>口コミを確認してから予約したい方</li>
                  <li>知名度のあるプラットフォームから探したい方</li>
                  <li>エアコン以外の暮らしの困りごとも相談したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>エアコン専門業者に絞って比較したい方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の仕組み</h2>
            <p className="leading-8 text-slate-700 mb-4">
              EPARKくらしのレスキュー自体は料金を設定せず、<strong className="font-semibold">掲載業者ごとの料金がそのまま適用されます</strong>。支払いは施工完了後に業者へ直接支払う後払い方式で、カード払いの可否も業者によって異なります。業者ごとの表示額は<a href="#listing" className="text-sky-700 underline">予約できる10業者の一覧</a>に掲載しています（支払い方法は2026年7月7日、料金は2026年12月17日確認）。
            </p>
            <p className="leading-8 text-slate-700">
              そのため、EPARKを利用すること自体で料金が安くなる、または高くなることはなく、<strong className="font-semibold">選んだ業者の料金表が適用されます</strong>。同じ業者に直接申し込む場合と条件が異なるかどうか、業者の公式サイトとあわせてご確認ください。費用の相場は<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査インデックス</Link>をご覧ください。
            </p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から修理完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["業者を検索・比較", "エアコン修理に対応する業者を、口コミや料金で比較して選びます。"],
                ["電話で予約・相談", "気になる業者に電話で相談し、症状や設置状況を伝えます。"],
                ["現地確認・見積もり", "業者がエアコンの状態を確認し、作業内容と費用を提示します。"],
                ["修理作業", "見積もり内容に同意したうえで、修理を実施します。"],
                ["動作確認・支払い", "正常に動作することを確認し、支払いを済ませて完了です。"],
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
              EPARKくらしのレスキューは、生活トラブルの駆けつけ業者を検索・予約できるプラットフォームで、エアコン修理でも掲載業者の口コミや料金を見比べてから予約できる点が強みです。ただし、掲載55業者のうち予約できるのは10業者で（2026年12月17日確認）、選ぶ業者によって対応や料金が異なるため、依頼時には見積もりを確認し、内容に納得したうえで進めることをおすすめします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコン修理は症状によって費用が変わります。お急ぎでない場合は、複数の業者の料金と口コミを比較したうえで選ぶことをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">口コミを見て業者を選びたい方へ</p>
              <p className="text-sky-100 text-sm mb-5">掲載業者の口コミと料金を比較し、症状に応じた費用の目安をご確認ください。</p>
              <a href="https://rescue.epark.jp/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                EPARKくらしのレスキュー公式サイトを見る
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking", label: "エアコン修理業者ランキング" },
                { href: "/ranking/fast", label: "対応が早い修理業者" },
                { href: "/company/aircon-trouble-center/", label: "エアコントラブルセンターの口コミ・評判" },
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
