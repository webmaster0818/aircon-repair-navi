import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "R22のエアコンは使い続けられるか｜2020年に国内生産全廃・使用は禁止されていない・修理が難しくなる理由を環境省とメーカー資料で確認【2026年12月確認】",
  description:
    "R22（HCFC-22）冷媒のエアコンについて、環境省・経済産業省とダイキン・日立の公式資料で確認しました。国内では2020年1月1日以降生産が全廃されたこと、使用は禁止されていないこと、修理が難しくなる理由と買い替え時の配管の扱いを整理しています。",
  alternates: { canonical: "/guide/r22/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "R22のエアコンを使い続けると法律違反になりますか？",
    a: "なりません。環境省・経済産業省のフロン排出抑制法FAQ（令和6年6月更新）は、HCFCの生産は全廃されたが、機器の使用や市中にストックされているHCFCの使用は禁止されていないと回答しています。",
  },
  {
    q: "R22のエアコンは修理できますか？",
    a: "修理できない場合が増えています。ダイキンは、R22は2020年に実質全廃となったため、冷媒の入手困難や価格高騰によりエアコンが故障しても修理が困難になる場合があるとしています。また、補修用性能部品の保有状況によっては整備・修理ができない場合もあるとしています。修理の可否と費用は、メーカーや修理業者に型番を伝えて確認してください。",
  },
  {
    q: "自分のエアコンがR22かどうかはどう確認しますか？",
    a: "室外機の銘板や取扱説明書の仕様欄に冷媒の種類が記載されています。ダイキンは、15年以上前のエアコンはHCFC（R22）冷媒が主流だったとしています。",
  },
  {
    q: "R22のエアコンから買い替えるとき、配管はそのまま使えますか？",
    a: "条件を満たせば使える場合があります。日立は、使われていた冷媒が「R22」「R410A」「R32」いずれの場合も、配管厚0.8mm（JIS規格の配管）などの条件と注意事項を守れば既設配管を再利用できるとしています。三菱電機は、圧縮機モーターの焼き付きによる故障のときや配管の肉厚が0.8mm未満のときは、配管洗浄・配管取り換え工事が必要になるとしています。",
  },
  {
    q: "R22のエアコンを処分するときの注意点はありますか？",
    a: "家庭用エアコンは家電リサイクル法の対象で、冷媒（フロン類）は回収して処理されます。自分で配管を外したり冷媒を放出したりせず、販売店や自治体が案内する方法で引き渡してください。処分の方法と費用は「エアコンの無料回収と処分費用」で整理しています。",
  },
];

const facts = [
  { item: "国内の生産", detail: "HCFC-22は2020年1月1日以降、国内での製造が全廃（環境省PRTRファクトシート）", src: "環境省" },
  { item: "使用", detail: "機器の使用や市中にストックされているHCFCの使用は禁止されていない", src: "環境省・経済産業省" },
  { item: "国際的な例外", detail: "モントリオール議定書には、2020年時点で現存する機器への補充用途に限り2029年末まで生産を認める特例がある。ただし国内は補充用途も含め2020年全廃を目標とした（通商産業省の部会中間報告・平成8年）", src: "ダイキン" },
  { item: "修理", detail: "冷媒の入手困難や価格高騰で、故障しても修理が困難になる場合がある", src: "ダイキン" },
  { item: "部品", detail: "補修用性能部品の保有状況によっては整備・修理ができない場合がある", src: "ダイキン" },
  { item: "省エネ", detail: "省エネ性が悪く、電気消費量が増える", src: "ダイキン" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function R22Page() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/r22/" },
          { name: "R22のエアコン", href: "/guide/r22/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">修理・買い替えガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            R22のエアコンは使い続けられるか
            <br className="hidden md:block" />
            修理が難しくなる理由と買い替え時の注意
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            R22（HCFC-22）冷媒のエアコンは、<strong className="font-semibold text-slate-900">今も使い続けることはできます</strong>。ただし国内では2020年1月1日以降に冷媒の生産が全廃されており、故障したときに修理が難しくなる場合があります。
            当サイトでは{UPDATED}に、環境省・経済産業省の資料と、ダイキン・日立・三菱電機の公式ページを確認し、使い続ける場合と買い替える場合の判断材料を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>国内では<strong>2020年1月1日以降、HCFC-22の製造が全廃</strong>（環境省）</li>
              <li>R22のエアコンを<strong>使うこと自体は禁止されていない</strong>（環境省・経済産業省）</li>
              <li>冷媒の入手困難・価格高騰・部品の保有状況で<strong>修理が困難になる場合がある</strong>（ダイキン）</li>
              <li>買い替え時は条件を満たせば<strong>既設配管を再利用できる</strong>（日立）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="facts" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">R22をめぐる規制と影響</h2>
            <p className="text-sm leading-7 text-slate-700">
              HCFC-22はオゾン層を破壊する物質として、モントリオール議定書にもとづき世界的に規制が進められてきました。環境省のPRTRファクトシートは、2020年1月1日以降は国内での製造が全廃され、それ以前に製造されたものは現在でも使用されていると説明しています。
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[620px]">
                <thead>
                  <tr>
                    <th className={th}>項目</th>
                    <th className={th}>公式資料の記載</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {facts.map((f) => (
                    <tr key={f.item}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{f.item}</td>
                      <td className={td}>{f.detail}</td>
                      <td className={`${td} whitespace-nowrap`}>{f.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：環境省・経済産業省・ダイキン（{UPDATED}確認・出典欄に記載）</p>
          </section>

          <section id="repair" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">使い続けるか買い替えるかの判断</h2>
            <p className="text-sm leading-7 text-slate-700">
              ダイキンは、15年以上前のエアコンはR22冷媒が主流だったとしています。同社はルームエアコンの設計上の標準使用期間を10年としており、R22の機種の多くはこの期間を過ぎています。
              ガス漏れ・コンプレッサーの故障など冷媒にかかわる修理は、冷媒の入手や費用の面で難しくなる場合があるため、故障したときは修理の見積もりと買い替えの費用を並べて比べることをおすすめします。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>修理と買い替えの比べ方：<Link href="/cost/replace-vs-repair/" className="text-sky-700 underline">修理と買い替えの比較</Link></li>
              <li>ガス補充の料金：<Link href="/cost/gas-refill/" className="text-sky-700 underline">エアコンのガス補充の料金</Link></li>
              <li>寿命の目安：<Link href="/guide/lifespan/" className="text-sky-700 underline">エアコンの寿命と買い替えの判断</Link></li>
            </ul>
          </section>

          <section id="replace" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">買い替えるときの配管と処分</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立は、使われていた冷媒が「R22」「R410A」「R32」いずれの場合も既設配管を再利用でき、配管作業の水分・異物混入管理は従来冷媒（R22）と同じレベルとしています。条件は配管厚0.8mm（JIS規格の配管）などです。
              三菱電機は、霧ヶ峰は全機種で配管の洗浄なく既設配管を再利用できるとしたうえで、圧縮機モーターの焼き付きによる故障のときや配管の肉厚が0.8mm未満のときは配管洗浄・配管取り換え工事が必要としています。
              詳しくは<Link href="/guide/pipe-reuse/" className="text-sky-700 underline">エアコンの配管は再利用できるか</Link>をご覧ください。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              取り外したエアコンは家電リサイクル法の対象です。処分の方法と費用は<Link href="/guide/free-collection/" className="text-sky-700 underline">エアコンの無料回収と処分費用</Link>、2027年度からの省エネ基準の変更は<Link href="/guide/2027-problem/" className="text-sky-700 underline">エアコンの2027年問題</Link>で整理しています。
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
              <li>環境省 PRTR ファクトシート（HCFC-22）https://www.prtr.env.go.jp/factsheet/factsheet/pdf/fc00104.pdf</li>
              <li>環境省・経済産業省「フロン排出抑制法FAQ」（令和6年6月更新）https://www.env.go.jp/earth/furon/files/faq_R06_rev.pdf</li>
              <li>ダイキン「R22冷媒(HCFC)生産終了のお知らせ」https://www.ac.daikin.co.jp/r22</li>
              <li>ダイキン「製品寿命」https://www.daikincc.com/faq/customer/web/knowledge2917.html</li>
              <li>日立「エアコンの配管は再利用できますか？」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-1.html</li>
              <li>三菱電機「エアコン買替え時のポイント」https://www.mitsubishielectric.co.jp/home/kirigamine_user/replacement/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの比較" },
                { href: "/cost/gas-refill/", label: "エアコンのガス補充の料金" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
                { href: "/guide/pipe-reuse/", label: "エアコンの配管は再利用できるか" },
                { href: "/guide/2027-problem/", label: "エアコンの2027年問題" },
                { href: "/guide/free-collection/", label: "エアコンの無料回収と処分費用" },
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
