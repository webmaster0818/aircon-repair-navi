import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import SiteShot from "@/app/components/SiteShot";

export const metadata: Metadata = {
  title:
    "生活110番は怪しい？エアコン修理の口コミ・評判と運営会社｜公式38件・みん評11件の内訳【2026年11月】",
  description:
    "生活110番は怪しいのかを、運営会社（シェアリングテクノロジー株式会社・証券コード3989）と公式FAQの記載（紹介は1社のみ・見積もり後の金額変更の扱い・キャンセル）から確認しました（2026年12月28日）。公式の口コミ（平均4.3・38件）とみん評（平均2.70・11件）の内訳、料金の目安もご説明します。",
  alternates: { canonical: "/company/seikatsu110" },
};

const UPDATED = "2026年12月28日";

const toc = [
  { id: "summary", label: "生活110番とは" },
  { id: "trust", label: "生活110番は怪しい？公式で確認できた事実" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "good", label: "口コミ・評判の内訳" },
  { id: "bad", label: "ご利用前の注意点" },
  { id: "merit", label: "メリット・デメリット" },
  { id: "fit", label: "向いている方・向いていない方" },
  { id: "price", label: "料金の目安" },
  { id: "flow", label: "依頼から修理完了までの流れ" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "生活110番は怪しいサービスですか？",
    a: "当サイトの確認では、怪しいと断定できる根拠は見つかっていません。運営会社はシェアリングテクノロジー株式会社（証券コード3989・本社は名古屋市中村区）で、公式サイトに会社情報が掲載されています。一方で、生活110番は業者を紹介するサービスで、作業と料金のやり取りは紹介された提携業者と直接行います。公式FAQでは、紹介は1社のみ、キャンセル料は「対応状況を確認」とされています。現地見積もりを書面で確認してから依頼することをおすすめします（2026年12月28日・公式確認）。",
  },
  {
    q: "業者を複数紹介してもらい、比較することはできますか？",
    a: "公式FAQでは「提携業者を【一社のみ】ご紹介」と案内されています（2026年12月28日確認）。料金を比較したい場合は、生活110番とは別に、ほかの業者からも見積もりを取る必要があります。",
  },
  {
    q: "生活110番は自社で修理に来てくれるのですか？",
    a: "生活110番自体は修理を行う業者ではなく、全国の加盟店（提携業者）の中から症状や地域に合った業者を紹介・マッチングするサービスです。実際の修理は紹介された加盟店が行います。そのため、対応品質は担当する加盟店によって異なります。",
  },
  {
    q: "受付は24時間対応していますか？",
    a: "コールセンターは24時間365日年中無休で受け付けているとされています。ただし、実際の訪問日時は紹介される加盟店の状況によって異なるため、お急ぎの場合は受付時に対応可能な時間をご確認ください。",
  },
  {
    q: "見積もりは無料ですか？",
    a: "相談・見積もりは無料とされています。作業内容に同意したうえで依頼できるよう、訪問時に作業範囲と総額の見積もりを書面で確認してから契約することをおすすめします。公式サイトの費用の目安と現地見積もりに差がないかもあわせてご確認ください。",
  },
  {
    q: "料金はどのくらいかかりますか？",
    a: "症状や作業内容によって幅があります。エアコン修理の料金は数千円台の点検から、ガス補充・部品交換が必要な場合は数万円台まで幅があります。なお公式サイトでは、エアコン修理の費用相場として平均2.7万円（2019年11月更新・過去3年の利用料金に基づく）が掲載されています（2026年12月28日・公式確認）。正確な金額は紹介された加盟店の現地見積もりで確認してください。",
  },
  {
    q: "加盟店とトラブルになったらどうすればよいですか？",
    a: "生活110番は紹介・マッチングを担う立場のため、加盟店との契約や作業内容に関するやり取りは、原則として利用者と加盟店の間で行います。依頼前に口コミや見積もり内容を確認し、追加費用が発生する条件を事前に確認しておくことで、トラブルを避けやすくなります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "生活110番は怪しい？エアコン修理の口コミ・評判と運営会社｜公式38件・みん評11件の内訳【2026年11月】",
  datePublished: "2026-06-10",
  dateModified: "2026-12-28",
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
          { name: "生活110番の口コミ・評判", href: "/company/seikatsu110" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            エアコン修理業者レビュー
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            生活110番は怪しい？エアコン修理の口コミ・評判と運営会社
            <br className="hidden md:block" />
            公式38件・みん評11件の内訳【2026年11月】
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-28">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <SiteShot slug="seikatsu110" name="生活110番" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンが急に効かなくなった場合、依頼先の選定に迷われる方も少なくありません。
            本記事では、暮らしのトラブル全般に対応する全国対応サービス
            <strong className="font-semibold text-slate-900">生活110番</strong>
            のエアコン修理について、公式サイトとみん評に掲載された口コミの内訳、料金の目安、対応エリアと受付時間、メリット・デメリットを、評価される点と注意点の両面から中立的な立場でまとめています。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※生活110番は、自社で修理を行うのではなく、全国の加盟店（提携業者）を紹介する「加盟店紹介型」のサービスです。本記事の口コミに関する記載は、公式サイトのエアコン修理ページに掲載された口コミと、第三者の口コミサイト「みん評」の掲載内容を、当サイトが確認した結果です（公式は2026年12月28日、みん評は2026年11月14日）。料金や対応内容は時期・地域・症状により変わるため、最新の情報は問い合わせ時にご確認ください。
          </p>
          <div className="mt-6 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-6">
            <p className="font-bold text-slate-900 mb-3">本記事の要点</p>
            <ul className="space-y-2 text-[0.95rem] leading-7 text-slate-700">
              <li>・<strong>怪しいと断定できる根拠は、公式の確認では見つかっていません</strong>。運営会社は東証上場のシェアリングテクノロジー株式会社（証券コード3989）で、本社の住所も公式に掲載されています</li>
              <li>・生活110番は修理を行わず、<strong>提携業者を1社だけ紹介</strong>するサービスです。料金と対応は紹介された業者によって変わります</li>
              <li>・評判は掲載元で差があります。公式のエアコン修理の口コミは<strong>平均4.3・38件</strong>（2026年12月28日確認）、第三者のみん評は<strong>平均2.70・11件</strong>（2026年11月14日確認・読めた10件にエアコンの口コミは0件）です</li>
              <li>・キャンセル料の金額は公式に記載がありません。<strong>現地見積もりの前に、キャンセル料と追加費用の条件を確認</strong>してください</li>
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">生活110番とは</h2>
            <p className="leading-8 text-slate-700">
              生活110番は、シェアリングテクノロジー株式会社が運営する、暮らしの「困った」を解決する生活トラブル解決サービスです。エアコン修理のほか、水回り、害虫、鍵、不用品回収など140以上のカテゴリに対応し（公式トップの表記・2026年10月24日確認）、症状や地域に合った専門業者を紹介・マッチングします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              公式サイトでは「全国7,600社以上の提携業者」とされており（2026年12月28日・公式確認）、コールセンターは24時間365日年中無休で受け付けています。エアコンが冷えない・効かない、水漏れ、異音、エラー表示といった家庭で起きやすいトラブルに幅広く対応しています。運営会社は東証グロース市場に上場しており、初めて利用する方にとって相談しやすい要素の一つです。
            </p>
          </section>

          <section id="trust" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">生活110番は怪しい？公式で確認できた事実</h2>
            <p className="leading-8 text-slate-700">
              「生活110番 怪しい」と検索される方が多いため、当サイトでは公式サイトの運営会社ページ・サービス紹介ページ・よくあるご質問・エアコン修理ページを2026年12月28日に、運営会社の会社概要を2026年11月22日に確認しました。怪しいと断定できる根拠は見つかっていませんが、紹介型ならではの仕組みと、公式の表記に揃っていない点がありますので、確認できた事実を以下にまとめます。
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["運営会社", "シェアリングテクノロジー株式会社（証券コード3989）。公式サイトのフッターに「東証上場企業が運営しております」と記載"],
                    ["本社", "愛知県名古屋市中村区名駅1-1-1 JPタワー名古屋19F（生活110番の運営会社ページ・運営会社の会社概要で同じ住所）"],
                    ["紹介する業者の数", "公式FAQでは「提携業者を【一社のみ】ご紹介」。複数の業者を並べて比較する仕組みではありません"],
                    ["紹介後のやり取り", "「ご紹介後は提携業者と直接やりとりいただく流れ」（公式FAQ）。業者と連絡がつかない場合は、生活110番の窓口が状況を確認して業者から連絡するよう手配すると案内されています"],
                    ["見積もり", "電話・メールでの概算は無料。無料の現地調査は受付時に申し出る形です（公式FAQ）"],
                    ["見積もりを超える請求", "「お見積もりご提示からの大幅な金額変更はいたしません」。ただし受付時の内容と作業内容が大きく違う場合は、作業担当者が再度見積もりを示し、納得したうえで金額を変える場合があるとされています（公式FAQ）"],
                    ["キャンセル", "サービス紹介ページでは「現地見積もり後でもキャンセルOK」としつつ、「対応エリア・加盟店・現場状況により、事前にお客様の了承をいただいた上で、費用が発生する場合」があると注記。FAQのキャンセル料の質問は「対応状況を確認いたします」で、金額の記載はありません"],
                    ["支払い方法・領収書", "支払いのタイミングは業者によって異なります。クレジットカードや電子マネーに対応する業者の紹介、領収書の発行は、受付時に申し出る形です（公式FAQ）"],
                    ["業者が来ない・連絡がない", "まず業者へ直接連絡します。連絡がつかない場合は、生活110番の窓口が対応状況を確認し、業者から連絡するよう手配すると案内されています（公式FAQ）"],
                    ["提携業者数の表記", "サービス紹介ページとエアコン修理ページは「7,600社以上」、FAQは「5,100社以上」「6,800社」と、ページによって数字が異なります。エアコン修理ページの地域一覧の上には「業者数：30件」と表示されています"],
                    ["電話番号", "トップ・FAQ・運営会社ページは0120-359-110、エアコン修理ページは0120-466-110と、ページによって番号が異なります。どちらも公式ドメイン（seikatsu110.jp）に掲載されている番号です"],
                    ["加盟店の審査・作業の保証", "上記の公式ページでは、加盟店の審査基準や、作業後の保証・補償制度の記載は見当たりませんでした。保証の有無は、紹介された業者に直接ご確認ください"],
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
              当サイトの見方として、「怪しい」と感じられやすい理由は、生活110番が作業をせず業者を1社紹介する仕組みのため、料金や対応が紹介された業者によって変わる点にあると考えられます。なお、名前に「110番」が付く別のサイトについて、公式FAQは「運営会社が【シェアリングテクノロジー株式会社】の場合は、生活110番の姉妹サイト」と案内しています。依頼する場合は、現地見積もりを書面で受け取り、追加費用・キャンセル料・作業後の保証の3点を作業前に確認してください。困ったときの公的な相談先は、消費者ホットライン188です。
            </p>
            <p className="mt-3 text-xs text-slate-400">出典：<a href="https://www.seikatsu110.jp/faq/" target="_blank" rel="noopener noreferrer" className="underline">生活110番「よくあるご質問」</a>・<a href="https://www.seikatsu110.jp/about/" target="_blank" rel="noopener noreferrer" className="underline">「生活110番とは？」</a>・<a href="https://www.seikatsu110.jp/company/" target="_blank" rel="noopener noreferrer" className="underline">「運営会社」</a>・<a href="https://www.seikatsu110.jp/service/electronics/es_air_conditioner/" target="_blank" rel="noopener noreferrer" className="underline">「エアコン修理」</a>・<a href="https://www.sharing-tech.co.jp/company-profile/" target="_blank" rel="noopener noreferrer" className="underline">シェアリングテクノロジー株式会社「会社概要」</a>（生活110番の各ページは2026年12月28日、会社概要は2026年11月22日確認）。</p>
          </section>

          {/* 仲介型と直接依頼型の違い（中立の比較導線・2026-07-04追加） */}
          <section className="scroll-mt-24">
            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-sky-900 mb-2">「仲介型」と「直接依頼型」の違い</h2>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                仲介型には、複数の業者から見積もりが届くサービスと、1社の紹介を受けるサービスがあります。生活110番は後者で、公式FAQに「提携業者を【一社のみ】ご紹介」と記載されています。実際の作業は紹介された業者が行うため、料金や対応品質は担当業者によって異なります。お急ぎの修理では、業者へ直接依頼する「直接依頼型」（例：<Link href="/company/take-service" className="text-sky-600 font-bold hover:underline">テイクサービス</Link>＝24時間受付・最短即日対応を公称）と並行して見積もりを取り、条件と到着までの時間で選ぶ方法をおすすめします。
              </p>
              <p className="text-sm text-slate-700 leading-relaxed mb-3"><strong>選び方の目安</strong>：当日・翌日中の修理を希望する場合は直接依頼型、複数の見積もりを比較してから決めたい場合は、複数の業者から見積もりが届く仲介型（例：<Link href="/company/ienakama/" className="text-sky-600 font-bold hover:underline">家仲間コム</Link>）が適しています。</p>
              <Link href="/ranking" className="inline-flex items-center gap-1 text-sky-600 font-bold hover:underline text-sm">仲介型・直接型を含む業者比較ランキングを見る →</Link>
            </div>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運営会社・基本情報</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-[0.95rem]">
                <tbody>
                  {[
                    ["サービス名", "生活110番"],
                    ["運営会社", "シェアリングテクノロジー株式会社（東証グロース上場）"],
                    ["サービス形態", "加盟店紹介型（全国の提携業者を紹介・マッチング）"],
                    ["対応エリア", "全国（提携業者7,600社以上・公式）"],
                    ["受付時間", "24時間365日年中無休（コールセンター受付。訪問時間は加盟店により変動）"],
                    ["対応ジャンル", "エアコン修理ほか140カテゴリ以上（公式トップ）"],
                    ["相談・見積もり", "無料（公称）"],
                    ["公式サイト", "www.seikatsu110.jp"],
                  ].map(([k, v], i) => (
                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{k}</th>
                      <td className="text-slate-700 px-4 py-3 border-b border-slate-100">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">出典：生活110番 公式サイト（運営会社情報）、シェアリングテクノロジー株式会社 公式サイト。加盟店数や受付時間は変更される場合があります。</p>
          </section>

          <section id="good" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">口コミ・評判の内訳</h2>
            <p className="leading-8 text-slate-700 mb-6">
              当サイトでは、生活110番の口コミを2か所で確認しました（公式は2026年12月28日、みん評は2026年11月14日）。公式サイトの口コミは運営会社が掲載しているもの、みん評は第三者の口コミサイトです。どちらも口コミ本文は転載せず、件数と内容の内訳のみを掲載しています。
            </p>
            <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
              <h3 className="font-bold text-sky-800 mb-3">公式サイト「エアコン修理」ページの口コミ：平均4.3・38件</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>ページに表示されている口コミは5件で、5件とも★5です（最新は2026年8月17日の投稿）。38件全体の星の内訳は公開されていません。</li>
                <li>5件の内容は、連絡の翌日に来てもらえたこと（お盆期間中・大雪の日を含む）、早く来てもらえたこと、状況や故障原因を丁寧に説明してもらえたことへの評価です。</li>
                <li>口コミは生活110番の加盟店ごとに付いており、5件の評価対象は4社の加盟店です。担当する加盟店が変われば、対応も変わる点にご留意ください。</li>
              </ul>
              <p className="mt-3 text-xs text-slate-500">出典：<a href="https://www.seikatsu110.jp/service/electronics/es_air_conditioner/" target="_blank" rel="noopener noreferrer" className="underline">生活110番「エアコン修理」</a>（2026年12月28日確認）。公式は「一部業者情報は公開されている情報から当社独自に収集したもの」と注記しています。</p>
            </div>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-800 mb-3">みん評「生活110番」：平均2.70・11件</h3>
              <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                <li>11件のうち、1ページ目に表示された10件を読みました。<strong className="font-semibold">エアコンに関する口コミは0件</strong>です。残る1件は、2ページ目が当サイトの取得時に表示されず、確認できていません。</li>
                <li>10件の内訳は、★1が6件（アンテナ修理2件・鍵の修理・草刈り・依頼フォームに入力後の対応エリア外の案内・本文が会員限定で読めないもの各1件）、★3が1件（バッテリー上がり）、★4が1件（ペットの火葬）、★5が2件（蜂の駆除）です。</li>
                <li>不満の内容で多かったのは、現地で広告の金額を大きく超える見積もりを示されたというものです（アンテナ修理で「1万6,000円〜」の広告に対し4万円、鍵の修理で15万円、草刈りで9万円）。好評は、駆け付けの早さと丁寧な対応への評価でした。</li>
              </ul>
              <p className="mt-3 text-xs text-slate-500">出典：<a href="https://minhyo.jp/seikatsu110" target="_blank" rel="noopener noreferrer" className="underline">みん評「生活110番の口コミ・評判」</a>（2026年11月14日確認）。エアコン以外の作業の口コミのため、エアコン修理の評価としてではなく、加盟店紹介型サービスの傾向としてご覧ください。</p>
            </div>
          </section>

          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image src="/images/hero-b.jpg" alt="室外機を点検する修理作業のイメージ" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <section id="bad" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご利用前の注意点</h2>
            <p className="leading-8 text-slate-700 mb-4">
              公式サイトの口コミは高評価ですが、加盟店紹介型サービスという性質上、
              <strong className="font-semibold">紹介された加盟店によって対応や料金に差が出る場合がある</strong>
              点にご留意ください。みん評でも、エアコン以外の作業で、現地の見積もりが広告の金額を大きく超えたという口コミが見られます。依頼時には、以下の点をご確認ください。
            </p>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>修理を行うのは紹介された加盟店のため、地域や担当業者によって対応スピード・品質に差が生じる場合があります。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>追加作業（配管カバーの取り付けなど）が見積もりに含まれるかを、訪問時にご確認ください。</li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span>契約や作業内容のやり取りは原則として加盟店との間で行うため、見積もりを書面で確認してから依頼することをおすすめします。</li>
            </ul>
            <p className="mt-3 text-xs text-slate-400">※注意点は、上記のみん評の口コミ（2026年11月14日確認）と、加盟店紹介型という仕組みから当サイトが整理したものです。実際の対応は加盟店ごとに異なります。</p>
          </section>

          <section id="merit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メリット・デメリット</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
                <h3 className="font-bold text-sky-800 mb-3">メリット</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>24時間365日受付のため、急なトラブルでも相談できます。</li>
                  <li>全国の加盟店ネットワークから、近隣の業者の紹介を受けられます。</li>
                  <li>相談・見積もりは無料です（公称）。</li>
                  <li>運営会社が上場企業であり、窓口が明確です。</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-700 mb-3">デメリット・注意点</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>修理を行うのは加盟店のため、対応に差が生じる場合があります。</li>
                  <li>契約・作業内容のやり取りは、加盟店との間で行います。</li>
                  <li>料金は症状により異なるため、事前に見積もりをご確認ください。</li>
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
                  <li>夜間や休日など、急なエアコントラブルですぐに相談したい方</li>
                  <li>近隣の依頼先がわからず、まず相談先を探している方</li>
                  <li>窓口が明確な全国対応サービスに相談したい方</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-3">向いていない方</h3>
                <ul className="space-y-2 text-slate-700 text-[0.95rem] leading-7">
                  <li>事前に業者と料金を十分に比較して選びたい方</li>
                  <li>メーカー保証期間内で、メーカー修理を優先したい方</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安</h2>
            <p className="leading-8 text-slate-700">
              エアコン修理の費用は、症状や必要な作業（点検・ガス補充・部品交換など）によって幅があります。生活110番では相談・見積もりは無料とされており、実際の料金は紹介された加盟店の見積もりで決まります。一般的なエアコン修理の相場としては、軽度の点検が数千円台、ガス補充や基板交換などが必要な場合は数万円台になることもあります。公式サイトには、エアコン修理の平均費用として2.7万円（2019年11月更新・過去3年の利用料金に基づく）が掲載されています（2026年12月28日・公式確認）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              みん評では、現地の見積もりが広告の金額を大きく超えたという口コミ（エアコン以外の作業）も見られるため、訪問時には作業範囲と総額の見積もりを書面で確認し、追加費用が発生する条件まで確認したうえで依頼することをおすすめします。可能であれば、複数の業者から見積もりを取って比較してください。
            </p>
            <p className="mt-3 text-xs text-slate-400">※料金は一般的な目安です。正確な金額は紹介された加盟店の現地見積もりでご確認ください。</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼から修理完了までの流れ</h2>
            <ol className="space-y-4">
              {[
                ["電話・Webでの相談", "症状や設置状況を伝えます。受付は24時間365日年中無休とされています。"],
                ["加盟店の紹介・訪問日時の調整", "症状や地域に合った加盟店を紹介してもらい、訪問日時を調整します。"],
                ["現地確認・見積もり", "加盟店がエアコンの状態を確認し、作業内容と費用を提示します。"],
                ["修理作業", "見積もり内容に同意した後、加盟店が修理を実施します。"],
                ["動作確認・支払い", "正常に動作することを確認し、支払いを行って完了です。"],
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
              生活110番は、24時間365日の受付と全国対応により、急なエアコントラブルにすぐ相談できる点を強みとする加盟店紹介型サービスです。公式サイトのエアコン修理の口コミ（平均4.3・38件）では、翌日の訪問や説明の丁寧さが評価されています。一方、第三者のみん評（平均2.70・11件）にはエアコンの口コミが無く、ほかの作業で現地見積もりが広告額を超えたという不満が見られます。一方で、実際に修理を行うのは紹介された加盟店のため、対応や料金に差が生じる場合があります。依頼時には見積もりを書面で確認し、追加費用の条件まで確認したうえで進めることをおすすめします。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコン修理の費用は症状によって異なります。お急ぎでない場合は複数の業者から見積もりを取り、料金と対応を比較してお選びください。
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">急なエアコントラブルでお困りの方へ</p>
              <p className="text-sky-100 text-sm mb-5">無料相談・見積もりにて、症状と費用の目安をご確認いただけます。</p>
              <a href="https://www.seikatsu110.jp/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                生活110番 公式サイトを見る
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
                { href: "/company/house-cleaning-110/", label: "ハウスクリーニング110番（同じ運営会社）の料金" },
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
