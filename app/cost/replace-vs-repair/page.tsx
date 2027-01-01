import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title: "エアコン修理と買い替え｜どちらが経済的かの判断基準",
  description: "エアコンを修理するか買い替えるかを判断する基準をご説明します。保証期間・使用年数（平均13.4年）・部品の保有期間（10年）と、メーカー公式の修理料金の目安を掲載しています。",
  alternates: { canonical: "/cost/replace-vs-repair/" },
};

const UPDATED = "2027年1月1日";

// 数値はすべて公式で確認したもの（2027-01-01）。出典のない割合・試算を足さないこと
const factors = [
  {
    factor: "保証期間",
    detail: "メーカー保証や販売店の長期保証の期間内であれば、まず購入店に修理をご相談ください。シャープは、冷媒回路（圧縮機、熱交換器、本体配管）を5年間のメーカー保証の対象としています。日立の料金表でも、コンプレッサーは「5年保証」と記載されています。",
  },
  {
    factor: "使用年数",
    detail: "パナソニックは、多くのメーカーで壁掛け形エアコンの設計上の標準使用期間が10年に設定されていると説明しています。内閣府の消費動向調査（2026年3月調査）では、買い替えをした世帯の平均使用年数は13.4年でした。",
  },
  {
    factor: "部品の保有期間",
    detail: "パナソニックと東芝は、エアコンの補修用性能部品の保有期間を、製造の打ち切りから10年としています。この期間を過ぎると、部品がなく修理ができない場合があります。修理を申し込む際に、型番を伝えて部品の有無をご確認ください。",
  },
  {
    factor: "故障した部品",
    detail: "修理費は、交換する部品によって大きく変わります。圧縮機など冷媒回路の修理は高額になるため、買い替えの見積もりとあわせて比較することをおすすめします。",
  },
];

const costRows: [string, string, string][] = [
  ["リモコン", "14,000〜19,000円前後", "10,000〜15,000円"],
  ["室内基板", "40,000〜45,000円前後", "33,000〜36,000円"],
  ["室外基板", "40,000〜55,000円前後", "32,000〜55,000円"],
  ["室外ファンモーター", "39,000〜54,000円前後", "26,000〜31,000円"],
  ["コンプレッサー（圧縮機）", "117,000〜137,000円前後", "75,000〜126,000円"],
];

const situationRows: [string, string][] = [
  ["保証期間内", "修理（購入店またはメーカーに相談）"],
  ["製造から10年未満・軽い故障", "修理の見積もりを取る"],
  ["製造から10年未満・圧縮機など冷媒回路の故障", "修理と買い替えの両方の見積もりを比較"],
  ["製造から10年以上", "部品の有無を確認し、買い替えも検討"],
  ["部品の保有が終了している", "買い替え"],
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
          <p className="text-sky-100 text-lg">修理と買い替えのどちらが適しているかを、状況別にご説明します</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
        {/* 結論 */}
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6">
          <h2 className="font-bold text-sky-900 mb-3">判断の要点（{UPDATED}確認）</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm leading-7 text-gray-700">
            <li><strong>保証期間内は修理</strong>が基本です。購入店またはメーカーにご相談ください</li>
            <li><strong>製造から10年以上</strong>の場合は、部品がなく修理できないことがあるため、部品の有無を先にご確認ください</li>
            <li><strong>圧縮機（コンプレッサー）の故障</strong>は、メーカー公式の目安で75,000〜137,000円前後（東芝・日立）かかります。買い替えの見積もりとの比較をおすすめします</li>
          </ul>
        </div>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">状況別の判断の目安</h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold w-1/2">エアコンの状況</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">判断の目安</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {situationRows.map(([k, v], i) => (
                  <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3 text-sm text-slate-700 align-top">{k}</td>
                    <td className="px-4 py-3 text-sm font-bold text-slate-900 align-top">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">※公的な基準ではなく、下記の公式情報をもとにした当サイトの目安です。製造年は本体の表示でご確認ください。</p>
        </section>

        {/* Decision Factors */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b-2 border-sky-500">判断の前に確認する4つの項目</h2>
          <div className="space-y-4">
            {factors.map((x) => (
              <div key={x.factor} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">{x.factor}</h3>
                <p className="text-sm text-gray-700 leading-7">{x.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 費用 */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">修理と買い替えの費用の比べ方</h2>
          <p className="text-sm text-gray-700 leading-7 mb-4">メーカー2社が公表している、部品別の修理料金の目安です（技術料・部品代・出張料を含む・税込）。</p>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-3 py-3 text-left text-sm font-bold">交換する部品</th>
                  <th className="px-3 py-3 text-left text-sm font-bold">日立</th>
                  <th className="px-3 py-3 text-left text-sm font-bold">東芝</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {costRows.map(([p, h, t], i) => (
                  <tr key={p} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-3 py-3 text-sm text-slate-700 align-top">{p}</td>
                    <td className="px-3 py-3 text-sm text-slate-900 align-top">{h}</td>
                    <td className="px-3 py-3 text-sm text-slate-900 align-top">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 leading-7 mt-4">
            買い替えの総額には、本体の価格に加えて、標準工事費、既存エアコンの取り外し、リサイクル料金と収集運搬料がかかります。家電量販店4社の工事費は<Link href="/cost/installation/" className="text-sky-700 underline">エアコンの取り付け費用</Link>で比較しています。修理の見積額と、買い替えの総額を並べてご判断ください。
          </p>
          <p className="text-sm text-gray-700 leading-7 mt-2">
            電気代の差は、機種・畳数・使用時間によって変わるため、当サイトでは一律の削減額を示していません。本体の表示やカタログに記載された期間消費電力量で、現在の機種と新しい機種を比較してください。
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-sky-500">出典（{UPDATED}確認）</h2>
          <ul className="list-disc pl-5 space-y-1 text-xs leading-6 text-gray-600 break-all">
            <li>内閣府「消費動向調査」（令和8年3月調査） https://www.esri.cao.go.jp/jp/stat/shouhi/honbun202603.pdf</li>
            <li>パナソニック「補修用性能部品の保有期間」 https://panasonic.jp/support/repair/warranty.html</li>
            <li>パナソニック「エアコンの買い替え」 https://panasonic.jp/aircon/contents/replacement.html</li>
            <li>東芝「補修用性能部品の保有期間について」 https://www.toshiba-lifestyle.com/jp/support/partslimit/</li>
            <li>日立「ルームエアコン 修理料金の目安一覧」 https://www.kadenova.global/ja-jp/hitachi/support/repair/raj.html</li>
            <li>東芝「ルームエアコン 出張修理概算料金表」 https://www.toshiba-lifestyle.com/jp/support/ryokin/room_airconditioner/</li>
            <li>シャープ「エアコン 出張修理概算料金」 https://jp.sharp/support/repair_cost_air_con.html</li>
          </ul>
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
          <p className="text-sky-100 text-sm mb-6">修理か買い替えかの判断に迷う場合は、専門業者の診断を受けることをおすすめします。診断料・出張費の有無は業者によって異なるため、依頼の前にご確認ください。</p>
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
