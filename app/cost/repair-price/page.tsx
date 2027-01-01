import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title: "エアコン修理の料金相場一覧【2026年】出張費・診断料・症状別の費用の目安",
  description: "エアコン修理の費用・価格・料金相場を症状別に一覧化【2026年版】。ガス補充・水漏れ・基板交換の目安に加え、出張費・診断料の仕組みや、修理と買い替えの判断基準についてご説明します。金額は目安のため、見積もりでのご確認をおすすめします。",
  alternates: { canonical: "/cost/repair-price/" },
};

const UPDATED = "2027年1月1日";

// 金額はメーカー公式の料金表（2027-01-01 確認・税込・技術料/部品代/出張料を含む目安）。出典のない金額を足さないこと
const SRC = {
  hitachi: "https://www.kadenova.global/ja-jp/hitachi/support/repair/raj.html",
  mitsubishi: "https://www.mitsubishielectric.co.jp/ldg/repair/charge/kirigamine.html",
  sharp: "https://jp.sharp/support/repair_cost_air_con.html",
  toshiba: "https://www.toshiba-lifestyle.com/jp/support/ryokin/room_airconditioner/",
};

const costItems: { category: string; rows: [string, string, string][]; note?: string }[] = [
  {
    category: "冷えない・暖まらない（冷媒回路・ガス漏れを含む）",
    rows: [
      ["日立", "室外基板", "40,000〜55,000円前後"],
      ["日立", "コンプレッサー（5年保証）", "117,000〜137,000円前後"],
      ["三菱電機", "調整、電気部品・基板など", "17,600〜52,800円"],
      ["三菱電機", "冷媒回路（冷媒部品・圧縮機など）", "23,100〜136,400円"],
      ["シャープ", "電気回路部品・基板など", "18,000〜50,000円"],
      ["シャープ", "冷媒回路（圧縮機など・購入後5年以上）", "60,000〜98,000円"],
      ["東芝", "室外基板（室外機が動作しない場合）", "32,000〜55,000円"],
      ["東芝", "冷凍サイクル修理（溶接を伴う部品交換・冷媒充填など。室外機が途中で止まる場合）", "74,000〜126,000円"],
    ],
  },
  {
    category: "水漏れ",
    rows: [
      ["日立", "ドレンホース内の詰まり除去", "21,000〜26,000円前後"],
      ["日立", "冷却器洗浄", "51,000〜66,000円前後"],
      ["日立", "露受皿", "73,000〜88,000円前後"],
      ["三菱電機", "本体内部・ドレンホースの詰まりなど", "8,800〜26,400円"],
      ["三菱電機", "ガス漏れ・冷媒回路の故障", "26,400〜78,100円"],
      ["シャープ", "部品交換", "18,000〜50,000円"],
      ["東芝", "ドレン詰まり", "11,000〜16,000円"],
    ],
  },
  {
    category: "電源が入らない",
    rows: [
      ["日立", "室内基板（応急運転でも動かない場合）", "40,000〜45,000円前後"],
      ["三菱電機", "全く動作しない場合", "14,300〜30,800円"],
      ["シャープ", "部品交換（応急運転でも動かない場合）", "18,000〜50,000円"],
      ["東芝", "温度ヒューズ", "16,000〜19,000円"],
      ["東芝", "室内基板", "33,000〜36,000円"],
    ],
  },
  {
    category: "リモコンで操作できない",
    rows: [
      ["日立", "リモコン", "14,000〜19,000円前後"],
      ["日立", "室内受光基板", "25,000〜29,000円前後"],
      ["三菱電機", "リモコン・受光基板・室内制御基板など", "14,300〜26,400円"],
      ["シャープ", "部品交換（応急運転では動く場合）", "12,000〜21,000円"],
      ["東芝", "リモコン", "10,000〜15,000円"],
      ["東芝", "受光基板（受光ユニット）", "18,000〜25,000円"],
    ],
  },
  {
    category: "異音がする",
    rows: [
      ["日立", "室内機のポコポコ音（消音弁取り付け）", "13,000〜14,000円前後"],
      ["日立", "室内ファンモーター", "41,000〜56,000円前後"],
      ["日立", "室外ファンモーター", "39,000〜54,000円前後"],
      ["三菱電機", "室内機のポコポコ音（清掃・調整・部品追加）", "8,800〜13,200円"],
      ["シャープ", "部品交換（室内機・室外機）", "18,000〜50,000円"],
    ],
  },
];

const partRows: [string, string, string][] = [
  ["室内基板", "40,000〜45,000円前後", "33,000〜36,000円"],
  ["室外基板", "40,000〜55,000円前後", "32,000〜55,000円"],
  ["室内ファンモーター", "41,000〜56,000円前後", "24,000〜34,000円"],
  ["室外ファンモーター", "39,000〜54,000円前後", "26,000〜31,000円"],
  ["コンプレッサー（圧縮機）", "117,000〜137,000円前後", "75,000〜126,000円"],
  ["四方弁コイル", "29,000〜34,000円前後", "17,000〜24,000円"],
  ["リモコン", "14,000〜19,000円前後", "10,000〜15,000円"],
];

const Sources = () => (
  <>
    <a href={SRC.hitachi} target="_blank" rel="noopener noreferrer" className="underline">日立 修理料金の目安一覧</a>、
    <a href={SRC.mitsubishi} target="_blank" rel="noopener noreferrer" className="underline">三菱電機 修理料金の目安</a>、
    <a href={SRC.sharp} target="_blank" rel="noopener noreferrer" className="underline">シャープ 出張修理概算料金</a>、
    <a href={SRC.toshiba} target="_blank" rel="noopener noreferrer" className="underline">東芝 出張修理概算料金表</a>
  </>
);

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
          <h2 className="font-bold text-amber-900 mb-3">修理費用の目安（メーカー4社の公式料金表・{UPDATED}確認）</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2"><span>・</span> <span><strong>水漏れ（詰まりが原因の場合）</strong>：三菱電機8,800〜26,400円、東芝11,000〜16,000円、日立21,000〜26,000円前後</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span><strong>室外基板の交換</strong>：東芝32,000〜55,000円、日立40,000〜55,000円前後</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span><strong>圧縮機（コンプレッサー）の交換</strong>：東芝75,000〜126,000円、日立117,000〜137,000円前後</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span>金額は技術料・部品代・出張料を含む税込の目安です。メーカーへ直接依頼した場合の料金で、販売店や修理業者へ依頼した場合は異なります。</span></li>
            <li className="flex items-start gap-2"><span>・</span> <span><strong>出張費・診断料</strong>の額は依頼先によって異なり、無料とする業者もあります（メーカーの例：日立の出張料3,850円＝{UPDATED}確認、パナソニックの出張料4,950円＝2026年10月18日確認、ダイキンの出張点検費8,500〜25,300円＝2026年11月18日確認。いずれも税込・公式）。</span></li>
          </ul>
        </div>

        {/* Cost Tables（症状別） */}
        {costItems.map((category) => (
          <section key={category.category}>
            <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">{category.category}</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--color-brand)] text-white">
                  <tr>
                    <th className="px-3 py-3 text-left text-sm font-bold whitespace-nowrap">メーカー</th>
                    <th className="px-3 py-3 text-left text-sm font-bold">交換する部品・原因</th>
                    <th className="px-3 py-3 text-left text-sm font-bold">料金の目安（税込）</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {category.rows.map(([maker, part, price], i) => (
                    <tr key={maker + part} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-3 py-3 text-sm font-medium text-slate-800 whitespace-nowrap align-top">{maker}</td>
                      <td className="px-3 py-3 text-sm text-gray-700 align-top">{part}</td>
                      <td className="px-3 py-3 text-sm text-slate-900 font-bold align-top">{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {/* 部品別 */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">部品別の比較（日立・東芝）</h2>
          <p className="text-sm text-gray-700 leading-7 mb-4">部品ごとの料金を公表している2社を並べました。三菱電機とシャープは、症状ごとの幅で公表しています。</p>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--color-brand)] text-white">
                <tr>
                  <th className="px-3 py-3 text-left text-sm font-bold">交換する部品</th>
                  <th className="px-3 py-3 text-left text-sm font-bold">日立</th>
                  <th className="px-3 py-3 text-left text-sm font-bold">東芝</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {partRows.map(([part, h, t], i) => (
                  <tr key={part} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-3 py-3 text-sm font-medium text-slate-800 align-top">{part}</td>
                    <td className="px-3 py-3 text-sm text-gray-700 align-top">{h}</td>
                    <td className="px-3 py-3 text-sm text-gray-700 align-top">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 leading-6 mt-3">
            出典（{UPDATED}確認）：<Sources />。日立は室内機が通常設置・室外機が平地置きの金額で、天吊りや屋根置きなどは高くなります。東芝の料金表は2025年4月1日現在のものです。複数箇所の故障などでは、目安を超える場合があります。
          </p>
          <p className="text-sm text-gray-700 leading-7 mt-3">
            ガス補充だけを業者に依頼する場合の料金は<Link href="/cost/gas-refill/" className="text-sky-700 underline">ガス補充の費用</Link>、クリーニングの料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>でご説明しています。
          </p>
        </section>

        {/* 断った場合 */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">見積もりのあとに修理を断った場合の費用</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-gray-700">
            <li>日立：5,830円（診断料と出張料の合計）</li>
            <li>三菱電機：5,390円（見積診断）</li>
            <li>シャープ：9,020円（出張距離20km以内。20kmを超える場合は加算され、上限11,330円）</li>
            <li>東芝：出張費の負担があります（金額は料金表に記載がありません）</li>
          </ul>
          <p className="text-xs text-gray-500 mt-2">いずれも税込・各社の公式料金表（{UPDATED}確認）</p>
        </section>

        {/* ルーバー（主ページ: /guide/louver-not-closing/ へ誘導） */}
        <section id="louver">
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">ルーバー（風向板）が動かない・閉まらない場合の修理料金</h2>
          <p className="text-sm text-gray-700 leading-7">
            日立の公式「ルームエアコン 修理料金の目安一覧」では、「上下風向板／上下ルーバーが動かない」場合の修理料金の目安（技術料・部品代・出張料の合計・税込）を、
            ルーバーの交換が<strong>16,000円〜21,000円前後</strong>、ステップモータの交換が<strong>33,000円〜38,000円前後</strong>（いずれも室内機の通常設置の場合）と掲載しています（{UPDATED}確認）。
            見積もり後に修理をキャンセルした場合は、診断料と出張料の合計5,830円（税込）がかかると記載されています。
          </p>
          <p className="text-sm text-gray-700 leading-7 mt-2">
            停止後にルーバーが開いたままになるのは、内部クリーン運転中など故障ではない場合も多くあります。修理を依頼する前の確認手順と、パナソニックの料金の目安は
            <Link href="/guide/louver-not-closing/" className="text-sky-700 underline font-bold">エアコンのルーバーが閉まらない・動かない原因と修理料金</Link>でご説明しています。
          </p>
          <p className="text-xs text-gray-400 mt-2">出典：日立「ルームエアコン 修理料金の目安一覧」https://www.kadenova.global/ja-jp/hitachi/support/repair/raj.html（{UPDATED}確認）。点検の結果により目安を超える場合があります。</p>
        </section>

        {/* Warning */}
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 leading-relaxed">
            ※上記の費用は各メーカーが公表している目安です。実際の費用は、機種・故障の箇所・設置状況・依頼先により異なります。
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
