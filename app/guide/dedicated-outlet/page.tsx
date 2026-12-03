import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの専用コンセントは必要か｜100V・200Vの形状4種類と延長コードを使えない理由をメーカー公式で確認【2026年12月確認】",
  description:
    "エアコンの専用コンセントについて、日立・三菱電機・東芝・シャープの公式情報とNITEの資料を確認しました。各社とも専用コンセントの使用を求め、延長コードは禁止しています。100V・200Vのコンセント形状4種類の見分け方、電気工事士の資格が必要なこと、家電量販店の工事費も掲載しています。",
  alternates: { canonical: "/guide/dedicated-outlet/" },
};

const UPDATED = "2026年12月1日";

const faqs = [
  {
    q: "エアコンに専用コンセントは必要ですか？",
    a: "必要です。日立は、内線規程に基づき「エアコンの専用回路の設置を必須」としており、三菱電機・シャープ・東芝も取扱説明書や公式ページでエアコン専用のコンセントを使うよう求めています（2026年12月1日確認）。日立は、運転開始時の電流が大きく、他の電気製品と併用するとブレーカーが作動したり出火につながったりするおそれがあると説明しています。",
  },
  {
    q: "延長コードやテーブルタップでエアコンを使ってもよいですか？",
    a: "使えません。日立は「延長コード・タップは火災や漏電の原因となりますので、絶対に使用しないでください」としています。NITE（製品評価技術基盤機構）は、エアコンは消費電力が大きいため、延長コード等と接続すると接続不良やトラッキング現象が生じて発煙・発火するおそれがあると注意を呼びかけています（2026年12月1日確認）。",
  },
  {
    q: "コンセントが100Vか200Vかはどう見分けますか？",
    a: "日立の公式FAQでは、縦の穴が2つ並ぶものが100V15A、2つの穴の一方がL字のものが100V20A、3つの穴があるものが200V15A、3つの穴の片側がL字のものが200V20Aと説明されています（2026年12月1日確認）。購入するエアコンの電源プラグの形と合わない場合は、電気工事が必要です。",
  },
  {
    q: "専用コンセントの増設やコンセントの交換は自分でできますか？",
    a: "できません。日立は「屋内の電気工事には、第二種電気工事士の資格が必要です」とし、電気工事の専門業者への相談を案内しています（2026年12月1日確認）。エアコンの購入店や取り付け業者にご相談ください。",
  },
  {
    q: "専用コンセントの工事費はいくらですか？",
    a: "当サイトが2026年11月22日に確認した家電量販店の公式料金（税込）では、同じ階の専用コンセント工事はケーズデンキ16,500円、ビックカメラ16,500円〜、コジマ13,200円（配線10mまで・2026年12月3日に訂正）で、ヨドバシカメラは見積もりです。分電盤の状況や配線の長さで変わります。",
  },
];

const outlets = [
  { type: "単相100V（15A）", plug: "平行型", shape: "縦の穴が2つ並んでいる" },
  { type: "単相100V（20A）", plug: "アイエル（IL）型", shape: "2つの穴のうち、いずれかがL字に曲がっている" },
  { type: "単相200V（15A）", plug: "タンデム型", shape: "3つの穴が開いている" },
  { type: "単相200V（20A）", plug: "エルバー型", shape: "3つの穴が開いていて、片側がL字" },
];

const makers = [
  { maker: "日立", text: "内線規程に基づき「エアコンの専用回路の設置を必須」。延長コード・タップは「絶対に使用しないでください」", src: "公式FAQ「エアコンのコンセントについて知りたいです。」" },
  { maker: "三菱電機", text: "「電源はエアコン専用を単独で使用する、延長コードは使わない、中間接続は行わない」", src: "公式ページ「ルームエアコンを安全にお使いいただくために」" },
  { maker: "東芝", text: "「エアコンは1台につき1つの『専用コンセントと専用ブレーカー』が必要」「延長コードを使用した設置は行えません」", src: "東芝ライフスタイル公式ショップ「据付商品ご購入の前に」" },
  { maker: "シャープ", text: "「必ずエアコン専用の電源コンセントを使用する。（発熱・火災の原因）」", src: "取扱説明書（AC-N22ATC ほか）" },
];

export default function DedicatedOutletPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/dedicated-outlet/" },
          { name: "エアコンの専用コンセントは必要か", href: "/guide/dedicated-outlet/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの専用コンセントは必要か
            <br className="hidden md:block" />
            100V・200Vの形状と延長コードを使えない理由
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-01">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンには<strong className="font-semibold text-slate-900">エアコン専用のコンセント（専用回路）が必要</strong>で、延長コードやテーブルタップは使えません。
            当サイトが{UPDATED}に確認したメーカー4社の公式情報は、いずれも専用コンセントの使用を求めています。
            本記事では、専用コンセントが必要な理由、100V・200Vのコンセントの見分け方、工事を依頼するときの確認点をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">専用コンセントについての公式情報の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>専用コンセント：<strong>必要</strong>（日立・三菱電機・東芝・シャープ）</li>
              <li>延長コード・タップ：<strong>使用不可</strong>（発煙・発火のおそれ：NITE）</li>
              <li>形状：<strong>100V・200Vとアンペアで4種類</strong>。プラグと合わない場合は工事が必要</li>
              <li>工事：<strong>第二種電気工事士の資格が必要</strong>（日立）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="why" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">専用コンセントが必要な理由</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              日立は、エアコンのように運転開始時の電流（始動電流）が大きい製品を他の電気製品と併用すると、過電流によりブレーカーが作動したり、出火につながったりするおそれがあると説明しています。
              そのため、内線規程に基づき「エアコンの専用回路の設置を必須」としています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              内線規程（電気設備の保安のための規程）では、10Aを超える据置型大型電気機械器具には、専用分岐回路を設けることが定められています。エアコンの多くは、この「10Aを超える据置型大型電気機械器具」に該当します。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立 公式FAQ「エアコンのコンセントについて知りたいです。」（{UPDATED}確認）</p>
          </section>

          <section id="makers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー4社の記載の比較</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">記載の内容</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">資料</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.text}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">※{UPDATED}確認。</p>
          </section>

          <section id="extension" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">延長コード・タコ足配線を使えない理由</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              NITE（独立行政法人製品評価技術基盤機構）は、エアコンの火災事故についての資料で次のように注意を呼びかけています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              エアコンは消費電力が大きいため、延長コード等と接続すると、接続不良やトラッキング現象が生じて発煙・発火するおそれがあります。
            </blockquote>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              同資料には、使用中のエアコンを接続していた延長コード付近から出火して住宅が全焼し、1人が死亡した事例が掲載されています。
              東芝も、電源コードの途中を切断して継ぎ足し接続を行うと接続箇所で発熱し、火災に至ることがあるとして「絶対に行わないでください」としています。
              電源プラグが専用コンセントに届かない場合は、延長コードを使わず、コンセントの移設や増設を電気工事として依頼します。
            </p>
          </section>

          <section id="shape" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">100V・200Vのコンセント形状の見分け方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              日立の公式FAQで説明されているコンセントとプラグの形状です。購入するエアコンのプラグの形状は、カタログや仕様表でご確認いただけます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[520px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">電圧（電流）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">プラグの形状</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">コンセントの形状</th>
                  </tr>
                </thead>
                <tbody>
                  {outlets.map((r) => (
                    <tr key={r.type}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">{r.type}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">{r.plug}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6">{r.shape}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              東芝は、専用コンセントがある場合でも、コンセントの形状・電源電圧が異なる場合は追加工事が必要と案内しています。
              買い替えで能力の大きい機種（200V機種など）にする場合は、事前に今のコンセントの形状をご確認ください。
            </p>
          </section>

          <section id="work" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">専用コンセントの工事と費用</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              日立は、コンセントの交換・増設工事は電気工事の専門業者に相談するよう案内し、「屋内の電気工事には、第二種電気工事士の資格が必要です」としています。
              家電量販店の公式料金（税込・同じ階の専用コンセント工事）は次のとおりです。
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
              <li>ケーズデンキ：16,500円</li>
              <li>ビックカメラ：16,500円〜</li>
              <li>コジマ：13,200円（配線10mまで・2026年12月3日確認）</li>
              <li>ヨドバシカメラ：見積もり</li>
            </ul>
            <p className="mt-2 text-xs leading-6 text-slate-400">※2026年11月22日に各社公式ページで確認。標準工事費・その他の追加工事費は<Link href="/cost/installation/" className="underline">エアコン取り付け費用</Link>に掲載しています。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ブレーカーがたびたび落ちる場合は、専用回路になっていない可能性もあります。症状ごとの対処は<Link href="/guide/power-not-on/" className="text-sky-700 underline">エアコンの電源が入らない場合</Link>に掲載しています。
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
              <li>日立 よくあるご質問「エアコンのコンセントについて知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-6.html</li>
              <li>三菱電機 ルームエアコンを安全にお使いいただくために https://www.mitsubishielectric.co.jp/use/seihin/aircon/index.html</li>
              <li>東芝ライフスタイル 公式ショップ 据付商品ご購入の前に https://shop.toshiba-lifestyle.com/jp/shop/pages/installation_environment.aspx</li>
              <li>シャープ ルームエアコン 取扱説明書（AC-N22ATC ほか）https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf</li>
              <li>NITE エアコンの火災事故に注意 https://www.nite.go.jp/data/000004295.pdf</li>
              <li>家電量販店の専用コンセント工事費：当サイト「エアコン取り付け費用」（2026年11月22日に各社公式ページで確認）</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/power-not-on/", label: "エアコンの電源が入らない場合" },
                { href: "/guide/fire-risk/", label: "エアコンの火災の危険" },
                { href: "/guide/vacuum-pumping/", label: "エアコンの真空引きとは" },
                { href: "/guide/online-purchase-installation/", label: "通販で買う場合の取り付け工事" },
                { href: "/guide/installation-trouble/", label: "取り付け工事のトラブルの対処" },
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
