import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import companies from "@/data/companies.json";
import AffiliateOfficialButton from "@/app/components/AffiliateOfficialButton";
import { FelmatOfficialButton } from "@/app/components/FelmatBanner";
import { getAffiliate } from "@/lib/affiliates";
import { getFelmat } from "@/lib/felmat";

export const metadata: Metadata = {
  title: "エアコン修理を当日・即日で頼める業者｜到着目安・受付時間・キャンセル料を公式で比較【2026年12月】",
  description: "エアコン修理を当日・即日で依頼したい方向けに、到着の目安（最短5分〜60分前後の公称値）、受付時間、夜間の対応、キャンセル料を5社の公式サイトで確認して比較しました（2026年12月31日確認）。当日中に頼む手順と、「即日」の広告で多い相談例も掲載しています。",
  alternates: { canonical: "/ranking/fast/" },
};

// Sort by fastest response
const fastCompanies = [...companies]
  .sort((a, b) => {
    // 「最短N分」は分数、即日・当日は同日扱い、翌日はその次
    const getSpeed = (t: string) => {
      const m = t.match(/最短(\d+)分/);
      if (m) return parseInt(m[1]);
      if (t.includes("即日") || t.includes("当日")) return 600;
      if (t.includes("翌日")) return 1440;
      return 99999;
    };
    return getSpeed(a.responseTime) - getSpeed(b.responseTime);
  })
  .slice(0, 5);

const faqs = [
  {
    q: "エアコン修理は当日に来てもらえますか？",
    a: "受付時間内に連絡し、作業員の予定に空きがあれば可能です。当サイトが比較した5社は「最短5分」から「最短で60分前後」までの到着目安を公式サイトに掲載していますが、いずれも予定や距離、繁忙期によって変わる旨の注記があり、当日の訪問を保証するものではありません（2026年12月31日確認）。",
  },
  {
    q: "夜間でもエアコンの修理を頼めますか？",
    a: "テイクサービスは、夜間も相談すれば希望に合わせて伺うと案内しています。電気の工事屋さんは事前予約で夜間に対応しますが、屋外の作業や音の出る工事は翌日になる場合があります。DENKI110は電話の受付が22時までで、22時以降の現場到着・作業を希望した場合はキャンセル料がかかることがあります（いずれも2026年12月31日・公式サイトで確認）。",
  },
  {
    q: "メーカーの修理は当日に来てもらえますか？",
    a: "シャープは、訪問日を「サービス拠点の空き状況により、最短翌日からご指定いただけます」と案内しています（2026年12月31日確認）。当日の訪問を約束しているメーカーは、当サイトでは確認できていません。保証期間内の場合は無償修理の対象になることがあるため、急ぐ場合もメーカーまたは購入店の保証を先にご確認ください。",
  },
  {
    q: "見積もりを聞いてから断ることはできますか？",
    a: "テイクサービスとエアコントラブルセンターは施工を依頼する前のキャンセル、エアホームは作業が確定する前のキャンセルを無料としています。ただし、テイクサービスは器具の外し作業や漏電調査などに調査費用がかかり、エアホームは連絡なしのキャンセルに基本料金を請求するとしています（2026年12月31日確認）。調査費用の有無は、訪問の前に電話でご確認ください。",
  },
];

export default function FastRankingPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "業者ランキング", href: "/ranking" },
          { name: "即日対応ランキング", href: "/ranking/fast" },
        ]}
      />

      <section className="bg-[var(--color-brand)] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">PR</span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4"> 即日対応の修理業者ランキング</h1>
          <p className="text-orange-100 text-lg">急なエアコントラブルに早く対応できる上位5社です</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Emergency Tips */}
        <div className="bg-red-50 rounded-2xl p-6 border border-red-100 mb-10">
          <h2 className="text-lg font-bold text-red-900 mb-3 flex items-center gap-2">
            <span></span> 急な修理の前に確認すること
          </h2>
          <ol className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2"><span className="text-red-600 font-bold">1.</span> 最初にブレーカーとコンセントを確認します（これらが原因の場合も多くあります）</li>
            <li className="flex items-start gap-2"><span className="text-red-600 font-bold">2.</span> リモコンの電池を確認します</li>
            <li className="flex items-start gap-2"><span className="text-red-600 font-bold">3.</span> エラーコードが表示されている場合は記録します</li>
            <li className="flex items-start gap-2"><span className="text-red-600 font-bold">4.</span> 焦げ臭い場合は使用を中止し、ブレーカーを切ります</li>
            <li className="flex items-start gap-2"><span className="text-red-600 font-bold">5.</span> 機種名（型番）を確認しておくと、手配が円滑になります</li>
          </ol>
        </div>

        {/* 結論と公式の到着目安（2026-11-27 追加） */}
        <section className="bg-white rounded-2xl p-6 border border-gray-200 mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3">結論：当日の訪問は「受付時間内に電話して、空きがあれば」可能です</h2>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">
            当サイトが下表の5社の公式サイトを確認したところ、到着の目安は「最短5分」から「60分前後」まで公称されています。ただし、公式サイトには「スケジュールや距離により時間が変動する」「夜間・繁忙期は素早い対応ができない場合がある」といった注記があり、当日の訪問を保証する記載ではありません。部品の取り寄せが必要な故障は、当日に訪問できても修理の完了が後日になることがあります（目安は<Link href="/guide/repair-days" className="text-sky-600 underline">修理にかかる日数</Link>をご覧ください）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-100 text-left">
                  <th className="border border-gray-200 p-2">業者</th>
                  <th className="border border-gray-200 p-2">公式に記載の到着目安</th>
                  <th className="border border-gray-200 p-2">電話の受付時間（公式）</th>
                  <th className="border border-gray-200 p-2">公式の注記</th>
                  <th className="border border-gray-200 p-2">確認日</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 p-2"><Link href="/company/take-service" className="text-sky-600 underline">テイクサービス</Link></td>
                  <td className="border border-gray-200 p-2">最短5分（FAQ「どの位で到着しますか？」の回答）</td>
                  <td className="border border-gray-200 p-2">24時間365日対応可能（バナーの表記）</td>
                  <td className="border border-gray-200 p-2">夜間・繁忙期は他の業者を紹介する場合あり</td>
                  <td className="border border-gray-200 p-2">2026年12月31日</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 p-2"><Link href="/company/airhome-support" className="text-sky-600 underline">エアホーム</Link></td>
                  <td className="border border-gray-200 p-2">最短10分で現場急行・場合によって即日対応も可能</td>
                  <td className="border border-gray-200 p-2">24時間365日受付</td>
                  <td className="border border-gray-200 p-2">一部地域は案内まで時間がかかる場合あり（対応は8都府県）</td>
                  <td className="border border-gray-200 p-2">2026年12月31日（公式の画像内の表記）</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 p-2"><Link href="/company/denki-koujiya" className="text-sky-600 underline">電気の工事屋さん</Link></td>
                  <td className="border border-gray-200 p-2">都合が合えば最短30分</td>
                  <td className="border border-gray-200 p-2">10:00〜19:00・年中無休</td>
                  <td className="border border-gray-200 p-2">工事などは翌日となる場合あり</td>
                  <td className="border border-gray-200 p-2">2026年12月31日</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 p-2"><Link href="/company/aircon-trouble-center" className="text-sky-600 underline">エアコントラブルセンター</Link></td>
                  <td className="border border-gray-200 p-2">電話の後30分以内に対応・1時間以内に現場へ向かう</td>
                  <td className="border border-gray-200 p-2">365日。時間は「24時間」と「夜23時まで」の2通りの記載があり、深夜は要確認</td>
                  <td className="border border-gray-200 p-2">加盟スタッフのスケジュールや遠方の場合は時間が変動</td>
                  <td className="border border-gray-200 p-2">2026年12月31日</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 p-2"><Link href="/company/denki110" className="text-sky-600 underline">DENKI110</Link></td>
                  <td className="border border-gray-200 p-2">電話は即日対応・到着時間は電話で案内（FAQでは最短60分前後）</td>
                  <td className="border border-gray-200 p-2">9:00〜22:00・年中無休（メールは24時間）</td>
                  <td className="border border-gray-200 p-2">現場対応はスケジュールにより別日の場合あり・交通状況で到着が前後</td>
                  <td className="border border-gray-200 p-2">2026年12月31日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">出典：各社公式サイト（aircon.assist-life-service.com／airhomesupport.com／denki-koji.work／aircon-troubleone.com／denki110.net）。到着目安はいずれも各社の公称値で、当サイトが実測したものではありません。</p>

          <h3 className="text-lg font-bold text-slate-900 mt-8 mb-3">夜間の対応と、断った場合の費用</h3>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">
            急いで依頼すると、費用の条件を確認しないまま訪問を頼みがちです。同じ5社について、夜間の対応とキャンセル時の費用を公式サイトで確認しました（2026年12月31日確認）。
          </p>
          <div className="space-y-3">
            {[
              ["テイクサービス", "相談すれば希望に合わせて訪問。対応できない場合は他の業者を紹介", "施工を依頼する前は無料。器具の外し作業・通電チェック・漏電調査などは調査費用がかかる"],
              ["エアホーム", "夜間の作業についての記載なし。申込フォームで選べる訪問時間帯は9〜21時", "作業が確定する前は無料。連絡なしのキャンセルは基本料金を請求。調査費用がかかる場合は事前に説明"],
              ["電気の工事屋さん", "事前予約で対応。屋外の作業や音の出る工事は翌日になる場合あり", "見積もりの結果で断っても構わないと案内（費用の記載はなし。2026年12月30日確認）"],
              ["エアコントラブルセンター", "夜間の作業についての記載なし", "施工を依頼する前は無料。出張料・見積もり料も無料"],
              ["DENKI110", "電話の受付は22時まで。22時以降の到着・作業を希望する場合は、費用の条件が変わることがある", "基本は無料。遠方への出張や、22時以降の到着・作業を希望した場合は、事前の了承のうえでキャンセル料がかかることがある"],
            ].map(([name, night, cancel]) => (
              <div key={name} className="rounded-xl border border-gray-200 p-4 text-sm leading-relaxed text-slate-700">
                <p className="font-bold text-slate-900 mb-1">{name}</p>
                <p><span className="font-semibold">夜間：</span>{night}</p>
                <p><span className="font-semibold">断った場合：</span>{cancel}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 国民生活センターの注意喚起（2026-12-31 追加） */}
        <section className="bg-amber-50 rounded-2xl p-6 border border-amber-200 mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-3">「即日対応」の広告から依頼する前に確認すること</h2>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            国民生活センターは2026年6月3日、ネット広告で「安い」「即日対応」をうたう業者に依頼したものの直らなかった、という相談について注意を呼びかけています。エアコン修理の相談は、2021年度の451件から2025年度は1,251件に増えました。事例には、修理後に動作を確認せず帰った、見積額の提示がないまま作業が始まった、修理後に連絡が取れなくなった、というものがあります。
          </p>
          <ul className="space-y-1 text-sm text-slate-700 leading-relaxed">
            <li>・作業の前に、故障の原因・修理の内容・総額の説明を受けます</li>
            <li>・業者が帰る前に、エアコンが直ったことを一緒に確認します</li>
            <li>・請求額や作業内容に納得できない場合は、その場で支払わずに説明を求めます</li>
            <li>・不安な場合は、消費者ホットライン「188」に相談します</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">出典：<a href="https://www.kokusen.go.jp/news/data/n-20260603_1.html" target="_blank" rel="noopener noreferrer" className="text-sky-600 underline">国民生活センター「エアコン修理のトラブルに注意！」</a>（2026年6月3日公表・2026年12月31日確認）</p>
        </section>

        {/* Ranking */}
        <div className="space-y-6">
          {fastCompanies.map((c, index) => (
            <div key={c.slug} className="bg-white rounded-2xl shadow-sm border-2 border-gray-100 overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-3 bg-orange-50">
                <span className="text-xl font-black text-orange-600">#{index + 1}</span>
                <h2 className="text-lg font-bold text-slate-900">{c.name}</h2>
                <span className="ml-auto font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full text-sm">
                   {c.responseTime}
                </span>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4">{c.tagline}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {c.features.map((f) => (
                    <span key={f} className="text-xs border border-[var(--color-line-strong)] text-[var(--color-brand)] px-2 py-1 rounded">{f}</span>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center bg-sky-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">費用の目安</p>
                    <p className="font-bold text-sky-700 text-sm">{c.avgCost}</p>
                  </div>
                  <div className="text-center bg-green-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">対応エリア</p>
                    <p className="font-bold text-green-700 text-sm">{c.coverage}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link
                    href={`/company/${c.slug}`}
                    className="ac-btn ac-btn-outline flex-1 text-sm py-2.5"
                  >
                    詳細を見る
                  </Link>
                  {getAffiliate(c.slug) ? (
                    <AffiliateOfficialButton
                      slug={c.slug}
                      label="公式サイトで相談する（PR）"
                      className="ac-btn ac-btn-cta flex-1 text-sm py-2.5"
                    />
                  ) : getFelmat(c.slug) ? (
                    <FelmatOfficialButton
                      slug={c.slug}
                      label="公式サイトで相談する（PR）"
                      className="ac-btn ac-btn-cta flex-1 text-sm py-2.5"
                    />
                  ) : (
                    <a
                      href={c.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="ac-btn ac-btn-cta flex-1 text-sm py-2.5"
                    >
                      公式サイトで相談する（PR）
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 bg-[var(--color-brand)] rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-bold mb-3">エアコンの修理をお急ぎの方へ</h2>
          <p className="text-orange-100 text-sm mb-6">24時間365日受付の業者に相談できます。最短で即日の修理に対応する業者もあります。</p>
          <Link
            href="/ranking"
            className="inline-block bg-white text-orange-600 font-bold px-8 py-4 rounded-xl text-lg hover:bg-orange-50 transition-colors"
          >
            全25社のランキングを見る
          </Link>
        </div>
        {/* 今日直すための実用ガイド（2026-07-04追加） */}
        <section className="mt-12 space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-3">当日中に修理を依頼するための4つの手順</h2>
            <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
              <li><strong>朝一番（受付開始直後）に電話する</strong>：即日の訪問枠は先着順で埋まるためです。24時間受付の業者であれば、深夜〜早朝の予約も有効です。</li>
              <li><strong>症状・機種情報を先にまとめる</strong>：室内機のメーカー名と型番（前面パネル下部などのシール）、症状（冷えない/水漏れ/異音/エラーコード）、設置年をメモしてから電話すると、手配が円滑に進みます。</li>
              <li><strong>複数社に同時に問い合わせる</strong>：繁忙期は、1社目で「明日以降」と案内される場合があります。24時間受付の複数の業者に問い合わせ、早く訪問できる業者に依頼することをおすすめします。</li>
              <li><strong>集合住宅の場合は管理会社にも連絡します</strong>：賃貸物件では、修理費の負担者（貸主負担の場合があります）を事前に確認すると、トラブルを防げます。</li>
            </ol>
          </div>
          <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
            <h2 className="text-xl font-bold text-orange-900 mb-3">業者の到着までの応急対処（安全を最優先してください）</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>・電源プラグを抜き差しして再起動します（リセットで解消する一時的な不具合もあります）</li>
              <li>・フィルターの目詰まりを確認・清掃し、室外機の周りの物を移動します（吸排気の確保のためです）</li>
              <li>・冬に暖房が止まった場合は、霜取り運転の可能性があります。運転ランプの表示を確認し、しばらく待っても戻らないときに連絡してください（<Link href="/guide/heating-not-working/" className="text-sky-600 underline">暖房が効かないときの見分け方</Link>）</li>
              <li>・冷房が効かない間は、カーテンで直射日光を遮る、扇風機を併用する、水分を補給するなど、熱中症対策を最優先してください</li>
              <li>・<strong>焦げ臭い・煙・火花がある場合は使用を中止</strong>し、プラグを抜いて業者に連絡してください（火災のおそれがあるためです）</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">※分解を伴う作業や冷媒ガスの処置には専用の工具と技術が要ります。無理をせず、業者にご依頼ください。症状別の詳しい対処は<Link href="/symptom" className="text-sky-600 underline font-bold">症状から探す</Link>をご覧ください。</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-3">当日・即日のエアコン修理についてよくある質問</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Q. {f.q}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
      </div>
    </>
  );
}
