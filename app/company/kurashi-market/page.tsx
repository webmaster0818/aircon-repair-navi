import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "くらしのマーケットのエアコン修理の口コミ・評判｜料金相場と、12月31日で終了した補償制度【2026年12月】",
  description:
    "くらしのマーケットのエアコン修理の口コミ・料金を公式ページで確認しました（2027年1月1日）。相場はガス漏れ15,000〜19,000円、水漏れ15,000〜20,000円です。2026年12月31日で終了した損害賠償補償制度の注意点もご説明します。",
  alternates: { canonical: "/company/kurashi-market" },
};

const UPDATED = "2027年1月1日";

const toc = [
  { id: "summary", label: "くらしのマーケットとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の傾向" },
  { id: "bad", label: "制限条件・利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "guarantee-end", label: "損害賠償補償制度の終了" },
  { id: "price", label: "料金の仕組み" },
  { id: "flow", label: "依頼から作業完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "くらしのマーケットはエアコン修理にも対応していますか？",
    a: "はい。公式サイトにエアコン修理カテゴリがあり、料金と口コミで出店者を比較して予約できます（2026年12月23日確認）。ただし実際に施工するのは各出店者で、修理対応の可否や範囲は出店者ごとに異なります。冷えない・効かないなどはメーカー修理が適する場合もあるため、依頼前に各店舗のサービス内容をご確認ください。",
  },
  {
    q: "利用に手数料はかかりますか？",
    a: "利用者がくらしのマーケットへ支払う手数料はありません。出店者がページに提示している料金（作業料金・出張費を含む）のみを支払う仕組みです。出店者側は予約成立時にサービス料金の20％（税込22％、10,000円未満は一律2,000円）の予約手数料を負担しますが、これは利用者への請求には上乗せされない仕組みです（出店者側の手数料は2026年7月12日確認・10月24日は公式で再確認できず）。",
  },
  {
    q: "エアコン修理の料金の目安を教えてください。",
    a: "公式ページには、全国の相場としてガス漏れが1台15,000〜19,000円、水漏れが1台15,000〜20,000円（税込・2026年12月31日時点）と掲載されています（2027年1月1日確認）。当サイトが2026年12月23日に一覧の1ページ目50件を集計したところ、掲載価格は11,000〜24,000円で、中央値は18,000円でした（全398件中・追加料金が発生する場合あり）。実額は出店者が設定するため、複数の出店者を比較し、追加料金の条件を予約前にメッセージでご確認ください。",
  },
  {
    q: "施工する人の資格や品質は保証されますか？",
    a: "くらしのマーケットはプラットフォームで、施工は各出店者（個人事業主を含む）が直接行います。技術・品質・保有資格は出店者ごとに異なり、プラットフォーム側が一律に保証するものではありません。電気工事は電気工事士の資格が必要な場合があるため、口コミ件数・内容に加え、出店者ページや事前のメッセージで有資格者かどうかをご確認ください。",
  },
  {
    q: "作業でトラブルが発生した場合の補償はありますか？",
    a: "くらしのマーケットの「損害賠償補償制度」は、2026年12月31日午後4時で終了しました（公式のお知らせ・2027年1月1日確認）。対象になり得るのは、終了時刻までに起き、同じ時刻までに店舗から運営会社へ事故の届出があった事故だけです。12月中に予約しても、1月以降に受ける作業は対象外です。店舗が独自に保険へ加入している場合もあるため、予約前にメッセージで加入の有無と補償の内容をご確認ください。",
  },
  {
    q: "予約は取りやすいですか？",
    a: "出店者のスケジュールによります。繁忙期（真夏・真冬）は予約の多い出店者ほど希望日時が埋まりやすく、早急な訪問が必要な緊急・即日対応には適さない場合があります。対応の早さを重視する場合は、複数の出店者に空き状況を確認することをおすすめします。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "くらしのマーケットのエアコン修理の口コミ・評判｜料金相場と、12月31日で終了した補償制度【2026年12月】",
  datePublished: "2026-06-10",
  dateModified: "2027-01-01",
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

function CtaBox({
  heading,
  note,
}: {
  heading: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-6 text-center">
      <p className="text-lg font-bold text-slate-900 mb-1">{heading}</p>
      <p className="text-slate-600 text-sm mb-4">{note}</p>
      <a
        href="https://curama.jp/aircon-repair/"
        target="_blank"
        rel="noopener noreferrer"
        className="ac-btn ac-btn-primary px-7 py-3"
      >
        くらしのマーケットで料金・口コミを見る
      </a>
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
          { name: "くらしのマーケットの口コミ・評判", href: "/company/kurashi-market" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            くらしのマーケットのエアコン修理の口コミ・評判
            <br className="hidden md:block" />
            料金相場と補償制度の終了【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2027-01-01">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="kurashi-market" name="くらしのマーケット" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの不調で業者を探す際、料金や評判がわからず判断に迷われる方は少なくありません。
            本記事では、口コミと料金で業者を比較して予約できるマーケットプレイス型サービス
            <strong className="font-semibold text-slate-900">くらしのマーケット</strong>
            のエアコン修理について、当サイトが公式ページを直接確認した内容をもとに、料金の仕組み・口コミの傾向・依頼前に確認すべき点を、良い点と注意すべき点の両面から中立的な立場でまとめています。
          </p>

          <div className="mt-6 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-6">
            <p className="font-bold text-slate-900 mb-3">本記事の要点</p>
            <ul className="space-y-2 text-[0.95rem] leading-7 text-slate-700">
              <li>・運営は<strong>みんなのマーケット株式会社</strong>。自社で施工せず、<strong>出店者（個人事業主を含む）が直接サービスを提供し、料金も出店者が設定する</strong>マーケットプレイス型です</li>
              <li>・<strong>利用者がくらしのマーケットに支払う手数料は無料です</strong>。公式に掲載されている全国の相場は、<strong>ガス漏れ15,000〜19,000円、水漏れ15,000〜20,000円</strong>（1台・税込。2026年12月31日時点の公式表示）です</li>
              <li>・<strong>損害賠償補償制度は2026年12月31日午後4時で終了しました</strong>。12月中の予約でも、1月以降に受ける作業は対象外です（<a href="#guarantee-end" className="text-sky-700 underline underline-offset-2">詳細</a>）</li>
              <li>・<strong>技術・品質・許認可は出店者ごとに異なり、プラットフォームが一律保証するものではありません</strong>。口コミ件数・資格表示を確認し、追加料金の条件は予約前にメッセージでご確認ください</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">※相場・口コミの平均点・補償制度は2027年1月1日に、一覧の集計は2026年12月23日にくらしのマーケット公式ページで確認した内容です（運営会社の情報は2026年10月24日、出店者側の手数料は2026年7月12日の確認）。</p>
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">くらしのマーケットとは</h2>
            <p className="leading-8 text-slate-700">
              くらしのマーケットは、みんなのマーケット株式会社が運営する、暮らしのサービスに特化したインターネット商店街（マーケットプレイス）です。エアコン修理・クリーニング・取り付け・取り外しをはじめ、ハウスクリーニング、不用品回収、家の修理など多数のカテゴリの出張・訪問サービスを、口コミと料金で比較してオンラインで予約できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              最大の特徴は、くらしのマーケット自身が作業をするのではなく、<strong className="font-semibold">登録した出店者（個人事業主・店舗）が直接サービスを提供する仕組み</strong>である点です。掲載料金も各出店者が自分で設定し、各出店者ページには料金と、実際に利用した人だけが投稿できる口コミが蓄積されます。予約・支払い・メッセージのやり取りがプラットフォーム上で完結するため、初めて利用する方でも業者を比較して選びやすい点が利点です。
            </p>
          </section>

          <CtaBox
            heading="料金と口コミを比較して選びたい方へ"
            note="出店者ごとの料金と実際の利用者の口コミを比較して、依頼先を探すことができます。"
          />

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "くらしのマーケット（curama.jp）"],
                    ["運営会社", "みんなのマーケット株式会社"],
                    ["設立・資本金", "2011年1月17日／資本金1億円"],
                    ["所在地", "東京都港区南青山2-5-17 ポーラ青山ビルディング7階"],
                    ["代表者", "浜野勇介"],
                    ["サービス形態", "マーケットプレイス型（出店者が直接サービスを提供し、料金も出店者が設定。口コミと料金で比較して予約）"],
                    ["許認可の扱い", "運営会社はプラットフォーム事業者で、公式会社概要に建設業許可・電気工事業登録等の記載はなし。実際に施工する各出店者の許認可・資格は出店者ごとに異なり、プラットフォーム側では一律に保証されません（2026年7月12日確認）"],
                    ["エアコン関連", "修理・クリーニング・取り付け・取り外し等（修理対応の可否は出店者により異なる）"],
                    ["利用者の手数料", "無料（くらしのマーケットへの手数料はなく、出店者提示の料金のみ支払う）"],
                    ["補償", "損害賠償補償制度は2026年12月31日午後4時で終了（公式のお知らせ）。以降は店舗ごとの保険・補償を確認"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：みんなのマーケット株式会社 公式会社概要（minma.jp・2026年10月24日確認）、くらしのマーケット 公式サイト（curama.jp・補償は2027年1月1日確認）。出店者数や対応内容は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              公式のエアコン修理カテゴリでは、口コミの平均点が4.84、累計口コミ数が19,355件と表示されています（公式の「2026年12月時点」の表示・2027年1月1日確認）。当サイトでは口コミ本文の転載・創作は行わず、2026年12月23日時点の公式の一覧1ページ目（50件の出品）に表示されていた口コミのうち、エアコン修理に関する69件の内容を集計しました。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["対応の丁寧さに触れた口コミ", "45件（69件中）"],
                    ["原因や作業の説明に触れた口コミ", "36件"],
                    ["当日対応や早さに触れた口コミ", "22件"],
                    ["ガス漏れ・ガス補充に触れた口コミ", "22件"],
                    ["水漏れに触れた口コミ", "12件"],
                    ["料金・費用に触れた口コミ", "10件"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-2/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">集計方法：「丁寧」「説明・教えて」などの語を含む口コミの件数です（1件を複数の項目に数えています）。一覧に表示される口コミは各店舗の口コミの一部で、69件はいずれも★5つでした。利用者全体の評価の傾向を示すものではありません。</p>
            <p className="mt-5 leading-8 text-slate-700">
              第三者の口コミサイト「みん評」では、平均3.34・621件です（カテゴリ平均2.88。2026年11月4日取得。エアコン以外の依頼を含むサービス全体の件数です）。公式の平均点とは差があるため、点数だけで判断せず、<strong className="font-semibold">依頼したい店舗の「エアコン修理」の口コミ件数と内容</strong>をご確認ください。一覧1ページ目の50件でも、エアコン修理の口コミは1件から1,204件まで差がありました（中央値80.5件）。
            </p>
            <p className="mt-4 text-xs text-slate-500">出典：<a href="https://curama.jp/aircon-repair/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">くらしのマーケット公式エアコン修理カテゴリ</a>（2026年12月23日確認・当サイト集計）／<a href="https://minhyo.jp/curama" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">みん評「くらしのマーケットの口コミ・評判」</a>（2026年11月4日取得。12月23日は確認できていません）</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検・作業するスタッフのイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">制限条件・利用前の注意点（公式確認ベース）</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">①</span><span><strong>実際に施工するのは各出店者（個人事業主を含む）です。</strong>技術・品質・対応はプラットフォームが一律に保証するものではなく、出店者ごとに差が出ます。口コミ件数・内容をご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">②</span><span><strong>許認可・資格の扱いも出店者ごとに異なります。</strong>電気工事は電気工事士の資格が必要な場合があり、冷媒（フロン）を扱う作業には専用の工具と技術が要りますが、これらはプラットフォーム側で一律に担保されるわけではありません。出店者ページや事前のメッセージで有資格者かどうかをご確認ください</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">③</span><span><strong>損害賠償補償制度は2026年12月31日午後4時で終了しました。</strong>1月以降に受ける作業は対象外のため、店舗が独自に加入している保険の有無を予約前にご確認ください（2027年1月1日確認）</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">④</span><span><strong>修理対応の可否・範囲は出店者により異なります。</strong>くらしのマーケットはクリーニング・取り付けの出店者も多く、冷えない等の症状はメーカー修理が適する場合もあります</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">⑤</span><span><strong>繁忙期（真夏・真冬）は予約が取りにくくなります。</strong>予約の多い出店者ほど希望日時が埋まりやすく、早急な訪問が必要な緊急・即日対応には適さない場合があります</span></li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>実際の利用者の口コミ・評価を確認して出店者を選べます</li>
                  <li>料金が出店者ごとに明示されており、比較できます（利用者の手数料は無料）</li>
                  <li>予約前にメッセージで直接相談できます</li>
                  <li>予約・支払い・やり取りがプラットフォーム上で完結し、記録が残ります</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>出店者によって技術・品質・許認可に差が出ることがあります</li>
                  <li>運営会社の損害賠償補償制度は2026年12月31日で終了し、以降の補償は店舗ごとに異なります</li>
                  <li>繁忙期は希望日時の予約が取りにくく、緊急対応に適さない場合があります</li>
                  <li>修理対応の可否は出店者により異なります（クリーニング・設置中心の店も多い）</li>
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
                  <li>口コミと料金を比較して、自分で業者を選びたい方</li>
                  <li>エアコンクリーニングや取り付け・取り外しも依頼したい方</li>
                  <li>予約前にメッセージで料金や作業内容を確認しておきたい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>早急な訪問が必要な故障対応を求めている方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                  <li>資格・品質が一律に保証された窓口を求めている方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="guarantee-end" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">損害賠償補償制度の終了（2026年12月31日）</h2>
            <p className="leading-8 text-slate-700">
              くらしのマーケットは、作業中の事故などを補償する「損害賠償補償制度」を<strong className="font-semibold">2026年12月31日（木）午後4時で終了しました</strong>。公式の案内をもとに、対象になるかどうかを整理しました。
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["終了時刻までに事故が起き、店舗からの届出も済んでいる", "対象になり得る（保険会社の審査で決定）"],
                    ["終了時刻までに事故が起きたが、店舗からの届出がない", "対象にならない場合がある"],
                    ["12月の作業による破損に、1月になって気づいた", "対象外"],
                    ["12月に予約し、1月に作業を受ける", "対象外"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-3/5 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 leading-8 text-slate-700">
              終了時刻までに起きた事故の届出が済んでいるかどうかは、店舗または運営会社へ問い合わせることができます。終了後に起きた事故や破損への対応・弁償は、作業を行った店舗が行います。運営会社が店舗に代わって損害を支払う制度はありません。店舗からの返信が滞っている場合や、話し合いが進まない場合は、ヘルプページの「お問い合わせ」から運営会社に知らせると、店舗へ対応を促すなどのサポートを受けられると案内されています。これから予約する場合は、<strong className="font-semibold">店舗が独自に加入している保険の有無と補償の内容</strong>をメッセージで確認しておくことをおすすめします。水濡れなどの損害は、ご自身の火災保険・家財保険の対象となる場合があると公式に案内されています。
            </p>
            <p className="mt-3 text-xs text-slate-500">出典：<a href="https://faq.curama.jp/docs/user/trouble-and-compensation/compensation-policy-end" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">くらしのマーケット「損害賠償補償制度」終了のお知らせ</a>・<a href="https://curama.jp/guarantee/" target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-2">損害賠償補償制度</a>（いずれも2027年1月1日確認）</p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の仕組み（2027年1月1日 公式確認）</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 mb-4">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["利用者の手数料", "無料（くらしのマーケットへの手数料はなく、出店者提示の料金のみ）"],
                    ["料金の決まり方", "各出店者が作業料金・出張費を含めて自ら設定（ページ上で事前確認・メッセージ相談可）"],
                    ["公式の全国相場（税込）", "ガス漏れ 1台15,000〜19,000円／水漏れ 1台15,000〜20,000円（2026年12月31日時点の公式表示）"],
                    ["掲載価格の集計（当サイト）", "一覧1ページ目50件は11,000〜24,000円・中央値18,000円。15,000円未満2件／15,000〜17,999円18件／18,000〜19,999円25件／20,000円以上5件（全398件中・2026年12月23日）"],
                    ["追加料金", "発生する場合あり（症状・出店者により異なる）"],
                    ["補償", "損害賠償補償制度は2026年12月31日午後4時で終了。以降は店舗ごとの保険・補償を確認"],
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
              エアコン修理の料金は<strong className="font-semibold">出店者が設定する方式</strong>で、当サイトの集計は一覧1ページ目の出品だけを対象にしたものです（各出店者により異なり、追加料金が発生する場合があります）。複数の出店者を比較し、<strong className="font-semibold">追加料金が発生する条件を予約前にメッセージで確認する</strong>ことをおすすめします。費用の相場は当サイトの<Link href="/cost/price-index/" className="text-sky-700 underline">料金調査インデックス</Link>と<Link href="/cost/repair-price/" className="text-sky-700 underline">症状別の修理相場</Link>でもご確認いただけます。冷えない・効かないなどの故障の修理は、メーカー修理が適している場合もあるため、症状に応じてお選びください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※出典：くらしのマーケット公式エアコン修理カテゴリ（curama.jp）、損害賠償補償制度ページ（curama.jp/guarantee/）。2027年1月1日確認（一覧の集計は2026年12月23日）。料金は目安であり、正確な金額は各出店者のページ・見積もりでご確認ください。</p>
          </section>

          <CtaBox
            heading="料金と口コミの確認"
            note="利用者の手数料は無料です。出店者ごとの料金と実際の利用者の口コミを確認してから判断できます。"
          />

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から作業完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["出店者を検索・比較", "エリアやサービスで絞り込み、料金・口コミ・資格表示を比較して出店者を選びます。"],
                ["メッセージで相談・予約", "作業内容や料金、追加料金の条件を確認し、希望日時で予約します。"],
                ["当日の作業", "出店者が訪問し、養生のうえで作業を行います。"],
                ["動作確認・支払い", "仕上がりを確認し、プラットフォーム上で支払いをします。"],
                ["口コミの投稿", "利用後に口コミを投稿でき、次の利用者の参考になります。"],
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
              くらしのマーケットは、みんなのマーケット株式会社が運営する、口コミと料金を比較して出店者を選べるマーケットプレイス型サービスです。利用者の手数料は無料で、実際に利用した人のみが投稿できる口コミを参考に選べる点が強みです。一方で、施工するのは各出店者（個人事業主を含む）のため、技術・品質・許認可は出店者ごとに異なり、プラットフォームが一律に保証するものではありません。損害賠償補償制度も2026年12月31日で終了しました。依頼時は「口コミ件数・資格表示の確認」「追加料金の条件を事前メッセージで確認」「店舗が加入している保険の有無の確認」の3点を確認することで、この種のサービスの注意点の多くは事前に解消できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコンクリーニングや取り付け、事前に費用を確認してから依頼したい修理には適していますが、急な故障で早急な訪問が必要な場合は、緊急対応に強い業者と比較して選ぶことをおすすめします。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">口コミ・料金を比較して選びたい方へ</p>
              <p className="text-sky-100 text-sm mb-5">出店者の評価と料金を比較し、依頼先をお選びいただけます。</p>
              <a href="https://curama.jp/aircon-repair/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                くらしのマーケット 公式サイトを見る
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
      </article>
    </>
  );
}
