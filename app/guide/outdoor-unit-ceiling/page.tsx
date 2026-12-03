import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン室外機の天吊り（公団吊り）の工事費｜コジマ・エディオン・ソフマップの公式料金と取り外し費・修理費の差を比較【2026年12月確認】",
  description:
    "エアコン室外機の天吊り（公団吊り）の工事費を、コジマ・エディオン・ソフマップの公式料金で比較しました。設置は3.6kWまでで7,700円〜19,800円（税込）、取り外しは6,600円〜8,800円です。日立の修理料金目安による平地置きとの修理費の差も掲載しています。",
  alternates: { canonical: "/guide/outdoor-unit-ceiling/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "室外機の天吊り工事はいくらですか？",
    a: "販売店の公式料金（税込・2026年12月3日確認）では、3.6kWクラスまでの場合、コジマが13,200円（既設アンカーがあること）・部材工料込19,800円、エディオンが公団吊り設置14,300円〜（架台組立含む・高所作業費別途）、ソフマップが金具新規14,300円〜・金具再利用7,700円〜です。標準工事の料金とは別にかかります。",
  },
  {
    q: "天吊りと公団吊りは同じですか？",
    a: "どちらもベランダなどの天井から金具で室外機を吊る設置方法を指す呼び方です。エディオン・ノジマは「公団吊り」、コジマ・ソフマップは「天吊（天吊り）」と表記しています。依頼時は呼び方ではなく、天井に既設のアンカーや金具があるかどうかを伝えると見積もりが正確になります。",
  },
  {
    q: "天吊りの取り外し費用はいくらですか？",
    a: "コジマは天吊・屋根・壁面の取り外しを6,600円（地面・ベランダ・通路は5,500円）、エディオンは屋根置き・公団吊り・壁面吊りの取り外しを8,800円（庭置き・ベランダは6,600円）としています（いずれも税込）。",
  },
  {
    q: "天吊りにすると修理費は高くなりますか？",
    a: "日立の修理料金目安では、室外機が天吊り・壁掛け・屋根置きの場合、平地置きより高い料金が示されています。たとえばコンプレッサー交換は平地置き117,000円〜137,000円前後に対して174,000円〜194,000円前後、室外ファンモーターは39,000円〜54,000円前後に対して56,000円〜71,000円前後です（技術料・部品代・出張料の合計、税込）。",
  },
  {
    q: "どんな場合に天吊りができないのですか？",
    a: "コジマは天吊りの条件として既設アンカーがあることを挙げ、外機高635mmまで（大型は720mmまで）としています。エディオンは、サイズや現地環境により既設の設置台へ設置できない場合は別の設置方法を相談するとしており、ノジマも設置スペースや金具などの状況により対応できない場合があるとしています。集合住宅では管理規約も確認してください。",
  },
];

const fees = [
  {
    shop: "コジマ",
    install: "13,200円（3.6kWまで）／17,600円（3.7kW以上）※天吊は既設アンカーがあること。部材工料込は19,800円／23,100円。天吊り大型（外機高720mmまで）部材工料込23,100円",
    remove: "6,600円（天吊・屋根・壁面）。地面・ベランダ・通路は5,500円",
    note: "外機高635mmまで。壁面補強工事は別。高所作業（二段式梯子）5,500円〜",
  },
  {
    shop: "エディオン",
    install: "公団吊り設置 14,300円〜（2.2〜3.6kW）／16,500円〜（4.0〜9.0kW）",
    remove: "8,800円（屋根置き・公団吊り・壁面吊り）。庭置き・ベランダは6,600円",
    note: "架台組立含む。地上から2m以上は高所作業費（5,500円〜）が別途",
  },
  {
    shop: "ソフマップ（ビックカメラグループ）",
    install: "天吊り 金具新規14,300円〜／金具再利用7,700円〜",
    remove: "見積シミュレーターに記載なし",
    note: "平地置き・ベランダ置き以外は追加工事費が発生",
  },
];

const repair = [
  { part: "コンプレッサー（5年保証）", flat: "117,000円〜137,000円前後", hang: "174,000円〜194,000円前後" },
  { part: "四方弁（5年保証）", flat: "92,000円〜112,000円前後", hang: "149,000円〜169,000円前後" },
  { part: "室外キバン", flat: "40,000円〜55,000円前後", hang: "58,000円〜72,000円前後" },
  { part: "室外ファンモーター", flat: "39,000円〜54,000円前後", hang: "56,000円〜71,000円前後" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function OutdoorUnitCeilingPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/outdoor-unit-ceiling/" },
          { name: "室外機の天吊り（公団吊り）の工事費", href: "/guide/outdoor-unit-ceiling/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン室外機の天吊り（公団吊り）
            <br className="hidden md:block" />
            工事費・取り外し費・修理費の差
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            室外機の天吊り（公団吊り）は標準工事に含まれず、<strong className="font-semibold text-slate-900">3.6kWクラスまでで7,700円〜19,800円の追加工事費</strong>（税込・既存金具の再利用か新規かで異なる）がかかります。
            当サイトでは{UPDATED}に、コジマ・エディオン・ソフマップの公式料金表と、日立の修理料金目安・据付金具メーカーの製品情報を確認し、設置・取り外し・修理の費用を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>設置：コジマ 13,200円（既設アンカー）／部材工料込 19,800円、エディオン 14,300円〜、ソフマップ 金具新規 14,300円〜・<strong>金具再利用 7,700円〜</strong></li>
              <li>取り外し：コジマ 6,600円、エディオン 8,800円（平地・ベランダより1,100〜2,200円高い）</li>
              <li>高所作業費が別にかかる場合がある（エディオンは地上2m以上で5,500円〜）</li>
              <li>修理：日立の目安では天吊りは平地置きより<strong>約1.7万〜5.7万円高い</strong>（部品による）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="fees" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">販売店3社の天吊りの料金</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[820px]">
                <thead>
                  <tr>
                    <th className={th}>販売店</th>
                    <th className={th}>設置（税込）</th>
                    <th className={th}>取り外し（税込）</th>
                    <th className={th}>条件・別料金</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.shop}>
                      <td className={`${td} font-semibold`}>{f.shop}</td>
                      <td className={td}>{f.install}</td>
                      <td className={td}>{f.remove}</td>
                      <td className={td}>{f.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：コジマ「エアコン取付工事確認ガイド」・エディオン「エアコン工事」・ソフマップ「エアコン工事見積シミュレーター」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              3社とも、天吊り・壁面・屋根置きは同じ料金で設定しています（コジマ・ソフマップは同一行、エディオンは屋根置き・壁面吊り設置も14,300円〜）。
              ソフマップは金具を新しく付ける場合と既存の金具を再利用する場合で料金を分けており、すでに天吊りの金具がある住戸では差が6,600円あります。
              標準工事費とほかの追加工事費は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に、引っ越し時の取り外し・取り付けの料金は<Link href="/guide/moving-cost/" className="text-sky-700 underline">エアコンの引っ越し（移設）費用</Link>に掲載しています。
            </p>
          </section>

          <section id="repair" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">天吊りにすると修理費も上がる</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              日立のルームエアコン修理料金目安は、室外機の部品について「平地置き」と「天吊り/壁掛け/屋根置き」で料金を分けて掲載しています（技術料・部品代・出張料の合計、税込）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>修理内容</th>
                    <th className={th}>室外機：平地置き</th>
                    <th className={th}>室外機：天吊り/壁掛け/屋根置き</th>
                  </tr>
                </thead>
                <tbody>
                  {repair.map((r) => (
                    <tr key={r.part}>
                      <td className={`${td} font-semibold`}>{r.part}</td>
                      <td className={td}>{r.flat}</td>
                      <td className={td}>{r.hang}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立「ルームエアコン 修理料金の目安」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              差額は室外キバン・室外ファンモーターで約1.7万〜1.8万円、コンプレッサー・四方弁で約5.7万円です（当サイトで下限どうしを比較）。設置方法を選べる場合は、将来の修理費も含めて検討することをおすすめします。
              部品別の修理費は<Link href="/cost/fan-motor/" className="text-sky-700 underline">エアコンのファンモーター交換費用</Link>・<Link href="/guide/compressor-failure/" className="text-sky-700 underline">コンプレッサーの故障</Link>でご説明しています。
            </p>
          </section>

          <section id="bracket" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">天吊りの金具と条件</h2>
            <p className="text-sm leading-7 text-slate-700">
              据付部品メーカーの日晴金属は、ルームエアコン用の天井吊金具「クーラーキヤッチャー」を6型式掲載しており、いずれも使用荷重は80kgです（{UPDATED}確認）。
              代表的なC-DG3の注意書きには、天井固定用ボルト・ナットは付属しないこと、15階以下用であること、強風が予測される場所では別売品の壁固定金具を使うことが記載されています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>コジマ：天吊は既設アンカーがあること。外機高635mmまで（大型は720mmまで）</li>
              <li>エディオン：サイズや現地環境により既設設置台へ設置できない場合は、別の設置方法を相談</li>
              <li>ノジマ：公団吊りの工事は、設置スペースや金具など状況により対応できない場合がある</li>
              <li>日立の据付説明書：据え付けは重量に十分耐えるところで確実に行う（強度不足や取り付けが不完全な場合は落下によりけがの原因）</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              買い替えで室外機が大きく・重くなると、既存の金具やアンカーが使えない場合があります。見積もりの際は、新しい室外機の高さ・質量と既設の金具の状態を確認してもらってください。
              室外機の置き場所の選び方は<Link href="/guide/outdoor-unit-location/" className="text-sky-700 underline">エアコン室外機の設置場所</Link>でご説明しています。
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
              <li>コジマ「エアコン取付工事確認ガイド」https://www.kojima.net/ec/info/aircon-guide.html</li>
              <li>エディオン「エアコン工事」https://service-info.edion.jp/service/construction/air_conditioner/</li>
              <li>ソフマップ「エアコン工事見積シミュレーター」https://www.sofmap.com/ec/contents/aircon_kouji/index.html</li>
              <li>ノジマ「エアコンの取り付け工事はどのように行いますか？」https://www.nojima.co.jp/support/faq/10715/</li>
              <li>日立「ルームエアコン 修理料金の目安」https://www.kadenova.global/ja-jp/hitachi/support/repair/raj.html</li>
              <li>日立 ルームエアコン据付説明書（RAS-W22K）https://www.kadenova.global/ja-jp/hitachi/support/raj/item/docs/ras_w22k_c_sue.pdf</li>
              <li>日晴金属 クーラーキヤッチャー 天井吊製品一覧 https://www.catcher.jp/products/youto/product_bunrui_youto_id:7</li>
              <li>日晴金属 C-DG3 https://www.catcher.jp/products/code/C-DG3/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/outdoor-unit-location/", label: "エアコン室外機の設置場所" },
                { href: "/guide/moving-cost/", label: "エアコンの引っ越し（移設）費用" },
                { href: "/guide/pipe-reuse/", label: "エアコンの配管は再利用できるか" },
                { href: "/cost/fan-motor/", label: "エアコンのファンモーター交換費用" },
                { href: "/guide/compressor-failure/", label: "コンプレッサーの故障" },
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
