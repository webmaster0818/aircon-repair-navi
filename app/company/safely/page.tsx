import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "セーフリー（Safely）の評判・口コミ｜公式134件の内訳・アプリ評価・運営会社とおすすめ順の決め方【2026年12月】",
  description:
    "セーフリー（Safely）のエアコン設置・修理カテゴリの口コミは134件・平均4.3、App Storeのアプリ評価は★5.0（6件）です（2026年12月28日確認）。★の内訳、運営会社（株式会社SAFELY・2019年設立）、おすすめ順の決め方、名前の似たサービスとの違い、注意点をまとめています。",
  alternates: { canonical: "/company/safely" },
};

const UPDATED = "2026年12月28日";

const toc = [
  { id: "summary", label: "セーフリーとは" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の傾向" },
  { id: "ranking", label: "おすすめ順の決め方・似た名前のサービス" },
  { id: "bad", label: "ご利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の考え方" },
  { id: "flow", label: "依頼先探しから修理完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "セーフリーの評判はどうですか？",
    a: "公式のエアコン設置・修理カテゴリの口コミは134件・平均4.3（★1は0件表示）、App Storeのアプリ評価は★5.0・6件です（2026年12月28日確認）。いずれも件数や集計元に限りがあり、みん評などの第三者サイトに口コミページは見つかりませんでした。依頼先の事業者ごとの口コミと見積もり内容をあわせてご確認ください。",
  },
  {
    q: "セーフリーの運営会社はどこですか？",
    a: "株式会社SAFELY（東京都渋谷区富ケ谷・代表取締役 岡野健二・2019年4月設立・資本金500万円・従業員23人）です。2024年5月に株式会社ネットKENから社名を変更し、前身は「水道修理のセーフリー」です（会社概要・2026年12月28日確認）。",
  },
  {
    q: "セーフリーは修理を直接行う業者ですか？",
    a: "セーフリーは修理を直接行う業者ではなく、暮らしのトラブルに対応する事業者を掲載し、口コミで比較できる「口コミ比較サービス」です（公式は「マッチングサービス」とも説明しています）。実際の修理は、掲載されている事業者が行います（2026年10月24日・公式確認）。",
  },
  {
    q: "ほかのマッチングサイトと何が違うのですか？",
    a: "セーフリーも公式に「マッチングサービス」と説明されているサービスです。公式では、多くの比較サイトが広告料金に応じた掲載順位であるのに対し、セーフリーは実際に利用したユーザーの評価に基づいて事業者を掲載すると説明されています。このほか、掲載事業者の審査・監視と、画像や動画付きの口コミを特徴としています（2026年10月24日・公式確認）。",
  },
  {
    q: "口コミはどの程度信頼できますか？",
    a: "公式のエアコン設置・修理カテゴリには口コミが134件あり、平均は4.3です（★5が69件・★4が47件・★3が13件・★2が5件・★1が0件。2026年12月28日確認）。公式は、専任チームによる口コミの定期確認や、有料プランの利用が評価に影響しないことを説明しています。一方で、写真付きで詳しい口コミを書いた利用者に謝礼のキャッシュバックを渡していると公表しています。また、みん評などの第三者サイトにセーフリーの口コミページは見つかりませんでした。数字は運営会社の集計である点を踏まえてご判断ください。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "料金は依頼先の事業者や症状によって異なります。ポータル上で各事業者の情報や口コミを確認し、問い合わせ時に作業範囲と総額の見積もりを取ってから依頼することをおすすめします。",
  },
  {
    q: "エアコン修理の事業者も探せますか？",
    a: "はい。セーフリーはエアコンを含む暮らしのトラブルに対応する事業者を掲載しており、エアコン修理の依頼先も口コミとあわせて比較しながら探せます。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "セーフリー（Safely）の評判・口コミ｜公式134件の内訳・アプリ評価・運営会社とおすすめ順の決め方【2026年12月】",
  datePublished: "2026-06-10",
  dateModified: "2026-11-26",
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
          { name: "セーフリーの口コミ・評判", href: "/company/safely" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理サービスレビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            セーフリーの評判・口コミ
            <br className="hidden md:block" />
            公式134件の内訳・アプリ評価・運営会社とおすすめ順の決め方【2026年12月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-28">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="safely" name="セーフリー" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンが急に効かなくなった場合、依頼先の選定に迷われる方も少なくありません。その際の選択肢の一つが、複数の事業者を口コミとあわせて比較できるポータルサイトです。
            本記事では、口コミ比較サービス
            <strong className="font-semibold text-slate-900">セーフリー（Safely）</strong>
            について、掲載事業者の審査・監視体制、画像付き口コミで比較できる仕組み、利用者の評価に基づく掲載順、ご利用前の注意点を中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※口コミの件数・内訳はセーフリー公式（エアコン設置・修理カテゴリ）の表示を2026年12月28日に確認した内容です（件数・内訳は11月15日・26日の確認時から変化なし）。料金や対応内容は依頼先の事業者・症状により変わるため、最新の情報は問い合わせ時にご確認ください。
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-6">
          <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
            <p className="font-bold text-sky-800 mb-3">結論：セーフリーの評判（2026年12月28日確認）</p>
            <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
              <li>・公式の「エアコン設置・修理」カテゴリの口コミは<strong>134件・平均4.3</strong>（★1は0件表示）。ただし運営会社の集計で、写真付き口コミには謝礼があります。</li>
              <li>・App Storeのアプリ「セーフリー｜口コミ比較で安心の業者選び」は<strong>★5.0・評価6件</strong>。件数が少なく、参考程度の数字です。</li>
              <li>・みん評などの第三者の口コミサイトには、セーフリーの口コミページは見つかりませんでした。</li>
              <li>・運営は<strong>株式会社SAFELY</strong>（2019年4月設立・東京都渋谷区・従業員23人）。前身は「水道修理のセーフリー」です。</li>
              <li>・検索で出てくる海外の「Safely」（safely.com など）や、クラウドカメラの「セーフィー（Safie）」は別のサービスです。</li>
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
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">セーフリーとは</h2>
            <p className="leading-8 text-slate-700">
              セーフリー（Safely）は、株式会社SAFELYが運営する、暮らしのトラブルに対応する事業者の口コミ比較サービスです。エアコンを含む生活まわりのトラブルに対応する事業者を掲載し、利用者は口コミを参考にしながら依頼先を比較・検討できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              主な特徴は、掲載事業者を審査・監視し、画像や動画付きの口コミで比較できる仕組みを設けている点です。公式では、多くの比較サイトが広告料金に応じた掲載順位であるのに対し、セーフリーは実際に利用したユーザーの評価に基づいて事業者を掲載すると説明されています（2026年10月24日・公式確認）。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "セーフリー（Safely）"],
                    ["運営会社", "株式会社SAFELY（2024年5月に株式会社ネットKENから社名変更）"],
                    ["代表者", "代表取締役 岡野 健二"],
                    ["設立・資本金", "2019年4月3日・500万円"],
                    ["従業員数", "23人"],
                    ["所在地", "東京都渋谷区富ケ谷2-43-15 山崎ビル4F"],
                    ["沿革", "2020年1月「トイレつまり修理受付センター」開始 → 2022年1月「水道修理のセーフリー」に名称変更 → 2024年1月 暮らし全般の「セーフリー」を開始"],
                    ["サービス種別", "口コミ比較サービス（公式は「マッチングサービス」とも説明）"],
                    ["対応分野", "エアコンを含む暮らしのトラブル全般"],
                    ["差別化のポイント", "掲載事業者の審査・監視／画像・動画付き口コミ"],
                    ["対応エリア", "掲載事業者により異なる（「全国」の明記は確認できず・2026年10月24日）"],
                    ["料金", "依頼先の事業者・症状により変動"],
                    ["公式サイト", "https://safely.co.jp/ec/air/"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：セーフリー公式サイトの掲載情報、会社概要（safely.co.jp/about-us/・2026年12月28日確認）。対応分野やサービス内容は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の傾向</h2>
            <p className="leading-8 text-slate-700 mb-6">
              セーフリー公式の「エアコン設置・修理」カテゴリには、<strong className="font-semibold">口コミが134件・平均4.3</strong>と表示されています（掲載事業者は149社。いずれも2026年11月26日の確認時から変わっていません・2026年12月28日確認）。一方、みん評などの第三者の口コミサイトには、セーフリーの口コミページは見つかりませんでした。当サイトで確認できた数字は次のとおりです。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th className="text-left px-4 py-3 font-semibold w-1/3">確認先</th>
                    <th className="text-left px-4 py-3 font-semibold">表示されていた内容（公式・App Storeは2026年12月28日）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["セーフリー公式 エアコン設置・修理", "口コミ134件・平均4.3（★5：69件／★4：47件／★3：13件／★2：5件／★1：0件）、掲載事業者149社（11月26日の確認時と同じ。11月15日は249件）"],
                    ["App Store（アプリ）", "「セーフリー｜口コミ比較で安心の業者選び」（提供元 SAFELY, K.K.・2024年11月公開・最新版 2026年12月24日）は★5.0・評価6件。文章のレビューは1件（2026年4月8日・★5「思っていたよりコストを抑えられた」）で、エアコンに限った評価ではありません"],
                    ["みん評", "「セーフリー」「SAFELY」「水道修理のセーフリー」で検索し、該当なし"],
                    ["Googleマップ", "「水道修理のセーフリー」は★4.5・182件ですが、水道修理の店舗としての評価で、エアコンの評価ではありません"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">数字を読むときに確認しておきたい点</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>・<strong>運営会社の集計です。</strong>公式は「有料プランを利用しているかどうかが口コミ評価や点数に影響することは一切ありません」と説明していますが、第三者による集計ではありません。</li>
                <li>・<strong>写真付きの口コミには謝礼があります。</strong>公式の会社概要に「写真付きで詳しい口コミを書いてくださった方に、お礼としてキャッシュバックをお渡ししています」と記載されています（良い評価を促す目的ではないとの説明つき）。</li>
                <li>・<strong>不満の口コミも掲載されています。</strong>2026年11月4日投稿の★1.0の口コミでは、エアコンの取り外し時に壁紙が破損し、話し合いの末に取り付けをされないまま作業が終わったと書かれています。ただし、12月28日時点でも★の内訳では★1が「0件」のままで、一覧と内訳の数字が一致していませんでした。</li>
                <li>・<strong>直近の口コミは1社に集まっています。</strong>2026年12月28日にカテゴリページの口コミ一覧（最新順）で最初に表示された6件を確認したところ、5件が同じ事業者（エアコントラブルセンター）への★4〜5の口コミ（2026年8月8日〜18日投稿）で、残る1件が前述の★1.0でした。11月4日より後の投稿は表示されていません。カテゴリの平均4.3だけで判断せず、依頼したい事業者ごとの件数と投稿日をご確認ください。</li>
                <li>・<strong>エアコン以外の口コミも含まれます。</strong>カテゴリは「電気工事」の中の「エアコン設置・修理」で、上位の事業者の口コミにはブレーカーや防犯カメラの工事も含まれていました。</li>
              </ul>
            </div>
            <p className="mt-4 text-xs text-slate-400">※出典：セーフリー公式「エアコン設置・修理」（safely.co.jp/ec/air/）、会社概要（/about-us/）、口コミ掲載基準（/review-policy/）、みん評のサイト内検索、Googleマップ。App Store（iTunes Search API・カスタマーレビューRSS）。公式・App Storeは2026年12月28日（文章のレビューの内容は11月26日）、みん評・Googleマップは11月15日確認。口コミは個人の感想であり、最新の件数は公式サイトでご確認ください。</p>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する修理作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="ranking" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">おすすめ順の決め方（公式の説明）</h2>
            <p className="leading-8 text-slate-700">
              セーフリーの「エアコン設置・修理」の一覧は、初期表示が「おすすめ順」です。公式は、電気工事の資格・登録・許可を確認できた事業者を対象に、まず「セーフリー認定」の事業者を先に表示し、そのうえで次の5つの観点を同じ重さで評価して並べていると説明しています（2026年12月28日確認）。
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th className="text-left px-4 py-3 font-semibold w-1/3">観点</th>
                    <th className="text-left px-4 py-3 font-semibold">公式の説明（要約）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["料金への納得度", "口コミの「料金の評価」と「総合評価」の差が小さく、評価が高いほど高く評価"],
                    ["電話のつながりやすさ", "セーフリーに載せている電話番号への電話に応答した割合"],
                    ["最近の口コミ", "直近12か月に投稿された口コミの評価と件数"],
                    ["頼む前の比べやすさ", "料金・対応エリア・営業時間・支払い方法・会社情報の掲載の有無"],
                    ["利用者とのやりとり", "相談への回答、口コミへの返信、施工事例の公開、セーフリー限定キャンペーンの有無"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              「セーフリー認定」は、本人確認書類と事業の実態の確認、反社会的勢力との関係がないことの確認（第三者の調査機関と自社基準）、過去3年間に利用者との法的トラブルがないことの確認を通過した事業者に付く印と説明されています。なお、5つの観点のうち「セーフリー限定キャンペーン」の有無も評価に含まれるため、おすすめ順は口コミの点数だけで決まる順位ではありません。点数で比べたい場合は、並び替えを「口コミ評価が高い順」「口コミ数が多い順」に切り替えてご確認ください。
            </p>
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <p className="font-bold text-amber-800 mb-2">名前の似たサービスにご注意ください</p>
              <ul className="space-y-1 text-slate-700 text-[0.95rem] leading-7">
                <li>・「セーフリー 評判」で検索すると、海外の口コミサイトTrustpilotの「Safely」（safely.com・safelyteam.com）が表示されることがあります。ドメインがセーフリー（safely.co.jp）と異なり、投稿も英語圏の利用者によるもので、当サイトでは同じ運営会社であることを確認できませんでした。</li>
                <li>・クラウド録画カメラの「セーフィー（Safie）」は、名前が似ていますが別の会社のサービスです。</li>
                <li>・Googleマップの「水道修理のセーフリー」は、同じ運営会社の前身サービス名ですが、評価は水道修理の店舗としてのものです。</li>
              </ul>
            </div>
            <p className="mt-3 text-xs text-slate-400">※出典：セーフリー公式「エアコン設置・修理」（safely.co.jp/ec/air/）の「おすすめ順」の説明、会社概要（/about-us/）。2026年12月28日確認。</p>
          </section>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              審査・監視された口コミは判断材料の一つになりますが、実際に修理を行うのは掲載されている各事業者です。そのため、
              <strong className="font-semibold">依頼先の事業者によって対応や料金に差が生じる</strong>
              点にご留意ください。依頼時には、以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>実際の修理は掲載事業者が行うため、事業者ごとに対応・品質・料金に差があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>口コミは個人の感想であり、受け止め方には個人差があります。複数のレビューを総合的に確認してください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>依頼前に、作業範囲と総額の見積もりを確認してから契約することをおすすめします。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>公式は掲載後の監視として「専任チームが口コミの定期確認、事業者への事実確認・改善指導を行い」と説明しています。一方で、トラブル時の補償は「補償制度も調整中です」とされており、2026年11月15日時点では制度として案内されていません。壁紙などの破損や、工事が途中で終わった場合の扱いは、依頼先の事業者に事前にご確認ください。</li>
            </ul>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>掲載事業者を審査・監視する体制があります。</li>
                  <li>画像・動画付きの口コミで、仕上がりや対応を確認できます。</li>
                  <li>複数の事業者を比較して依頼先を選べます。</li>
                  <li>エアコンを含む暮らしのトラブル全般に対応する事業者を探せます。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>実際の修理は掲載事業者が行うため、対応に差が生じる場合があります。</li>
                  <li>口コミは個人の感想であり、受け止め方には個人差があります。</li>
                  <li>料金は事業者・症状により異なるため、事前に見積もりをご確認ください。</li>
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
                  <li>口コミや作業写真を確認してから依頼先を選びたい方</li>
                  <li>複数の事業者を十分に比較検討したい方</li>
                  <li>審査・監視された掲載情報から業者を探したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>比較検討をせず、1社に即日で訪問を依頼したい方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の考え方</h2>
            <p className="leading-8 text-slate-700">
              セーフリーは事業者を比較するポータルのため、修理費用は依頼先の事業者や症状によって異なります。エアコン修理の費用は、点検・ガス補充・部品交換などの作業内容によって幅が出ます。ポータル上で各事業者の情報や口コミを確認したうえで、
              <strong className="font-semibold">問い合わせ時に作業範囲と総額の見積もりを取る</strong>
              ことで、費用を把握できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              修理と買い替えで迷う場合もあるため、見積もり内容を確認したうえで依頼することをおすすめします。可能であれば、複数の事業者から見積もりを取り、料金と対応の両面から比較してください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は依頼先の事業者・症状により変動します。正確な金額は見積もりでご確認ください。</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼先探しから修理完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["ポータルでの事業者検索", "セーフリーでエアコン修理に対応する事業者を検索します。"],
                ["口コミ・実績の比較", "画像・動画付きの口コミや実績を比較し、依頼先の候補を絞ります。"],
                ["問い合わせ・見積もり", "候補の事業者に問い合わせ、症状を伝えて見積もりを取ります。"],
                ["訪問・修理作業", "見積もり内容に同意した後、事業者が訪問して修理を実施します。"],
                ["動作確認・口コミ投稿", "正常に動作することを確認して支払いを行い、必要に応じて口コミを投稿します。"],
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
              セーフリーは、掲載事業者を審査・監視し、画像・動画付きの口コミで比較できる口コミ比較サービスです。利用者の評価に基づいて事業者を掲載するとしているため、口コミや作業写真を確認してから依頼先を選びたい方に適しています。複数の事業者を比較できる点も特徴です。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              一方で、実際の修理は掲載事業者が行うため、対応や料金には差が生じます。口コミは複数を総合的に確認し、依頼前に作業範囲と総額の見積もりをご確認ください。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">口コミを見ながらエアコン修理業者を選びたい方へ</p>
              <p className="text-sky-100 text-sm mb-5">公式サイトでは、審査・監視された掲載情報と口コミをもとに依頼先を比較できます。</p>
              <a href="https://safely.co.jp/ec/air/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                セーフリー公式サイトを見る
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
