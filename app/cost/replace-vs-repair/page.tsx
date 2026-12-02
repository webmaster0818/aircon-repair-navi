import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title: "エアコン修理と買い替え｜どちらが経済的かの判断基準",
  description: "エアコンを修理するか買い替えるかを判断する基準をご説明します。使用年数・修理費用・省エネ性能などから総合的に判断する方法を掲載しています。",
  alternates: { canonical: "/cost/replace-vs-repair/" },
};

const FactorIcons: Record<string, React.ReactNode> = {
  "使用年数": <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  "修理費用の比率": <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="9"/><text x="12" y="16" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" fontWeight="bold">¥</text></svg>,
  "省エネ性能": <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
  "部品の入手可能性": <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  "修理頻度": <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>,
};

const decisionFactors = [
  {
    factor: "使用年数",
    repair: "5年未満",
    replace: "10年以上",
    detail: "エアコンの平均寿命は約10〜15年です。使用年数が長いほど部品の劣化が進み、修理後に別の箇所が故障するおそれがあります。",
  },
  {
    factor: "修理費用の比率",
    repair: "新品価格の30%未満",
    replace: "新品価格の50%以上",
    detail: "修理費が新品購入費の50%を超える場合は、買い替えのほうが長期的に経済的となる場合が多くあります。",
  },
  {
    factor: "省エネ性能",
    repair: "5年以内のモデル",
    replace: "10年以上前のモデル",
    detail: "最新エアコンは旧モデルと比較して電気代が20〜40%安くなる場合があります。長期的な電気代の節約効果も考慮することをおすすめします。",
  },
  {
    factor: "部品の入手可能性",
    repair: "部品が入手可能",
    replace: "部品保有期間終了後",
    detail: "メーカーは製造終了後7〜9年程度で補修部品の保有を終了します。部品が入手できない場合は、修理ができなくなります。",
  },
  {
    factor: "修理頻度",
    repair: "初めて故障した",
    replace: "過去に何度も修理",
    detail: "短期間に複数回故障している場合は、耐用年数に達している可能性が高いため、買い替えの検討をおすすめします。",
  },
];

const checklist = [
  { check: "使用年数が10年以上", score: "買い替え +2点" },
  { check: "修理費が5万円以上", score: "買い替え +2点" },
  { check: "過去3年以内に修理歴あり", score: "買い替え +1点" },
  { check: "電気代が高いと感じる", score: "買い替え +1点" },
  { check: "メーカー保証期間内", score: "修理 +3点" },
  { check: "使用年数が5年未満", score: "修理 +2点" },
  { check: "修理費が2万円未満", score: "修理 +2点" },
  { check: "最新モデルへの興味なし", score: "修理 +1点" },
];

export default function ReplaceVsRepairPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "費用・比較", href: "/cost/repair-price" },
          { name: "修理と買い替え", href: "/cost/replace-vs-repair" },
        ]}
      />

      <section className="bg-[var(--color-brand)] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">修理と買い替えの判断ガイド</h1>
          <p className="text-purple-100 text-lg">修理と買い替えのどちらが適しているかを、状況別にご説明します</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
        {/* Quick Answer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
              <span></span> 修理をおすすめするケース
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5"></span> 使用年数が5年未満</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5"></span> メーカー保証期間内</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5"></span> 修理費が2〜3万円未満</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5"></span> フィルター詰まりなど軽微な不具合</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5"></span> 冬季・夏季の繁忙期で新品入手困難</li>
            </ul>
          </div>
          <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
              <span></span> 買い替えをおすすめするケース
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2"><span className="text-orange-500 mt-0.5">!</span> 使用年数が10年以上</li>
              <li className="flex items-start gap-2"><span className="text-orange-500 mt-0.5">!</span> 修理費が新品の50%以上</li>
              <li className="flex items-start gap-2"><span className="text-orange-500 mt-0.5">!</span> コンプレッサーが故障</li>
              <li className="flex items-start gap-2"><span className="text-orange-500 mt-0.5">!</span> 短期間に何度も故障</li>
              <li className="flex items-start gap-2"><span className="text-orange-500 mt-0.5">!</span> 部品保有期間終了後</li>
            </ul>
          </div>
        </div>

        {/* Decision Factors */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b-2 border-sky-500">判断基準の詳細</h2>
          <div className="space-y-6">
            {decisionFactors.map((factor) => (
              <div key={factor.factor} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  {FactorIcons[factor.factor]}
                  {factor.factor}
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="bg-green-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">修理推奨</p>
                    <p className="font-bold text-green-700 text-sm">{factor.repair}</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">買い替え推奨</p>
                    <p className="font-bold text-orange-700 text-sm">{factor.replace}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{factor.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Checklist */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">判断のためのチェックリスト</h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold">チェック項目</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">判定</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {checklist.map((item, i) => (
                  <tr key={item.check} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3 text-sm text-slate-700">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-500" />
                        {item.check}
                      </label>
                    </td>
                    <td className={`px-4 py-3 text-sm font-bold text-right ${
                      item.score.includes("買い替え") ? "text-orange-600" : "text-green-600"
                    }`}>
                      {item.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            ※修理の点数が高い場合は修理を、買い替えの点数が高い場合は買い替えをご検討ください。
          </p>
        </section>

        {/* Cost Comparison */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">10年間のコスト比較（試算例）</h2>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-slate-900 mb-3">修理して継続使用（10年落ちの機種）</h3>
                <table className="w-full text-sm">
                  <tbody className="space-y-2">
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-600">修理費用</td>
                      <td className="py-2 text-right font-bold">40,000円</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-600">年間電気代（旧機種）× 5年</td>
                      <td className="py-2 text-right font-bold">150,000円</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-600">追加修理（想定）</td>
                      <td className="py-2 text-right font-bold">30,000円</td>
                    </tr>
                    <tr className="bg-red-50">
                      <td className="py-2 font-bold text-red-700">合計（5年）</td>
                      <td className="py-2 text-right font-bold text-red-700">220,000円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-3">新品に買い替え（省エネ機種）</h3>
                <table className="w-full text-sm">
                  <tbody className="space-y-2">
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-600">新品購入費</td>
                      <td className="py-2 text-right font-bold">100,000円</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-600">年間電気代（新機種）× 5年</td>
                      <td className="py-2 text-right font-bold">100,000円</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-600">追加修理（想定）</td>
                      <td className="py-2 text-right font-bold">0円</td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="py-2 font-bold text-green-700">合計（5年）</td>
                      <td className="py-2 text-right font-bold text-green-700">200,000円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ※上記は試算の一例です。電気代・修理費用・使用環境により大きく異なります。
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">店舗・事務所の業務用エアコンの場合</h2>
          <p className="text-sm leading-7 text-gray-700">
            本ページの判断基準は家庭用ルームエアコンを想定しています。店舗・事務所の業務用エアコンは、機器代に加えて形状ごとの設置工事費がかかり、フロン排出抑制法による点検・フロン類の回収の義務もあるため、家庭用とは費用の構成が異なります。業務用エアコンの交換工事費・延長保証の一例として、<Link href="/company/aircon-jp/" className="text-sky-700 underline">エアコンJP（業務用エアコン交換）の料金・保証</Link>に公式情報を整理しています（2026年12月2日確認）。
          </p>
        </section>

        {/* CTA */}
        <div className="bg-[var(--color-brand)] rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-bold mb-3">専門業者へのご相談</h2>
          <p className="text-sky-100 text-sm mb-6">修理か買い替えかの判断に迷う場合は、専門業者の診断を受けることをおすすめします。無料で診断を行う業者も多くあります。</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ranking"
              className="ac-btn ac-btn-cta px-8 py-3"
            >
              業者ランキングを見る
            </Link>
            <Link
              href="/cost/repair-price"
              className="bg-white text-sky-700 font-bold px-8 py-3 rounded-xl hover:bg-sky-50 transition-colors"
            >
              修理費用の相場を確認
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
