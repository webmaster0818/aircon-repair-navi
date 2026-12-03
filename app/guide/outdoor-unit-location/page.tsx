import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン室外機の設置場所｜メーカー公式の必要スペース（2方向以上開放）・避ける場所・日除けと雪の対策を確認【2026年12月確認】",
  description:
    "エアコン室外機の設置場所を、日立・三菱電機・シャープ・富士通ゼネラル・ダイキンの公式資料で確認しました。周囲の2方向以上を開放する、狭いと冷暖房能力が10%程度悪化する場合がある、ベランダの手すりに寄せないなど、選び方と避ける場所を整理しています。",
  alternates: { canonical: "/guide/outdoor-unit-location/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "室外機の周りはどのくらい空ければよいですか？",
    a: "機種によって異なります。日立は前・後・左・右・上・下のうち2方向以上開放できる場所に設置するよう求め、機種によっては3方向開放が必要としています。富士通ゼネラルは、やむをえず障害物がある場所に据え付ける場合の例として、左側面100mm以上・背面100mm以上・右側面250mm以上・正面300mm以上を挙げています（AO-ZN715S2・2026年12月3日確認）。正確な寸法は、お使いの機種の据付説明書でご確認ください。",
  },
  {
    q: "室外機の周りが狭いとどうなりますか？",
    a: "室外機から出た風が再び吸い込まれる「ショートサイクル」が起き、効率が下がることがあります。三菱電機は風通しが悪くショートサイクルが起きやすい場合、冷暖房能力および消費電力が10％程度悪化する場合があるとしています。富士通ゼネラルも、障害物がある場合は冷暖房能力および入力が10%程度悪化する場合があるとしています。",
  },
  {
    q: "室外機に日除けやカバーを付けると省エネになりますか？",
    a: "日立は、室外機の放熱を妨げないよう注意したうえで日除けなどで遮熱すると、運転効率の低下を軽減できるとしています。すだれ・よしず・日除けシェードは室外機からやや離して設置するよう案内しています。ダイキンは、室外機用カバーなどは放熱をさまたげて余分な電気を使用することになるとしています。",
  },
  {
    q: "ベランダに室外機を置くときの注意点はありますか？",
    a: "日立は、室外機をベランダの手すりに近寄せて設置しないよう求めています。お子様が室外機の上に乗り、手すりを乗り越えて落下事故につながるおそれがあるためです。集合住宅では、消防法や条例を満たす場所かどうか管理会社に確認するよう案内しています。避難ハッチや隣戸との仕切板の前など、避難の妨げになる場所にも置けません。",
  },
  {
    q: "地上置き・ベランダ置き以外の設置は追加費用がかかりますか？",
    a: "三菱電機は、戸建て住宅の地上置き・ベランダ置き、集合住宅のベランダ置き・窓下置き以外の場所に設置する場合は追加費用が発生することがあるとしています。天吊り・壁面・屋根置きなどの料金は、販売店の追加工事費でご確認ください。",
  },
];

const avoid = [
  { item: "日差し・雨", point: "雨や直射日光があたりにくく、風通しがよい場所", src: "日立" },
  { item: "ご近所", point: "吹き出した風や騒音がご近所の迷惑にならない場所。シャープは吹出口からの熱風や運転音が隣家の迷惑にならないところ", src: "日立・シャープ" },
  { item: "強風", point: "強風のあたらない場所。特にビルの屋上では風が強く、室外ファンが破損することがある", src: "日立" },
  { item: "ガス・油煙", point: "可燃性ガスの漏れるおそれがなく、蒸気や油煙などの発生しない場所。シャープはプロパンガス容器から2m以上離すよう記載", src: "日立・シャープ" },
  { item: "塩害・温泉地", point: "海浜地区・温泉地帯・硫化ガスのあるところは故障の原因になることがある。防食仕様・耐塩害仕様の室外機を推奨", src: "シャープ・三菱電機" },
  { item: "ベランダの手すり", point: "手すりに近寄せない（子どもが室外機に乗って手すりを越える落下事故のおそれ）", src: "日立" },
  { item: "小動物", point: "小動物のすみかになるような場所には設置しない（電気部品に触れて故障・発煙・発火のおそれ）", src: "日立" },
  { item: "アンテナ線など", point: "テレビ・ラジオ・インターホン・電話などのアンテナ線や信号線・電源コードから1m以上離す", src: "日立" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function OutdoorUnitLocationPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/outdoor-unit-location/" },
          { name: "エアコン室外機の設置場所", href: "/guide/outdoor-unit-location/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン室外機の設置場所
            <br className="hidden md:block" />
            必要なスペースと避ける場所
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            室外機は、<strong className="font-semibold text-slate-900">風通しがよく、周りの2方向以上を開放できる場所</strong>に置くのが基本です。
            当サイトでは{UPDATED}に、日立・三菱電機・シャープ・富士通ゼネラル・ダイキンの公式FAQ・工事説明書・製品ページを確認し、必要なスペース・避ける場所・日除けと雪の対策を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>スペース：前後左右上のうち<strong>2方向以上を開放</strong>（日立・シャープ。機種により3方向）</li>
              <li>狭いと<strong>冷暖房能力が10%程度悪化</strong>する場合がある（三菱電機・富士通ゼネラル）</li>
              <li>避ける：直射日光・強風・可燃性ガス・塩害地域・<strong>ベランダの手すりの近く</strong></li>
              <li>日除けは<strong>吹出口をふさがず、室外機から離して</strong>置く。カバーで覆うと放熱を妨げる</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="space" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">必要なスペース</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立は、室外機の前・後・左・右・上に各々スペースを確保し、前・後・左・右・上・下のうち2方向以上開放できる（障害物のない）場所に設置するよう求めています。機種によっては3方向開放が必要です。
              シャープの工事説明書も、少なくとも2方向は付近に障害物がないよう開放し、開放していない方向は図の寸法以上の間隔をとるよう記載しています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>富士通ゼネラル（AO-ZN715S2）：障害物がある場所では、左側面100mm以上・背面100mm以上・右側面250mm以上・正面300mm以上</li>
              <li>ダイキン：室外機の右側はサービス性を考慮して250mm以上空けることを推奨。必要スペースは壁の配置や高さによって異なる</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              三菱電機は、スペースが足りないと室外機から出た風が再び室外機に戻る「ショートサイクル」が起きやすく、冷暖房能力および消費電力が10％程度悪化する場合があるとしています。
              買い替えで室外機が大きくなると据え付けできない場合があるため、購入前に設置場所の寸法を確認することをおすすめします。
            </p>
          </section>

          <section id="avoid" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">避ける場所・確認すること</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className={th}>項目</th>
                    <th className={th}>公式の記載</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {avoid.map((a) => (
                    <tr key={a.item}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{a.item}</td>
                      <td className={td}>{a.point}</td>
                      <td className={`${td} whitespace-nowrap`}>{a.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式FAQ・工事説明書（{UPDATED}確認・出典欄に記載）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              集合住宅のベランダは避難経路を兼ねています。消防庁告示では、隣戸との隔板などに、その近くに避難上支障となる物品を置くことを禁じる旨の表示を求めています。
              日立は、消防法および都道府県の条例などを満たす場所に設置し、集合住宅の場合は管理会社に確認するよう案内しています。
            </p>
          </section>

          <section id="sun" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">直射日光と日除け</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立は、室外機に直射日光が当たっていたり、ファンの吹き出し口がふさがれていたりすると、熱がこもって放熱されにくくなり、運転効率が低下することがあるとしています。
              放熱を妨げないよう注意したうえで日除けなどで遮熱すると運転効率の低下を軽減でき、設置場所を選べる場合は北向きのベランダなどを勧めています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>日立：すだれ・よしず・日除けシェードは室外機からやや離して設置。別売部品の日除けテントもある</li>
              <li>ダイキン：室外機から1mほど離れたところに植木やすだれで日陰を作る。板で囲ったりすだれをかぶせたりするときは吹き出し口をふさがない</li>
              <li>ダイキン：室外機用カバーなどは放熱をさまたげ、余分な電気を使用することになる</li>
            </ul>
          </section>

          <section id="snow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">雪の多い地域</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立・三菱電機は、季節風の影響を避けるため、可能な限り東側・南側に設置するよう案内しています。
              日立は、落雪・除雪で雪に埋もれない場所を選び、必要に応じて防雪フードを取り付け、ドレン水の凍結による排水不良を防ぐため室外機底面から800mm以上のスペースを開けるよう求めています。
              三菱電機は、上階・壁面に設置する場合は屋根上に設置しないこと、寒冷地では架台を室外機の位置を高くするためだけに使い、二段設置は行わないことを挙げています。
            </p>
          </section>

          <section id="types" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">設置方法の種類と費用</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機は、戸建て住宅の設置場所を地上置き・ベランダ置き・二段置き・天吊り・屋根置き・壁面付け・立ちおろし、集合住宅をベランダ置き・天吊り・壁面付け・窓下置きに分けて図示しています。
              このうち地上置き・ベランダ置き（集合住宅は窓下置きも）以外は、追加費用が発生することがあるとしています。
              販売店ごとの追加工事費は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に掲載しています。
              設置後の室外機のお手入れは<Link href="/guide/outdoor-unit-cleaning/" className="text-sky-700 underline">エアコンの室外機の掃除方法</Link>、室外機が動かないときは<Link href="/guide/outdoor-unit-not-working/" className="text-sky-700 underline">エアコンの室外機が動かない原因</Link>をご覧ください。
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
              <li>日立「エアコン（室外機）の設置に必要な寸法や条件を教えてください。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-5.html</li>
              <li>日立「室外機の日除けや遮熱で省エネになりますか？」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-138.html</li>
              <li>三菱電機「失敗しない！エアコン選びと設置のポイント」https://www.mitsubishielectric.co.jp/home/kirigamine/special/erabikata/</li>
              <li>シャープ ルームエアコン工事説明書（TINS-B951JBRZ）https://jp.sharp/support/air_con/doc/TINS-B951JBRZ.pdf</li>
              <li>富士通ゼネラル AS-ZN715S2 製品ページ（据付スペース）https://www.fujitsu-general.com/jp/products/aircon/2025/lineup/nocria-zn/aszn715s2.html</li>
              <li>ダイキン「ルームエアコン設置事前チェック」https://www.ac.daikin.co.jp/customercenter/useful/ra_check/main</li>
              <li>ダイキン ニュースリリース（2018年7月19日）https://www.daikin.co.jp/press/2018/20180719</li>
              <li>消防庁告示（平成17年消防庁告示第3号）https://www.fdma.go.jp/laws/kokuji/post39/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除方法" },
                { href: "/guide/outdoor-unit-not-working/", label: "エアコンの室外機が動かない原因" },
                { href: "/guide/pipe-reuse/", label: "エアコンの配管は再利用できるか" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
                { href: "/guide/installation-time/", label: "エアコンの取り付け時間" },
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
