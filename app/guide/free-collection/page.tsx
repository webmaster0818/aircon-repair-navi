import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの無料回収は大丈夫か｜無許可業者の見分け方と家電リサイクル法での正しい処分方法・リサイクル料金【2026年12月確認】",
  description:
    "エアコンの無料回収をうたう業者について、環境省・経済産業省・国民生活センターの注意喚起を確認しました。家庭のエアコンを回収するには一般廃棄物処理業の許可か市区町村の委託が必要です。家電リサイクル法での出し方、メーカー別のリサイクル料金（550円・990円ほか）、相談先を掲載しています。",
  alternates: { canonical: "/guide/free-collection/" },
};

const UPDATED = "2026年12月2日";

const faqs = [
  {
    q: "エアコンの無料回収業者に渡しても大丈夫ですか？",
    a: "注意が必要です。環境省は、廃棄物として家電を捨てるときは「廃棄物処理法の許可を得ていない回収業者に絶対に渡さないでください」としています。家庭の廃棄物を回収するには、市区町村の一般廃棄物処理業の許可または市区町村の委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できません（2026年12月2日確認）。",
  },
  {
    q: "無料回収でどのようなトラブルがありますか？",
    a: "経済産業省は、はじめは「無料」と言っていたのに荷物を積み込んだ後に高額の請求をしてくるトラブルが発生しているとしています。国民生活センターの2022年11月の発表では、不用品回収サービスの相談は2018年度の1,354件から2021年度は2,231件に増えています。",
  },
  {
    q: "エアコンは粗大ごみに出せますか？",
    a: "出せません。エアコンは家電リサイクル法の対象品目です。世田谷区は資源・ごみ集積所に出しても区では収集していないとし、横浜市も「横浜市では回収しません」としています（2026年12月2日確認）。",
  },
  {
    q: "エアコンのリサイクル料金はいくらですか？",
    a: "家電リサイクル券センターの料金表（税込）では、ダイキン・パナソニック・東芝ライフスタイルが550円、日立・三菱電機・シャープ・ゼネラル（旧 富士通ゼネラル）が990円です（2026年12月2日確認）。このほか、小売業者ごとに決まる収集・運搬料金がかかります。",
  },
  {
    q: "エアコンの処分はどこに頼めばよいですか？",
    a: "経済産業省は、買い替えの場合は新しい製品を購入するお店に、処分のみの場合は処分する製品を購入したお店に引取りを依頼するよう案内しています。購入店が分からない場合は、お住まいの市区町村が案内する方法で処分します。料金を郵便局で振り込み、指定引取場所に自分で持ち込む方法もあります。",
  },
];

const fees = [
  { maker: "ダイキン工業", fee: "550円" },
  { maker: "パナソニック", fee: "550円" },
  { maker: "東芝ライフスタイル", fee: "550円" },
  { maker: "日立グローバルライフソリューションズ", fee: "990円" },
  { maker: "三菱電機", fee: "990円" },
  { maker: "シャープ", fee: "990円" },
  { maker: "ゼネラル（旧 富士通ゼネラル）", fee: "990円" },
];

const ways = [
  { case: "買い替える", where: "新しいエアコンを購入するお店", note: "小売業者には引取義務があります（家電リサイクル法第9条）" },
  { case: "処分のみ（購入店が分かる）", where: "そのエアコンを購入したお店", note: "リサイクル料金と収集・運搬料金がかかります" },
  { case: "購入店が分からない・遠方", where: "市区町村が案内する方法", note: "例：東京23区は家電リサイクル受付センター、横浜市は家電リサイクル協力店など" },
  { case: "自分で運べる", where: "指定引取場所に持ち込み", note: "郵便局でリサイクル料金を振り込みます。世田谷区は持ち込みの場合は回収運搬料金がかからないと案内しています" },
];

export default function FreeCollectionPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/free-collection/" },
          { name: "エアコンの無料回収は大丈夫か", href: "/guide/free-collection/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">処分・買い替えガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの無料回収は大丈夫か
            <br className="hidden md:block" />
            無許可業者の見分け方と正しい処分方法
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            「無料回収」をうたう業者の中には、<strong className="font-semibold text-slate-900">家庭の廃棄物を回収する許可を持たない業者</strong>がいます。
            当サイトでは{UPDATED}に、環境省・経済産業省・国民生活センターの注意喚起と、家電リサイクル券センターの料金表を確認しました。
            本記事では、無許可業者の見分け方、家電リサイクル法での正しい出し方、メーカー別のリサイクル料金をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">エアコンの処分の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>家庭のエアコンの回収：<strong>一般廃棄物処理業の許可か市区町村の委託が必要</strong>（古物商の許可では不可）</li>
              <li>粗大ごみ：<strong>出せない</strong>（家電リサイクル法の対象品目）</li>
              <li>正しい出し方：<strong>購入店・買い替え先のお店に引取りを依頼</strong>、または指定引取場所へ持ち込み</li>
              <li>リサイクル料金（税込）：<strong>550円または990円</strong>（主要7社）＋収集・運搬料金</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="risk" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">無料回収業者に渡す前に確認すべきこと</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">環境省は、家電の処分について次のように呼びかけています。</p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              廃棄物として家電を捨てるときは、廃棄物処理法の許可を得ていない回収業者に絶対に渡さないでください。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：環境省「家電リサイクル法」消費者向けページ（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              環境省のQ&amp;Aでは、家庭の廃棄物を回収するには市区町村の「一般廃棄物処理業許可」や委託が必要で、「産業廃棄物処理業の許可」や「古物商の許可」では回収できないと説明しています。
              産業廃棄物処理業の許可は工場や企業の廃棄物を処理するための許可、古物商の許可は中古品等の売買を行うための許可です。
              業者に許可の種類を尋ね、お住まいの市区町村の許可業者かどうかをご確認ください。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              なお、世田谷区は、有価物をリユース（再利用）目的で譲渡する場合には処理業の許可は必要ないと案内しています。まだ使えるエアコンを買取業者に売る場合と、廃棄物として処分する場合とでは扱いが異なります。
            </p>
          </section>

          <section id="trouble" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">公的機関が注意を呼びかけているトラブル</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li>
                <strong>積み込み後の高額請求</strong>：経済産業省は「はじめは「無料」と言っていたのに、荷物を積み込んだ後に「全てが無料ではない」と高額の請求をしてくる」トラブルが発生しているとしています。世田谷区も同様のトラブルを紹介しています。
              </li>
              <li>
                <strong>相談件数の増加</strong>：国民生活センターの2022年11月2日の発表では、不用品回収サービスの相談件数は2018年度1,354件、2019年度1,457件、2020年度1,788件、2021年度2,231件と増えています（消費生活センター等からの経由相談を除く）。
              </li>
              <li>
                <strong>有害物質の放出</strong>：世田谷区は、違法な回収業者がフロンガスや鉛等の有害物質を除去せず海外に売却し、輸出先で環境汚染や健康被害の事例が報告されているとしています。
              </li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              国民生活センターは、インターネットやチラシ等で広告を大々的に出している事業者が必ずしも一般廃棄物処理業の許可業者とは限らないとして注意を呼びかけています。
              トラブルにあった場合は、消費者ホットライン「188」にご相談ください。
            </p>
          </section>

          <section id="ways" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">家電リサイクル法での正しい出し方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              経済産業省と市区町村の案内をもとに、状況別の依頼先を当サイトで整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">状況</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">依頼先</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">補足</th>
                  </tr>
                </thead>
                <tbody>
                  {ways.map((r) => (
                    <tr key={r.case}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.case}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.where}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：経済産業省・家電リサイクル法第9条・世田谷区・横浜市（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              引き渡すときには家電リサイクル券の控えを受け取ります。経済産業省は、この控えを使ってお店や家電リサイクル券センターのホームページでリサイクル状況を確認できると案内しています。
              買い替えの場合は、新しいエアコンの取り付け工事と同時に取り外し・引取りを依頼できます。取り付け工事の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に掲載しています。
            </p>
          </section>

          <section id="fee" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー別のリサイクル料金</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[420px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">エアコンのリサイクル料金（税込）</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">{r.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：一般財団法人家電製品協会 家電リサイクル券センター「主要メーカー一覧」（{UPDATED}確認）。料金は改定されることがあります。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              経済産業省は「リサイクル料金はメーカー毎に、収集・運搬料金は小売業者毎に異なります」としています。依頼する前に、お店に合計額をご確認ください。
            </p>
          </section>

          <section id="freon" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコン特有の注意：フロン類の回収</h2>
            <p className="text-sm leading-7 text-slate-700">
              環境省のフロン排出抑制法FAQは、家庭用のエアコンのフロン類の回収は家電リサイクル法で義務付けられていると説明しています。
              家電リサイクル法のルートで処分すれば、冷媒のフロン類は回収されます。無許可の業者に渡すと、環境省が指摘するとおりフロンガスなどの有害物質が環境中に放出されるおそれがあります。
            </p>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="rounded-xl border border-slate-200 bg-white">
                  <summary className="cursor-pointer px-5 py-4 text-sm font-bold text-slate-800">{f.q}</summary>
                  <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="sources" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>環境省 家電リサイクル法（消費者向け）https://www.env.go.jp/recycle/kaden/tvrecycle.html</li>
              <li>環境省 廃棄物の処分に「無許可」の回収業者を利用しないでください！（Q&amp;A）https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html</li>
              <li>経済産業省 家電リサイクル法 普及啓発ページ https://www.meti.go.jp/policy/it_policy/kaden_recycle/fukyu_special/index.html</li>
              <li>国民生活センター 不用品回収サービスのトラブル（2022年11月2日公表）https://www.kokusen.go.jp/news/data/n-20221102_1.html</li>
              <li>特定家庭用機器再商品化法（家電リサイクル法）第9条 e-Gov法令検索 https://laws.e-gov.go.jp/law/410AC0000000097</li>
              <li>家電リサイクル券センター 主要メーカー一覧（リサイクル料金）https://www.rkc.aeha.or.jp/recycle_price_compact.html</li>
              <li>環境省 フロン排出抑制法 よくある質問 https://www.env.go.jp/earth/furon/faq/index.html</li>
              <li>世田谷区 粗大ごみなどの処分に違法な不用品回収業者を利用しないでください https://www.city.setagaya.lg.jp/02241/385.html</li>
              <li>世田谷区 家電4品目の処分方法 https://www.city.setagaya.lg.jp/02241/online_tetsuzuki/391.html</li>
              <li>横浜市 よくある質問（家電4品目の処分）https://www.city.yokohama.lg.jp/faq/kukyoku/shigen/shigen-gyomu/20211020133900399.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの比較" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
                { href: "/guide/subsidy/", label: "エアコンの補助金（2026年度）" },
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/repair-scam/", label: "エアコン修理の詐欺・高額請求の手口と対策" },
                { href: "/guide/2027-problem/", label: "エアコンの2027年問題とは" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-500 hover:text-sky-700 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
