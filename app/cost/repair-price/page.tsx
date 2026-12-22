import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title: "エアコン修理の料金相場一覧【2026年】出張費・診断料・症状別の費用の目安",
  description: "エアコン修理の費用・価格・料金相場を症状別に一覧化【2026年版】。ガス補充・水漏れ・基板交換の目安に加え、出張費・診断料の仕組みや、修理と買い替えの判断基準についてご説明します。金額は目安のため、見積もりでのご確認をおすすめします。",
  alternates: { canonical: "/cost/repair-price/" },
};

const costItems = [
  {
    category: "ガス・冷媒系",
    items: [
      { name: "冷媒ガス補充（R32）", min: 20000, max: 40000, note: "補充量により変動" },
      { name: "冷媒ガス補充（R22）", min: 30000, max: 60000, note: "旧式冷媒のため高額" },
      { name: "ガス漏れ修理+補充", min: 35000, max: 80000, note: "漏れ箇所の修理費用を含む" },
    ],
  },
  {
    category: "水漏れ・排水系",
    items: [
      { name: "ドレンホース詰まり除去", min: 3000, max: 8000, note: "簡易作業" },
      { name: "ドレンパン清掃", min: 8000, max: 20000, note: "分解清掃が必要" },
      { name: "ドレンパン交換", min: 15000, max: 35000, note: "部品代込み" },
    ],
  },
  {
    category: "電気・基板系",
    items: [
      { name: "基板（室内機）交換", min: 30000, max: 80000, note: "機種により大きく異なります" },
      { name: "基板（室外機）交換", min: 40000, max: 100000, note: "高額になる場合が多くあります" },
      { name: "センサー交換", min: 8000, max: 20000, note: "比較的安価" },
    ],
  },
  {
    category: "機械系",
    items: [
      { name: "ファンモーター交換", min: 15000, max: 40000, note: "室内機・室外機で異なる" },
      { name: "コンプレッサー交換", min: 80000, max: 200000, note: "最高額の修理" },
      { name: "膨張弁交換", min: 20000, max: 50000, note: "冷媒回路の修理" },
    ],
  },
  {
    category: "その他",
    items: [
      { name: "リモコン交換（純正）", min: 5000, max: 15000, note: "メーカー純正品" },
      { name: "リモコン交換（汎用）", min: 2000, max: 5000, note: "互換品" },
      { name: "エアコンクリーニング", min: 8000, max: 20000, note: "壁掛けタイプ" },
      { name: "出張費・診断料", min: 3000, max: 8000, note: "修理費用に含まれる場合あり" },
    ],
  },
];

export default function RepairPricePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "費用・比較", href: "/cost/repair-price" },
          { name: "修理費用の相場", href: "/cost/repair-price" },
        ]}
      />

      <section className="bg-[var(--color-brand)] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">エアコン修理費用の相場</h1>
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 my-5 text-sm text-slate-700">
          <p className="font-bold mb-1">当サイトでは、掲載各社の料金を各社の公式サイトで確認しています（2026年10月17日確認）</p>
          <p>本ページの費用の目安に加え、<Link href="/cost/price-index/" className="text-sky-600 underline font-bold">料金インデックス【2026年10月調査】</Link>にて、各社の出張費・見積もり無料の有無・公式サイト掲載の金額を一覧にしています。各項目には確認日を記載しています。</p>
        </div>
          <p className="text-sky-100 text-lg">症状・修理内容別の費用の目安をご説明します</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        {/* Summary */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h2 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
            <span></span> 修理費用の基本的な仕組み
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2"><span>・</span> <span><strong>出張費</strong>＋<strong>診断料（点検費）</strong>＋<strong>修理費</strong>が基本的な構成です。出張費・診断料の額は依頼先によって異なり、無料とする業者もあります（メーカーの例：パナソニックの出張料4,950円＝2026年10月18日確認、ダイキンの出張点検費8,500〜25,300円＝2026年11月18日確認。いずれも税込・公式）。</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span>業者によっては、診断料・出張費を修理費に含める場合があります。</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span>夏場（7〜9月）は繁忙期のため、料金が高くなる場合があります。</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span>見積もりは複数社から取ることをおすすめします。</span></li>
          </ul>
        </div>

        {/* Cost Tables */}
        {costItems.map((category) => (
          <section key={category.category}>
            <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">{category.category}</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead className="bg-[var(--color-brand)] text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-bold">修理内容</th>
                    <th className="px-4 py-3 text-center text-sm font-bold">下限の目安</th>
                    <th className="px-4 py-3 text-center text-sm font-bold">上限の目安</th>
                    <th className="px-4 py-3 text-left text-sm font-bold hidden md:table-cell">備考</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {category.items.map((item, i) => (
                    <tr key={item.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 text-sm font-medium text-slate-800">{item.name}</td>
                      <td className="px-4 py-3 text-sm text-center text-green-700 font-bold">
                        {item.min.toLocaleString()}円〜
                      </td>
                      <td className="px-4 py-3 text-sm text-center text-red-600 font-bold">
                        〜{item.max.toLocaleString()}円
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500 hidden md:table-cell">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {/* ルーバー（主ページ: /guide/louver-not-closing/ へ誘導） */}
        <section id="louver">
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">ルーバー（風向板）が動かない・閉まらない場合の修理料金</h2>
          <p className="text-sm text-gray-700 leading-7">
            日立の公式「ルームエアコン 修理料金の目安一覧」では、「上下風向板／上下ルーバーが動かない」場合の修理料金の目安（技術料・部品代・出張料の合計・税込）を、
            ルーバーの交換が<strong>16,000円〜21,000円前後</strong>、ステップモータの交換が<strong>33,000円〜38,000円前後</strong>（いずれも室内機の通常設置の場合）と掲載しています（2026年12月1日確認）。
            見積もり後に修理をキャンセルした場合は、診断料と出張料の合計5,830円（税込）がかかると記載されています。
          </p>
          <p className="text-sm text-gray-700 leading-7 mt-2">
            停止後にルーバーが開いたままになるのは、内部クリーン運転中など故障ではない場合も多くあります。修理を依頼する前の確認手順と、パナソニックの料金の目安は
            <Link href="/guide/louver-not-closing/" className="text-sky-700 underline font-bold">エアコンのルーバーが閉まらない・動かない原因と修理料金</Link>でご説明しています。
          </p>
          <p className="text-xs text-gray-400 mt-2">出典：日立「ルームエアコン 修理料金の目安一覧」https://kadenfan.hitachi.co.jp/support/repair/raj.html（2026年12月1日確認）。点検の結果により目安を超える場合があります。</p>
        </section>

        {/* Warning */}
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 leading-relaxed">
            ※上記の費用は参考としての目安です。実際の費用は、機種・使用年数・地域・業者により大きく異なります。
            ご依頼前に無料見積もりを取得し、複数社を比較されることをおすすめします。
          </p>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            落雷や台風など外からの原因で故障した場合は、火災保険の補償を受けられることがあります。
            <Link href="/guide/fire-insurance/" className="text-sky-700 underline">エアコン修理に火災保険は使えるか</Link>
            で、原因別の補償と必要書類をご確認ください。
          </p>
        </div>

        {/* CTA */}
        <div className="bg-[var(--color-brand)] rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-bold mb-3">無料見積もりによる実際の費用の確認</h2>
          <p className="text-sky-100 text-sm mb-6">出張費・点検費・作業費は業者ごとに異なります。作業前に総額の見積もりを書面で受け取り、複数社で比較されることをおすすめします。</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ranking"
              className="ac-btn ac-btn-cta px-8 py-3"
            >
              業者ランキングを見る
            </Link>
            <Link
              href="/cost/replace-vs-repair"
              className="bg-white text-sky-700 font-bold px-8 py-3 rounded-xl hover:bg-sky-50 transition-colors"
            >
              修理か買い替えかの判断ガイド
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
