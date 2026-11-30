import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの真空引きとは｜メーカー5社の据付説明書で確認した時間・真空度としない場合の影響【2026年11月確認】",
  description:
    "エアコン取り付けの真空引きについて、メーカー5社の据付説明書を確認しました。5社とも真空ポンプでのエアパージを指定し、時間は10〜15分以上、真空度は-0.1MPaです。空気や水分が残ると異常高圧や故障の原因になると記載されています。工事の確認点も掲載しています。",
  alternates: { canonical: "/guide/vacuum-pumping/" },
};

const UPDATED = "2026年11月30日";

const faqs = [
  {
    q: "エアコンの真空引きとは何ですか？",
    a: "室内機と室外機を配管でつないだ後に、真空ポンプで配管内の空気や水分を抜く作業です。メーカーの据付説明書では「エアパージ」と呼ばれています。ダイキンは、配管内に湿気が残ったままになると本来の性能を発揮できなかったり、故障につながったりする可能性があると説明しています（2026年11月30日確認）。",
  },
  {
    q: "真空引きは何分行えばよいですか？",
    a: "当サイトが確認した据付説明書では、三菱電機・アクア・ゼネラルが「15分以上」、日立・シャープが「10〜15分間」で、いずれも連成計が-0.1MPaになっていることを確認するよう指定しています（2026年11月30日確認）。値は機種の据付説明書に従います。",
  },
  {
    q: "真空引きをしないとどうなりますか？",
    a: "各社の据付説明書には、空気などが混入すると冷凍サイクル内が異常高圧になり、破裂・けがなどの原因になると記載されています。日立は、エアパージを正しく行わない場合は配管内に水分が混入するおそれがあり故障の原因になる、と説明しています（2026年11月30日確認）。",
  },
  {
    q: "真空ポンプを使わずに冷媒ガスで空気を押し出す方法（ガスパージ）は使えますか？",
    a: "使えません。日立の資料は、従来のフロン22によるガスパージをR410A・R32の機種で行うと冷媒不足（約150g抜け）となり、能力低下や故障の原因になるため「絶対に行わないでください」としています。また「R410A･R32機種はエアパージ用の余分な冷媒を封入しておりません」と記載しています（2026年11月30日確認）。",
  },
  {
    q: "真空引きをしたかどうかはどう確認すればよいですか？",
    a: "工事の際に、真空ポンプを使ったか、真空引きの時間と連成計の値（-0.1MPa）を確認したかを作業者に確認する方法があります。据付説明書では、真空引きの後に1〜5分（機種により異なる）そのままにして連成計の針が戻らないことを確かめる手順も指定されています。工事後に冷えが悪い場合は、取り付けた業者にご相談ください。",
  },
];

const rows = [
  {
    maker: "三菱電機",
    manual: "据付工事説明書 JG79A863H01（MSZ-JXV／R410A）",
    time: "15分以上",
    check: "約3分そのままにし、針が戻らないことを確認",
  },
  {
    maker: "日立",
    manual: "据付説明書 RAS-XJ2227S（R32）",
    time: "10〜15分間",
    check: "3〜5分そのままにし、針が戻らないことを確認",
  },
  {
    maker: "アクア",
    manual: "AXシリーズ 据付説明書（2026年・R32）",
    time: "15分以上",
    check: "2〜3分そのままにし、針が戻らないことを確認",
  },
  {
    maker: "シャープ",
    manual: "VX 工事説明書（R410A）",
    time: "10〜15分間",
    check: "1〜2分そのままにし、針が戻らないことを確認",
  },
  {
    maker: "ゼネラル",
    manual: "据付説明書 9332947182-01（R32）",
    time: "15分以上",
    check: "1〜2分そのままにし、針が戻らないことを確認",
  },
];

export default function VacuumPumpingPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/vacuum-pumping/" },
          { name: "エアコンの真空引きとは", href: "/guide/vacuum-pumping/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの真空引きとは
            <br className="hidden md:block" />
            メーカー5社の据付説明書で確認した時間と真空度
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-11-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの真空引きは、<strong className="font-semibold text-slate-900">配管をつないだ後に真空ポンプで配管内の空気と水分を抜く作業</strong>で、メーカーの据付説明書で必ず行うよう指定されています。
            空気や水分が残ると、異常高圧や故障の原因になると各社が記載しています。
            本記事では、当サイトが{UPDATED}にメーカー5社の据付説明書を確認した結果をもとに、真空引きの方法・時間・真空度と、工事の際の確認点をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">真空引きについての据付説明書の記載（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>方法：<strong>真空ポンプ方式</strong>（5社共通）。冷媒で空気を押し出すガスパージは不可（日立）</li>
              <li>時間：<strong>10〜15分間または15分以上</strong>（機種により異なる）</li>
              <li>真空度：<strong>連成計で-0.1MPa</strong>（5社共通）</li>
              <li>しない・不十分な場合：<strong>異常高圧による破裂・けが、水分の混入による故障</strong>の原因</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー5社の真空引きの指定の比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の公式サイトで公開されている据付説明書（工事説明書）の記載を、同じ項目でそろえました。真空度は5社とも連成計で-0.1MPaです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">資料（冷媒）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">真空引きの時間</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">真空後の確認</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.manual}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.time}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。値は記載の機種の据付説明書のもので、他の機種には当てはまらない場合があります。ダイキン・パナソニック・東芝の据付説明書は公式サイトで確認できなかったため、掲載していません。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              真空引きの後は、各社とも一定時間そのままにして連成計の針が戻らないこと（接続部から空気が入っていないこと）を確かめ、そのうえでガス漏れ検知器や石けん水で冷媒の漏れを検査するよう指定しています。
              日立は、針が戻る場合は「接続部の漏れが考えられる」として、接続部を確認してもう一度真空引きを行うよう記載しています。
            </p>
          </section>

          <section id="why" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">真空引きをしない・不十分な場合の影響</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>異常高圧</strong>：三菱電機・アクア・シャープ・ゼネラル・日立は、空気などが混入すると冷凍サイクル内が異常高圧になり、破裂・けがなどの原因になると記載しています</li>
              <li><strong>水分による故障</strong>：日立は「エアパージを正しく行わない場合は、配管内に水分が混入するおそれがあり、故障の原因になります」「冷凍機油に水分が混入すると劣化が促進される」としています</li>
              <li><strong>性能の低下</strong>：三菱電機は「配管内部に水・バリ・砂などが入ると、圧縮機の故障ならびに、性能低下につながります」、ダイキンは湿気が残ると本来の性能を発揮できなかったり故障につながったりする可能性があるとしています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              取り付け後すぐに冷えが悪い・止まるといった症状がある場合は、工事の不具合の可能性も含めて、取り付けた業者にご相談ください。対処の流れは<Link href="/guide/installation-trouble/" className="text-sky-700 underline">取り付け工事のトラブルの対処</Link>に掲載しています。
            </p>
          </section>

          <section id="gaspurge" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ガスパージ（冷媒による空気抜き）は行いません</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              三菱電機は「地球環境保護の観点からエアパージは必ず真空ポンプ方式でお願いします」、ゼネラルは「必ず真空ポンプ方式でエアパージしてください」と記載しています。日立の資料は、冷媒で空気を押し出す方法を禁止する理由を次のように説明しています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              従来の冷媒（フロン22）によるガスパージ方法で行いますと、フロン類（R410A･R32）冷媒は圧力が高いため冷媒不足（約150g抜け）となり（中略）能力低下や故障（詰まり等）の原因となりますので、絶対に行わないでください。
            </blockquote>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              同資料は「R410A･R32機種はエアパージ用の余分な冷媒を封入しておりません」とも記載しています。冷媒の量と充填の決まりは<Link href="/guide/gas-overcharge/" className="text-sky-700 underline">エアコンのガス入れすぎ（過充填）</Link>に掲載しています。
            </p>
          </section>

          <section id="tools" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">真空引きに使う工具の指定</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>冷媒に対応した工具</strong>：ゼネラルは「ゲージマニホールド・チャージホース・真空ポンプアダプターは、必ず冷媒R32もしくはR410A専用工具を使用してください」、シャープ（R410A機種）は「配管、フレアナット、工具はR410A専用のものを使用する」と記載しています</li>
              <li><strong>逆流防止</strong>：アクアは、ポンプ停止時にポンプ内のオイルが配管内に逆流しないよう、逆流防止機構付の真空ポンプまたは真空ポンプアダプターを付けるよう指定しています</li>
              <li><strong>真空ポンプの点検</strong>：ゼネラルは、真空ポンプの油がオイルゲージの指定線まで入っていることの確認を求めています</li>
            </ul>
          </section>

          <section id="order" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">工事を依頼するときの確認点</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              ダイキンは、同社認定の販売施工店では真空引きを必ず実施すると説明しています。工事を依頼する際は、次の点を見積もりや作業時にご確認いただくと安心です。
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li>標準工事に真空引きが含まれているか</li>
              <li>真空ポンプを使い、据付説明書の時間（10〜15分以上）行うか</li>
              <li>真空後に連成計の針が戻らないことと、ガス漏れの検査を行うか</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              家電量販店の標準工事の範囲と追加料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に、通販で購入する場合は<Link href="/guide/online-purchase-installation/" className="text-sky-700 underline">通販で買う場合の取り付け工事</Link>に掲載しています。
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
              <li>三菱電機 三菱ルームエアコン 据付工事説明書（JG79A863H01）https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IM/jg79a863h01.pdf</li>
              <li>日立 ルームエアコン据付説明書（RAS-XJ2227S）https://kadenfan.hitachi.co.jp/support/raj/item/docs/ras_xj2227s_a_sue.pdf</li>
              <li>日立 エアパージ（真空引き）の方法 http://www2.tochi.hitachi.co.jp/housing/housing%20folder/HAP_Solution_IT/room_air-con_handbook/room_air-con_handbook_011_air-pa-ji_no_houhou.pdf</li>
              <li>アクア AXシリーズ 据付説明書（2026年）https://aqua-has.com/wp-content/uploads/2026/03/2026-ax_series_setmanual.pdf</li>
              <li>シャープ ルームエアコン 工事説明書（R410A機種）https://jp.sharp/support/air_con/doc/ayc_vx_setting.pdf</li>
              <li>ゼネラル ルームエアコン 据付説明書（9332947182-01）https://www.fujitsu-general.com/jp/support/downloads/data/aircon/installation/inst-9332947182-01.pdf</li>
              <li>ダイキン エアコン交換の工事や費用について知っておきたいこと。https://www.ac.daikin.co.jp/customercenter/useful/article/9</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/installation-trouble/", label: "取り付け工事のトラブルの対処" },
                { href: "/guide/gas-overcharge/", label: "エアコンのガス入れすぎ（過充填）" },
                { href: "/cost/gas-refill/", label: "エアコンのガス補充費用" },
                { href: "/guide/online-purchase-installation/", label: "通販で買う場合の取り付け工事" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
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
