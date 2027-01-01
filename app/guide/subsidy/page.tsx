import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの補助金（2026年度）｜国のみらいエコ住宅・東京ゼロエミポイント・市区5件の金額と条件の比較【2026年11月確認】",
  description:
    "エアコンの買い替えに使える補助金を公式サイトで確認しました。国のみらいエコ住宅2026事業（断熱改修とセットの場合だけ対象）は、リフォームの申請受付を2026年12月31日に終了しました。東京ゼロエミポイントと、小山市・熊本市・京都市・品川区と、12月21日に受付を終了した福岡市の金額・条件・期間を比較しています。",
  alternates: { canonical: "/guide/subsidy/" },
};

const UPDATED = "2026年12月22日";

const faqs = [
  {
    q: "エアコンを買い替えるだけで使える国の補助金はありますか？",
    a: "当サイトが確認した範囲（2026年12月22日）では、エアコン単体の購入に使える国の補助金はありません。国土交通省の「みらいエコ住宅2026事業（リフォーム）」では、同じ居室の断熱改修とあわせて行う場合に限り高効率エアコンが補助対象（52,000円/箇所）でしたが、2026年12月31日に交付申請の受付を終了しました（2027年1月1日確認）。",
  },
  {
    q: "東京ゼロエミポイントはいつまで使えますか？",
    a: "東京ゼロエミポイントの公式サイトでは、販売期間は令和9年（2027年）3月31日までで、予算の消化状況により期日が早まる可能性があるとされています（2026年12月22日確認）。申請は登録販売店が行い、購入時にその場で値引きされる仕組みです。",
  },
  {
    q: "自治体のエアコン補助金はどこで買っても対象になりますか？",
    a: "当サイトが確認した5市区のうち、小山市・福岡市・熊本市・品川区は市内・区内の店舗での購入を条件としており、京都市は登録電器店での購入が条件です。福岡市の受付は2026年12月21日に予算到達で終了しています。ネット通販での購入を対象外と明記している自治体もあります。購入前にお住まいの自治体の要件をご確認ください。",
  },
  {
    q: "補助金の対象になるエアコンの省エネ性能の基準は？",
    a: "省エネ基準達成率100%以上を条件とする自治体が多く（福岡市・京都市・品川区・小山市）、統一省エネラベルの多段階評価（★）で基準を設ける例もあります（熊本市は★4.0以上、小山市は3.0以上）。東京ゼロエミポイントは★2.0以上と★3.0以上で金額が分かれます（2026年12月22日確認）。",
  },
  {
    q: "古いエアコンの処分について条件はありますか？",
    a: "買い替えを条件とする自治体では、家電リサイクル法にもとづく処分の証明が求められることがあります。小山市は旧機器の家電リサイクル券（排出者控え）の写しまたは引取証明書を、福岡市は家電リサイクル券のコピーを必要書類としています。品川区は既設の機器のリサイクルをともなう購入を条件としています（2026年12月22日確認）。",
  },
];

const cityRows = [
  {
    name: "栃木県小山市",
    program: "省エネ家電等購入費補助金",
    amount: "40,000円",
    cond: "省エネ性能3.0以上・達成基準率100%以上・本体価格（税抜）10万円以上・市内の販売店で購入・1世帯1回",
    period: "申請受付中 令和8年12月1日〜令和9年1月31日（購入は令和8年4月1日以降）",
  },
  {
    name: "福岡県福岡市",
    program: "省エネ家電買い換え促進事業",
    amount: "購入金額の1/3（上限3万円）",
    cond: "省エネ基準達成率100%以上・市内の実店舗等で購入・買い換えであること・令和8年6月18日以降の購入",
    period: "【受付終了】予算到達のため終了（市のページの2026年12月21日の追記）。当初の申請期間は令和8年8月3日〜令和9年1月29日",
  },
  {
    name: "熊本県熊本市",
    program: "省エネ家電製品（エアコン）導入補助金（後期）",
    amount: "20,000円／世帯",
    cond: "多段階評価点★4.0以上・市内の店舗で購入・補助対象経費10万円以上（125件の枠、12月25日正午時点で88件受付）",
    period: "申請 令和8年10月1日〜令和9年3月5日",
  },
  {
    name: "京都府京都市",
    program: "省エネ家電への買換え促進事業",
    amount: "15,000円（〜2.8kW）／20,000円（3.6kW〜）",
    cond: "省エネ基準達成率100%以上・登録電器店で購入時に値引き",
    period: "令和8年8月28日〜令和9年3月31日（先着順）",
  },
  {
    name: "東京都品川区",
    program: "しながわゼロカーボンアクション助成（令和8年度）",
    amount: "上限1万円",
    cond: "省エネ基準達成率100%以上・区内の実店舗で購入・既設機器のリサイクルをともなう購入・設置後に申請",
    period: "申請 令和8年5月25日〜令和9年3月15日（先着250件・12月22日時点「残りわずか」）",
  },
];

export default function SubsidyPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/subsidy/" },
          { name: "エアコンの補助金（2026年度）", href: "/guide/subsidy/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">買い替えガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの補助金（2026年度）
            <br className="hidden md:block" />
            国・東京都・市区5件の金額と条件の比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-22">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの買い替えに使える補助金は、<strong className="font-semibold text-slate-900">主に都道府県・市区町村の制度</strong>です。
            国の「みらいエコ住宅2026事業（リフォーム）」は、断熱改修とあわせて行う場合に限り高効率エアコンも対象でしたが、2026年12月31日に申請の受付を終了しました（2027年1月1日確認）。
            本記事では、当サイトが{UPDATED}に国・東京都・5市区の公式サイトで確認した金額・条件・期間を、同じ項目でそろえてご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">エアコンの補助金の確認結果（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>国（みらいエコ住宅2026）：<strong>2026年12月31日に申請の受付を終了</strong>（2027年1月1日確認）。高効率エアコン52,000円/箇所で、同じ居室の断熱改修が前提の制度でした</li>
              <li>東京都（東京ゼロエミポイント）：<strong>9,000円〜80,000円</strong>（容量・★・15年以上の機器からの買い替え等で変わる）。購入時に店頭で値引き</li>
              <li>市区町村：当サイトが確認した5市区で<strong>上限1万円〜4万円</strong>。このうち<strong>福岡市は12月21日に予算到達で受付を終了</strong>しています。市内・区内の店舗での購入を条件とする例が多い</li>
              <li>共通の注意：<strong>予算額や予定件数に達した時点で終了</strong>。購入前に要件の確認が必要</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="national" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">国の制度：みらいエコ住宅2026事業（リフォーム）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              住宅省エネ2026キャンペーンのうち、エアコンが対象になるのは国土交通省の「みらいエコ住宅2026事業（リフォーム）」です。公式サイトには「本事業より、補助対象製品に『高効率エアコン』が追加されました」と記載されています。<strong>リフォームの交付申請は2026年12月31日で受付を終了し、追加受付も行わない</strong>と案内されています（2027年1月1日確認）。以下は終了した制度の内容です。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>対象製品と金額</strong>：定格冷房エネルギー消費効率の区分（い）を満たし、事務局に登録された型番の高効率エアコンが52,000円/箇所。空気清浄・換気機能付きエアコンは別メニューで、容量により24,000円〜32,400円/箇所</li>
              <li><strong>前提条件</strong>：「外皮に面する開口部を有する1つの居室（トリガールーム）」で、決められた組み合わせの断熱改修を行うこと。エアコンだけの購入は対象外です</li>
              <li><strong>対象住宅</strong>：原則として平成28年12月31日以前に新築された住宅</li>
              <li><strong>申請</strong>：「一般消費者が直接申請をすることはできません」。登録事業者が申請します</li>
              <li><strong>期間</strong>：交付申請の受付は2026年12月31日で終了しました（予約は2026年11月16日まで）</li>
              <li><strong>自治体補助との併用</strong>：「国費が充当されているものを除き、併用可能」</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              同じキャンペーンの先進的窓リノベ事業（開口部の改修）と給湯省エネ事業（高効率給湯器）は、公式サイトの説明ではエアコンを対象としていません。
            </p>
          </section>

          <section id="tokyo" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">東京都：東京ゼロエミポイント</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              東京ゼロエミポイントは、公式サイトで、対象となる販売期間が令和9年（2027年）3月31日までと案内されています（予算の消化状況により早まる可能性があります）。申請は登録販売店が行い、購入時に値引きされます（「個人の方は申請できません」）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">区分</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">2.4kW未満</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">2.4〜3.6kW未満</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">3.6kW以上</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 align-top">買い替え（★2.0〜2.9 または APF5.8〜6.5）</td>
                    <td className="border border-slate-300 px-3 py-2">9,000円</td>
                    <td className="border border-slate-300 px-3 py-2">10,000円</td>
                    <td className="border border-slate-300 px-3 py-2">23,000円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 align-top">買い替え（★3.0以上 または APF6.6以上）</td>
                    <td className="border border-slate-300 px-3 py-2">15,000円</td>
                    <td className="border border-slate-300 px-3 py-2">18,000円</td>
                    <td className="border border-slate-300 px-3 py-2">23,000円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 align-top">製造から15年以上のエアコンからの買い替え（★3.0以上）</td>
                    <td className="border border-slate-300 px-3 py-2">50,000円</td>
                    <td className="border border-slate-300 px-3 py-2">60,000円</td>
                    <td className="border border-slate-300 px-3 py-2">70,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}に東京ゼロエミポイント公式サイトで確認。このほか、新規購入（★3.0以上）は10,000円、満65歳以上・障害者手帳をお持ちの方（★3.0以上）は80,000円です。都の同種の助成金等とは併用できません。予算の消化状況により期日が早まる可能性があります。
            </p>
          </section>

          <section id="city" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">市区町村のエアコン補助金：5市区の比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              当サイトが{UPDATED}に各自治体の公式サイトで確認した、2026年度のエアコン購入補助の例です。制度の有無・金額は自治体ごとに異なるため、お住まいの自治体の公式サイトもあわせてご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">自治体</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">補助額</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">主な条件</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">期間</th>
                  </tr>
                </thead>
                <tbody>
                  {cityRows.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 align-top">
                        <span className="font-semibold whitespace-nowrap">{r.name}</span>
                        <span className="block text-xs text-slate-500 mt-1">{r.program}</span>
                      </td>
                      <td className="border border-slate-300 px-3 py-2 align-top">{r.amount}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.cond}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top text-xs">{r.period}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。福岡市は受付を終了しています。ほかの4市区も、予算額や予定件数に達した時点で受付を終了します。最新の受付状況は各自治体の公式サイトでご確認ください。
            </p>
          </section>

          <section id="trend" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">5市区と東京都の条件に共通する点</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>省エネ性能</strong>：省エネ基準達成率100%以上を条件とする自治体が多く（小山市・福岡市・京都市・品川区）、熊本市は★4.0以上、東京都は★2.0以上と★3.0以上で金額を分けています</li>
              <li><strong>購入店</strong>：小山市・福岡市・熊本市・品川区は市内・区内の店舗での購入が条件です。京都市と東京都は登録店舗での購入が条件です。熊本市・品川区はネット通販などを対象外と明記しています</li>
              <li><strong>申請の時期</strong>：小山市・福岡市・熊本市・品川区は購入（設置）後に申請します。京都市と東京都は店舗が手続きし、購入時に値引きされます</li>
              <li><strong>受付の方法</strong>：予算額や予定件数に達した時点で終了します。福岡市は、申請期間の途中の12月21日に予算到達で終了しました</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              市内店舗が条件の制度では、通販で購入すると対象外になります。通販で購入する場合の工事の注意点は<Link href="/guide/online-purchase-installation/" className="text-sky-700 underline">通販で買う場合の取り付け工事</Link>に掲載しています。
            </p>
          </section>

          <section id="recycle" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">古いエアコンの処分と補助の条件</h2>
            <p className="text-sm leading-7 text-slate-700">
              買い替えを条件とする制度では、古いエアコンを家電リサイクル法にもとづいて処分したことの証明が求められます。小山市は旧機器の家電リサイクル券（排出者控え）の写しまたは引取証明書を求め、知人に譲った場合は対象外としています。福岡市は家電リサイクル券のコピーを必要書類としており、品川区は既設の機器のリサイクルをともなう購入を条件としています。東京ゼロエミポイントの15年以上の機器からの買い替えでは、それを証明する書類が別途必要です。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              修理と買い替えのどちらにするか迷っている場合は、<Link href="/cost/replace-vs-repair/" className="text-sky-700 underline">修理と買い替えの比較</Link>と<Link href="/guide/lifespan/" className="text-sky-700 underline">エアコンの寿命と買い替えの目安</Link>をご覧ください。取り付けの費用は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に掲載しています。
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
              <li>国土交通省 みらいエコ住宅2026事業（リフォーム）https://mirai-eco2026.mlit.go.jp/reform/</li>
              <li>同 補助対象・補助額 https://mirai-eco2026.mlit.go.jp/reform/point3-1.html</li>
              <li>同 申請・期間 https://mirai-eco2026.mlit.go.jp/reform/point7.html</li>
              <li>住宅省エネ2026キャンペーン https://jutaku-shoene2026.mlit.go.jp/</li>
              <li>東京ゼロエミポイント 制度概要 https://tz-points.jp/system/</li>
              <li>小山市 省エネ家電等購入費補助金 https://www.city.oyama.tochigi.jp/kurashi/sumai-hikkoshi/sumai/page011886.html</li>
              <li>福岡市 省エネ家電買い換え促進事業 https://www.city.fukuoka.lg.jp/kankyo/s-suishin/hp/syoenekaden2026.html</li>
              <li>熊本市 省エネ家電製品（エアコン）導入補助金 https://www.city.kumamoto.jp/kankyo/kiji00369554/index.html</li>
              <li>京都市 省エネ家電への買換え促進事業（報道発表資料）https://www.city.kyoto.lg.jp/kankyo/cmsfiles/contents/0000357/357107/shoene_kaden_houdou.pdf</li>
              <li>品川区 令和8年度しながわゼロカーボンアクション助成 https://www.city.shinagawa.tokyo.jp/kankyo/kankyo/1004110/1004154.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの比較" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの目安" },
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/online-purchase-installation/", label: "通販で買う場合の取り付け工事" },
                { href: "/cost/repair-price/", label: "エアコン修理費用の相場" },
                { href: "/guide/where-to-repair/", label: "エアコン修理の依頼先の選び方" },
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
