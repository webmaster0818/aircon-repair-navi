import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンのカビ予防｜メーカー7社の公式FAQで確認した乾燥運転の時間・フィルター掃除・シーズンオフの手順【2026年12月確認】",
  description:
    "エアコンのカビ予防を、メーカー7社の公式FAQとNITEの資料で確認しました。冷房・除湿の後に内部を乾燥させる（日立は送風で約1時間、パナソニックは送風3〜4時間）、フィルターは2週間に1回、シーズンオフ前に半日ほど乾燥させるのが各社の共通点です。",
  alternates: { canonical: "/guide/mold-prevention/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "エアコンのカビはなぜ生えるのですか？",
    a: "冷房や除湿の運転中に室内機の中で空気が冷やされて結露し、湿気がこもるためです（三菱電機）。パナソニックは、カビが最も繁殖しやすい条件を「気温20〜30℃、湿度70%以上」とし、ホコリやダニ、汚れが栄養源になると説明しています（2026年12月3日確認）。",
  },
  {
    q: "内部クリーン機能が無いエアコンはどうすればよいですか？",
    a: "冷房運転の後に送風運転で内部を乾かします。パナソニックは送風運転を3〜4時間、日立は冷房運転後に約1時間を乾燥の目安としています。日立は、送風ボタンが無い機種では設定温度を最高温度（32℃）にして冷房運転すると送風と同じ運転になると案内しています（室温が32℃以下の場合）。",
  },
  {
    q: "内部クリーンを途中で止めてもよいですか？",
    a: "止めないことをおすすめします。ダイキンは「運転が始まったら消さないようにしましょう」、パナソニックは途中で止めると内部を十分に乾かしきれないことがあるとしています。シャープも内部清浄を最後まで運転するよう案内しています。",
  },
  {
    q: "予防の運転で、生えてしまったカビは取れますか？",
    a: "取れません。三菱電機・日立・シャープ・富士通ゼネラル・パナソニックはいずれも、内部クリーンや内部清浄は発生したカビを取り除く機能ではないと明記しています。すでにカビが生えている場合は、エアコンクリーニングを専門業者に依頼してください。",
  },
  {
    q: "市販の洗浄スプレーでカビを予防できますか？",
    a: "使わないでください。日立は「市販の洗浄スプレーは、エアコンの故障の原因となるため、使用しないでください」としています。NITEは、誤った内部洗浄で洗浄液が電気部品に付着すると、トラッキング現象で発煙・発火するおそれがあるとしています。",
  },
];

const makers = [
  {
    maker: "ダイキン",
    fn: "自動内部クリーン：冷房・除湿の停止後に毎回、約50〜100分間乾燥",
    tip: "フィルター掃除はシーズン中2週間に1回。水洗い後は十分に乾かしてから取り付ける",
  },
  {
    maker: "パナソニック",
    fn: "内部クリーン（途中で止めると乾かしきれないことがある）",
    tip: "機能が無い場合は冷房後に送風3〜4時間。秋口は暖房運転で内部を乾燥。フィルターは2週間に1度",
  },
  {
    maker: "三菱電機",
    fn: "内部クリーン（購入時は設定されていない）",
    tip: "冷房シーズン後に長期間使わないときも内部クリーンを使用。運転中は室温が約2〜3℃上がることがある",
  },
  {
    maker: "日立",
    fn: "内部クリーン：約60分間",
    tip: "送風で乾かす目安は冷房運転後 約1時間、オフシーズン前 半日ほど（約6時間程度）",
  },
  {
    maker: "シャープ",
    fn: "内部清浄：運転停止後に送風または暖房（乾燥）で内部を乾かす",
    tip: "最後まで運転し「切」にしない。季節の変わり目は手動内部清浄運転もあわせて実施",
  },
  {
    maker: "富士通ゼネラル",
    fn: "内部クリーン：冷房（除湿）停止後に熱交換器・送風ファン・送風路を乾燥",
    tip: "発生済みのカビやニオイは内部クリーンでは除去できない",
  },
  {
    maker: "東芝",
    fn: "運転停止後にエアコン内部を乾燥（Nシリーズの製品ページ）",
    tip: "夏と冬の終わりには、送風・暖房で内部を乾燥させる手動クリーニングを案内",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function MoldPreventionPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/mold-prevention/" },
          { name: "エアコンのカビ予防", href: "/guide/mold-prevention/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンのカビ予防
            <br className="hidden md:block" />
            メーカー7社が案内する乾燥運転とお手入れ
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンのカビを予防する基本は、<strong className="font-semibold text-slate-900">冷房・除湿の後に内部を乾燥させること</strong>と、<strong className="font-semibold text-slate-900">フィルターのホコリをためないこと</strong>です。
            当サイトでは{UPDATED}に、メーカー7社の公式FAQ・製品ページとNITE（製品評価技術基盤機構）の資料を確認し、各社が案内する予防の手順を1つの表に整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>冷房・除湿の後：<strong>内部クリーンを最後まで運転</strong>。機能が無ければ<strong>送風運転</strong>（日立 約1時間、パナソニック 3〜4時間）</li>
              <li>フィルター：シーズン中は<strong>2週間に1回</strong>（ダイキン・パナソニック）。洗った後は十分に乾かす</li>
              <li>シーズンオフ前：<strong>半日ほど（約6時間程度）</strong>送風で乾燥（日立）、秋口は暖房で乾燥（パナソニック）</li>
              <li>予防の運転では<strong>発生済みのカビは取れない</strong>（5社が明記）。生えたらクリーニングを依頼</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="cause" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">カビが生える条件</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機は、冷房運転や除湿運転では室内機の中で空気が冷やされて結露するため、湿気がこもりやすくカビが発生しやすい状態になると説明しています。
              パナソニックは、カビが最も繁殖しやすい条件を「気温20〜30℃、湿度70%以上となるとき」とし、ホコリやダニ、汚れが栄養源になるとしています。
              三菱電機は原因を「一定以上の温度／一定以上の湿度／汚れの蓄積」の3つに整理しており、フィルターだけを掃除していてもカビが発生することがあるとしています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              つまり予防では、<strong>湿気（結露水）を残さないこと</strong>と<strong>栄養源（ホコリ）を減らすこと</strong>の両方が必要です。
            </p>
          </section>

          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー7社の予防の案内</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の公式FAQ・製品ページの記載を、当サイトで整理しました。機能の名称や運転時間は機種によって異なるため、お使いの機種の取扱説明書もあわせてご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className={th}>メーカー</th>
                    <th className={th}>乾燥の機能</th>
                    <th className={th}>予防のためのお手入れ・使い方</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((m) => (
                    <tr key={m.maker}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{m.maker}</td>
                      <td className={td}>{m.fn}</td>
                      <td className={td}>{m.tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式FAQ・製品ページ（{UPDATED}確認・出典欄に記載）</p>
          </section>

          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">時期別の予防の手順</h2>
            <h3 className="text-lg font-bold text-slate-900 mb-2">冷房・除湿を使った後（毎回）</h3>
            <p className="text-sm leading-7 text-slate-700">
              内部クリーン（シャープは内部清浄）のある機種は、設定を「入」にして最後まで運転させます。三菱電機は購入時に設定されていないとしているため、一度設定を確認してください。
              機能の無い機種は送風運転で乾かします。日立は冷房運転後の乾燥の目安を約1時間、パナソニックは送風運転を3〜4時間としています。
              日立は、送風ボタンが無い機種では設定温度を最高温度（32℃）にして冷房運転すると送風と同じ運転になると案内しています（室温が32℃以下の場合）。
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">シーズン中（2週間に1回）</h3>
            <p className="text-sm leading-7 text-slate-700">
              ダイキン・パナソニックは、フィルター掃除を2週間に1回の目安としています。ダイキンは、水洗いした後の乾燥が不十分なまま取り付けると雑菌が繁殖し、カビや不快なニオイの原因になるとしています。
              洗い方と使える洗剤は<Link href="/guide/cleaning-detergent/" className="text-sky-700 underline">エアコン掃除に使える洗剤</Link>でご説明しています。
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">シーズンの終わり（長期間使わない前）</h3>
            <p className="text-sm leading-7 text-slate-700">
              日立はオフシーズン前の乾燥の目安を「半日ほど（約6時間程度）」の送風運転としています。パナソニックは秋口に暖房運転などで内部を乾燥させるよう、シャープは季節の変わり目に手動内部清浄運転を、三菱電機は長期間使用しないときに内部クリーンを使うよう案内しています。
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-2">久しぶりに使うとき</h3>
            <p className="text-sm leading-7 text-slate-700">
              パナソニックは、久しぶりに使うときはマスクをして窓を開けて行うよう案内しています。シーズン前の試運転の手順は<Link href="/guide/heating-smell/" className="text-sky-700 underline">エアコンの暖房が臭い原因と対処</Link>でご説明しています。
            </p>
          </section>

          <section id="limit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">予防の運転でできないこと</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機は「内部クリーンは、すでに発生しているカビを取り除く機能ではありません」、日立は「すでに発生したカビやウィルスを除去・殺菌することはできません」としています。
              シャープ・富士通ゼネラル・パナソニックも同じ趣旨を明記しており、パナソニックは設置環境や使用状況によってはカビが発生する場合があるとしています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              吹出口やルーバーの奥に黒い点が見える、運転すると臭うといった場合は、予防ではなく洗浄が必要な段階です。
              日立は内部洗浄には洗浄剤の選定や処理などに高い専門技術が必要とし、NITEは専門の知識を有する業者に依頼するよう求めています。
              料金の目安は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>、依頼の時期は<Link href="/guide/cleaning-frequency/" className="text-sky-700 underline">エアコンクリーニングの頻度</Link>をご覧ください。
              内部クリーンの運転時間・電気代の比較は<Link href="/guide/internal-clean/" className="text-sky-700 underline">エアコンの内部クリーンとは</Link>に掲載しています。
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
              <li>ダイキン「こんなお悩みありませんか？」https://www.ac.daikin.co.jp/customercenter/kuukinavi/home/modal/010</li>
              <li>ダイキン「エアコン掃除の困りごとと対処法」https://www.daikin.co.jp/air/life/laboratory/aircon-clean</li>
              <li>パナソニック「【専門家監修】エアコンのカビ対策＆掃除方法！」https://panasonic.jp/life/air/170120.html</li>
              <li>パナソニック「エアコン内部のカビ対策ガイド」https://panasonic.jp/aircon/contents/start-guide/clean-a.html</li>
              <li>三菱電機「エアコンの内部クリーンの機能と効果」https://www.mitsubishielectric.co.jp/club-me/howto/memo/2006/index.html</li>
              <li>三菱電機 くらトク「エアコンの内部クリーンってどんな役割があるの？」https://kuratoku.lcx.mitsubishielectric.co.jp/professional/detail_163/</li>
              <li>日立「エアコンの内部を乾燥したいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-29.html</li>
              <li>日立「内部クリーン運転について知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/a34.html</li>
              <li>日立「エアコンクリーニング（内部洗浄）をしたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-26.html</li>
              <li>シャープ「カビの増殖やにおいの抑制に「内部清浄」運転のおすすめ」https://jp.sharp/support/advice/air_con/care_b3.html</li>
              <li>富士通ゼネラル「内部クリーンとはどのような機能ですか？」https://origin.fujitsu-general.com/jp/support/faq/as/0030/index.html</li>
              <li>東芝ライフスタイル「清潔 Nシリーズ」https://www.toshiba-lifestyle.com/jp/air_conditioners/feature/n_series_clean/</li>
              <li>東芝ライフスタイル IoLIFE「夏と冬の終わりには、手動クリーニングがおすすめなんですね。」https://content.toshiba-lifestyle.com/jp/iolife/2735e22cdac6d1288b5c44ea3b9b333254f510db/</li>
              <li>NITE 製品安全情報マガジン Vol.454（2024年6月11日）https://www.nite.go.jp/jiko/chuikanki/mailmagazin/2024fy/vol454_240611.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/guide/smell/", label: "エアコンから変な臭いがする原因" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/hitachi-freeze-wash/", label: "日立の凍結洗浄とは" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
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
