import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの引っ越し（移設）費用｜取り外し・取り付けの公式料金（コジマ・エディオン）とくらしのマーケットの相場、引越し会社の対応を比較【2026年12月確認】",
  description:
    "引っ越しでエアコンを移設する費用を、コジマ・エディオンの公式料金、くらしのマーケットの相場、引越し会社5社の公式ページで確認しました。取り外しは5,000〜8,800円、取り付けの相場は13,500〜17,000円が目安です。メーカーの注意点と賃貸の確認点も掲載しています。",
  alternates: { canonical: "/guide/moving-cost/" },
};

const UPDATED = "2026年12月2日";

const faqs = [
  {
    q: "引っ越しでエアコンを移設する費用はいくらですか？",
    a: "取り外しと取り付けの費用がかかります。くらしのマーケットの相場表示（2026年12月時点）は、取り外しが1台5,000〜6,000円、取り付けが1台13,500〜17,000円で、合計すると約1.9万〜2.3万円が目安です（当サイトの試算）。配管の延長やガスの補充、室外機の特殊な設置などがあると追加費用がかかります。",
  },
  {
    q: "引越し会社にエアコンの移設を頼めますか？",
    a: "サカイ引越センター・アート引越センター・日本通運・アリさんマークの引越社・ハート引越センターは、公式ページでエアコンの取り外し・取り付けを案内しています。ただし、5社とも公式ページに料金の記載はありませんでした（2026年12月2日確認）。アート引越センターは各種電気工事を専門業者に委託して行うとしています。料金は見積もりでご確認ください。",
  },
  {
    q: "古いエアコンは移設せずに買い替えたほうがよいですか？",
    a: "パナソニックは、多くのメーカーの標準使用期間が10年程度であることを挙げ、買い替えるか持ち込むか悩んだときは標準使用期間を一つの目安にするよう案内しています。三菱電機のルームエアコンの設計上の標準使用期間も10年です。移設費用と買い替え費用を比べて判断すると安心です。",
  },
  {
    q: "エアコンの移設を自分で行ってもよいですか？",
    a: "メーカーは自分で行わないよう求めています。日立は「お客様ご自身によるエアコンの据え付けや移設、取り外し、分解は行わないでください」とし、パナソニックも据付けや移設工事は販売店または専門業者に依頼するよう案内しています。取り外しの際は冷媒を回収するポンプダウンが必要です。",
  },
  {
    q: "賃貸住宅のエアコンは引っ越し先に持って行けますか？",
    a: "自分で取り付けたエアコンは持って行けます。国土交通省と日本賃貸住宅管理協会のリーフレットは、取り付けたエアコンは退去時に撤去することが必要としています。一方、UR都市機構は、賃貸物件に備え付けてあるエアコンは基本的に貸主の財産であると説明しています。",
  },
];

const removal = [
  { shop: "コジマ", std: "5,500円（地面・ベランダ・通路）", special: "6,600円（天吊・屋根・壁面）／7,700円（二段置き）", note: "再利用取り外しは＋3,080円、新規取付がない単独の取り外しは＋3,720円〜" },
  { shop: "エディオン", std: "6,600円（庭置き・ベランダ）", special: "8,800円（屋根置き・公団吊り・壁面吊り）", note: "リサイクルせずに再利用する場合は、作業開始前に担当者へ申し出" },
  { shop: "くらしのマーケット（相場表示）", std: "1台 5,000〜6,000円", special: "—", note: "2026年12月時点の表示。税込・税抜の表記なし" },
];

const movers = [
  { name: "サカイ引越センター", text: "エアコンの取り外し・取り付けなど家電の電気工事を受付", price: "記載なし" },
  { name: "アート引越センター", text: "エアコン取付・取外し工事。各種電気工事は専門業者に委託。設置状況により追加料金", price: "記載なし" },
  { name: "日本通運", text: "「お得なエアコンパック工事」（取り外し・取り付け、配管、ガス補充、電圧切替などを含む）", price: "記載なし" },
  { name: "アリさんマークの引越社", text: "2026年7月1日に一部エアコン工事の料金を改定（営業担当に問い合わせ）", price: "記載なし" },
  { name: "ハート引越センター", text: "取り外し・取り付け工事はグループ会社で受付", price: "記載なし" },
];

export default function MovingCostPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/moving-cost/" },
          { name: "エアコンの引っ越し（移設）費用", href: "/guide/moving-cost/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの引っ越し（移設）費用
            <br className="hidden md:block" />
            取り外し・取り付けの料金と頼み先の比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            引っ越しでエアコンを移設する費用は、<strong className="font-semibold text-slate-900">取り外しと取り付けを合わせて約1.9万〜2.3万円が目安</strong>です（くらしのマーケットの相場表示をもとにした当サイトの試算）。
            当サイトでは{UPDATED}に、家電量販店の公式料金、くらしのマーケットの相場表示、大手引越し会社5社の公式ページ、メーカーの注意事項を確認しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">エアコン移設費用の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>取り外し：<strong>5,000〜6,600円</strong>（標準的な設置。屋根置き・壁面などは8,800円まで）</li>
              <li>取り付け：<strong>1台13,500〜17,000円</strong>（くらしのマーケットの相場表示）</li>
              <li>引越し会社：大手5社とも<strong>対応しているが料金は公式に記載なし</strong>（見積もり）</li>
              <li>10年前後使ったエアコンは、<strong>買い替えも比較</strong>（標準使用期間10年：パナソニック・三菱電機）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="breakdown" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">移設費用の内訳</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">移設は、旧居での取り外しと新居での取り付けの2つの工事に分かれます。次の費用が加わることがあります。</p>
            <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
              <li>取り外し費用（再利用する場合は加算されることがあります）</li>
              <li>取り付け費用（標準工事）</li>
              <li>追加工事：配管の延長・交換、ガスの補充、電圧切替、室外機の特殊な設置、コンクリート壁の穴あけなど</li>
              <li>運搬：引越し会社に荷物として運んでもらうか、工事業者に運搬も依頼します</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              日本通運は、エアコン設置に伴う穴あけ（開口）・拡張工事には、法令により石綿（アスベスト）含有の事前調査が必要になると案内しています。
              追加工事の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に家電量販店4社の公式料金を掲載しています。
            </p>
          </section>

          <section id="removal" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">取り外しの料金</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">依頼先</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">標準（税込）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">特殊な設置（税込）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">補足</th>
                  </tr>
                </thead>
                <tbody>
                  {removal.map((r) => (
                    <tr key={r.shop}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.shop}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.std}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.special}</td>
                      <td className="border border-slate-300 px-3 py-2 text-xs leading-6 align-top">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：コジマ「エアコン工事ガイド」、エディオン「エアコン工事」、くらしのマーケット「エアコン取り外し」（{UPDATED}確認）。コジマ・エディオンの料金はエアコン購入時の工事ガイドに掲載されているもので、移設工事を単独で受け付けるかは記載されていません。</p>
          </section>

          <section id="install" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">取り付けの料金</h2>
            <p className="text-sm leading-7 text-slate-700">
              くらしのマーケットの相場表示は、エアコン取り付けが1台13,500〜17,000円（2026年12月時点）で、サービスの説明には引っ越し先へエアコンを移設する場合も挙げられています。
              エディオンの標準工事（税込）は、2.2〜2.8kWが18,700円、3.6〜4.0kWが19,800円、5.6〜9.0kWが24,200円です。ただし、持ち込んだエアコンの取り付けにこの料金が適用されるかは公式ページに記載がありません。
              くらしのマーケットで取り付けを頼む場合の相場表示の見方やキャンセル料は<Link href="/guide/kurashi-market-installation/" className="text-sky-700 underline">くらしのマーケットでエアコン取り付けを頼む場合</Link>に掲載しています。
            </p>
          </section>

          <section id="movers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">大手引越し会社5社の対応</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">会社</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">公式ページの記載</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">料金</th>
                  </tr>
                </thead>
                <tbody>
                  {movers.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.name}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.text}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式のオプションサービスのページ（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              引越し会社に頼むと、荷物の運搬と日程をまとめて調整できます。料金を比べたい場合は、引越しの見積もりの際にエアコン工事の内訳を出してもらい、量販店や工事業者の料金と比べると判断しやすくなります。
            </p>
          </section>

          <section id="maker" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカーが示している移設時の注意点</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>移設は販売店・専門業者に依頼</strong>：日立は移設・取り外し工事は受け付けておらず販売店や設置業者へ相談するよう案内し、自分で移設や取り外しを行わないよう求めています。三菱電機・パナソニックも同様です。</li>
              <li><strong>ポンプダウン</strong>：日立は、古いエアコンを取り外す際は必ずポンプダウンを行い、冷媒・冷凍機油を回収するよう求めています。故障でポンプダウンができない場合は、配管洗浄か新しい配管への交換が必要としています。コジマも、ポンプダウンできない故障エアコンは追加料金が発生するとしています。</li>
              <li><strong>配管の再利用</strong>：日立は、既設配管を再利用する条件として、配管厚が0.8mm（JIS規格の配管）であること、配管径が新しいエアコンと一致していることなどを挙げています。</li>
              <li><strong>部屋の広さ</strong>：パナソニックは、エアコンは畳数にあったものを選ぶ必要があるため、買い替えたほうがよい場合があるとしています。</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              取り付け後に効きが悪い場合は、真空引きやガス量に問題がある可能性があります。詳しくは<Link href="/guide/vacuum-pumping/" className="text-sky-700 underline">エアコンの真空引きとは</Link>と<Link href="/guide/installation-trouble/" className="text-sky-700 underline">取り付け工事のトラブルの対処</Link>をご覧ください。
            </p>
          </section>

          <section id="rental" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">賃貸住宅から引っ越す場合</h2>
            <p className="text-sm leading-7 text-slate-700">
              国土交通省と日本賃貸住宅管理協会のリーフレットは「エアコンを付けるには賃貸人の事前の許可を得ましょう。取り付けたエアコンは、退去時に撤去することが必要です」としています。
              国土交通省の原状回復ガイドラインでは、借主所有のエアコンの設置による壁のビス穴・跡は通常の損耗とされています。
              備え付けのエアコンは、UR都市機構が説明しているとおり基本的に貸主の財産です。持ち出してよいか分からない場合は、管理会社や大家にご確認ください。
              パナソニックも、賃貸物件の場合は大家や管理会社へ工事の確認をする必要があるとしています。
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
            <p className="mt-3 text-xs leading-6 text-slate-400">※料金は{UPDATED}時点の各社公式ページの表示です。設置状況や追加工事の有無で変わるため、正確な金額は見積もりでご確認ください。</p>
          </section>

          <section id="sources" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>コジマ エアコン工事ガイド https://www.kojima.net/ec/info/aircon-guide.html</li>
              <li>エディオン エアコン工事 https://service-info.edion.jp/service/construction/air_conditioner/</li>
              <li>くらしのマーケット エアコン取り外し https://curama.jp/aircon-removal/</li>
              <li>くらしのマーケット エアコン取り付け https://curama.jp/aircon-install/</li>
              <li>サカイ引越センター オプションサービス https://www.hikkoshi-sakai.co.jp/plan/option/index.html</li>
              <li>アート引越センター 電気工事 https://www.the0123.com/option/option/denki.html</li>
              <li>日本通運 エアコン工事 https://www.nipponexpress.com/jp/ja/site/hikkoshi/optional/airconditioner/</li>
              <li>アリさんマークの引越社 電気工事料金の改定について（2026年7月1日）https://www.2626.co.jp/</li>
              <li>ハート引越センター 電気工事 https://www.hikkoshi8100.com/service/option/electrical/</li>
              <li>日立 ルームエアコン よくあるご質問 https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post.html ／ https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-1.html</li>
              <li>三菱電機 よくあるご質問（No.3586・No.8092）https://faq01.mitsubishielectric.co.jp/faq/show/3586</li>
              <li>パナソニック 引越しのとき https://panasonic.jp/support/useful/moving.html ／ UP LIFE 引越し時の家電 https://panasonic.jp/life/housework/100031.html</li>
              <li>国土交通省・日本賃貸住宅管理協会 リーフレット「これでわかる！賃貸住宅を退去する時の原状回復のポイント」https://www.mlit.go.jp/jutakukentiku/house/content/001595124.pdf</li>
              <li>国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」https://www.mlit.go.jp/common/001016469.pdf</li>
              <li>UR都市機構 くらしのカレッジ https://www.ur-net.go.jp/chintai/college/202304/001052.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/kurashi-market-installation/", label: "くらしのマーケットでエアコン取り付け" },
                { href: "/guide/installation-time/", label: "エアコンの取り付け時間" },
                { href: "/guide/installation-license/", label: "エアコン取り付けに資格は必要か" },
                { href: "/guide/free-collection/", label: "エアコンの無料回収は大丈夫か" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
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
