import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの室外機の掃除方法｜メーカー7社が案内する自分でできる範囲・水をかけてはいけない理由・業者の料金【2026年11月確認】",
  description:
    "エアコンの室外機の掃除について、メーカー7社の公式FAQと取扱説明書を確認しました。自分で行えるのは、手で取れるごみの除去と表面のからぶきまでです。水をかける・分解する・アルミフィンに触れることは各社が控えるよう案内しています。業者の室外機洗浄の料金も掲載しています。",
  alternates: { canonical: "/guide/outdoor-unit-cleaning/" },
};

const UPDATED = "2026年11月30日";

const faqs = [
  {
    q: "エアコンの室外機は自分で掃除してもよいですか？",
    a: "メーカーが案内している範囲であれば可能です。日立は「手で取れる範囲で、室外機に付着したほこりや落ち葉などを取り除いてください」「外側は、やわらかい布でからぶき」、ダイキンは「表面を拭く、手で取れるゴミ・ほこりを取り除く程度でOK」と案内しています（2026年11月30日確認）。分解や内部の清掃は専門業者にご依頼ください。",
  },
  {
    q: "室外機にホースで水をかけて洗ってもよいですか？",
    a: "控えてください。日立は「室外機に直接、水（お湯）をかけないでください。電子部品などの故障の原因」と案内しており、パナソニックの記事の注意事項にも「室外機に直接、水（お湯）をかけないでください」と記載されています（2026年11月30日確認）。高圧洗浄機の使用も避けるよう案内されています。",
  },
  {
    q: "室外機の周りはどのくらい空ければよいですか？",
    a: "パナソニックは「できれば室外機の前側30㎝以内には物を置かないように」と案内しています。ダイキンは室外機の右側について「サービス性考慮して250mm以上空けることを推奨」としています（2026年11月30日確認）。機種ごとの必要なスペースは、お使いの機種の据付説明書でご確認ください。",
  },
  {
    q: "室外機にカバーをかけてもよいですか？",
    a: "日立は「室外機は、基本的にはカバーは不要です」としたうえで、目隠し用のカバーは能力を発揮できなくなる可能性があるため使用を控えるよう案内しています。富士通ゼネラルの取扱説明書にも「室外機をカバーなどで覆わないでください」と記載されています（2026年11月30日確認）。",
  },
  {
    q: "室外機の洗浄を業者に頼むといくらかかりますか？",
    a: "壁掛けエアコンのクリーニングのオプションとして、ダスキンは室外機クリーニング6,600円（税込）、おそうじ本舗は室外機5,500円（税込・1台）を公式サイトに掲載しています（2026年11月30日確認）。おそうじ本舗はエアコンクリーニングとの併用が条件で、天吊り・屋根置きなどは対応できないとしています。",
  },
];

const careRows = [
  {
    maker: "日立",
    ok: "手で取れる範囲のほこり・落ち葉の除去。外側はやわらかい布でからぶき",
    ng: "アルミフィンに直接触れない／水（お湯）をかけない／天板を外すなどの分解をしない",
  },
  {
    maker: "ダイキン",
    ok: "表面を拭く、手で取れるごみ・ほこりを取り除く程度。手でつまめる葉や枝の除去",
    ng: "スプレー類・エアダスターを家電製品に使わない（発火の原因になるおそれ）",
  },
  {
    maker: "パナソニック",
    ok: "表面をやわらかい布でからぶきする程度（監修記事の記載）",
    ng: "水（お湯）をかけない／吹出口に指や棒などを入れない（記事の注意事項）",
  },
  {
    maker: "三菱電機",
    ok: "熱交換器を変形させないよう、ごみをやさしく取り除く",
    ng: "内部にごみがたまっている場合は専門業者に依頼する",
  },
  {
    maker: "シャープ",
    ok: "室内機の電源プラグを抜いてから、ごみなどを取り除く",
    ng: "アルミフィンに直接手を触れない／室外機を自分で移動しない（故障・感電の原因）",
  },
  {
    maker: "東芝",
    ok: "吸込口・吹出口の近くに物を置かない",
    ng: "手入れの具体的な方法の記載は確認できませんでした",
  },
  {
    maker: "富士通ゼネラル",
    ok: "室外機の周辺をきれいに保つ（落ち葉などがあると小動物・虫が侵入し故障の原因）",
    ng: "吹出口の近くに物を置かない／カバーなどで覆わない",
  },
];

export default function OutdoorUnitCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/outdoor-unit-cleaning/" },
          { name: "エアコンの室外機の掃除方法", href: "/guide/outdoor-unit-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの室外機の掃除方法
            <br className="hidden md:block" />
            メーカー7社が案内する自分でできる範囲と業者の料金
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-11-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの室外機の掃除でご自身が行えるのは、<strong className="font-semibold text-slate-900">手で取れるごみ・落ち葉の除去と、表面のからぶきまで</strong>です。
            水をかける、分解する、アルミフィンに触れるといった作業は、各メーカーが控えるよう案内しています。
            本記事では、当サイトが{UPDATED}にメーカー7社の公式FAQと取扱説明書を確認した結果をもとに、掃除の範囲、周りの空け方、業者に依頼する場合の料金をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">室外機の掃除についてのメーカーの案内（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>自分で行える範囲：<strong>手で取れるごみ・ほこりの除去、表面のからぶき</strong>（日立・ダイキンほか）</li>
              <li>控えること：<strong>水（お湯）をかける・高圧洗浄機・分解・アルミフィンに触れる</strong></li>
              <li>周りの空け方：<strong>前側30cm以内に物を置かない</strong>（パナソニック）、右側250mm以上を推奨（ダイキン）</li>
              <li>業者の室外機洗浄：<strong>5,500円〜6,600円（税込）</strong>（おそうじ本舗・ダスキンの壁掛けオプション）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー7社の案内の比較：自分で行える範囲と控えること</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の公式FAQ・取扱説明書・公式サイト掲載の記事にある室外機のお手入れの記載を、同じ項目でそろえました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">自分で行える範囲</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">控えること・注意</th>
                  </tr>
                </thead>
                <tbody>
                  {careRows.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.ok}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.ng}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。出典は記事末に掲載しています。パナソニックの「自分で行える範囲」は、同社サイト掲載の家電ライター監修記事の本文の記載です。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              7社とも、室外機のお手入れを「周りの片付けと外側の清掃」にとどめている点で共通しています。日立は「天板を外すなどの分解を伴うお手入れはご遠慮ください」、三菱電機は「室外機内部にゴミが溜まってしまっている場合」は専門業者に依頼するよう案内しています。
            </p>
          </section>

          <section id="howto" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカーの案内にもとづく掃除の手順</h2>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>運転を止め、電源を切る</strong>：シャープは「室内機の電源プラグを抜き、ゴミなどを取りのぞいてください」と案内しています</li>
              <li><strong>周りの物・落ち葉を片付ける</strong>：吸込口・吹出口の前をふさいでいる物を移動します</li>
              <li><strong>手で取れるごみ・ほこりを取り除く</strong>：アルミフィン（熱交換器）には直接触れず、三菱電機の案内どおり「変形させないように」やさしく取り除きます</li>
              <li><strong>外側をやわらかい布でからぶきする</strong>：水やお湯はかけません</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダイキンは、エアコンにスプレー類やエアダスターを使うと「発火の原因になる恐れ」があると注意しています。パナソニックの記事も、市販のエアコン洗浄スプレーなどの使用を避けるよう記載しています。
              室内機側のお手入れの範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコン掃除を自分でできる範囲</Link>に掲載しています。
            </p>
          </section>

          <section id="space" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機の周りに物を置かないでください</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              室外機の掃除とあわせて大切なのが、吸込口・吹出口の周りを空けておくことです。各社は理由を次のように説明しています。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>日立</strong>：「吸い込み部分がふさがれると、風量の低下や消費電力の増加につながることがあります」</li>
              <li><strong>パナソニック</strong>：「できれば室外機の前側30㎝以内には物を置かないように」。空気がスムーズに流れず余計な電気を消費するためと説明しています</li>
              <li><strong>東芝</strong>：「吸込口や吹出口がふさがれると冷房効率が下がりやすく」なるため、近くに物を置かないよう案内しています</li>
              <li><strong>ダイキン</strong>：室外機の前は物を置かずに空気がスムーズに流れるようにし、右側は「サービス性考慮して250mm以上空けることを推奨」としています</li>
              <li><strong>富士通ゼネラル</strong>：「室外機の吹出口の近くに物を置くと、機能低下や騒音増大の元」（取扱説明書）</li>
            </ul>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              ※ダイキン・シャープが掲載している必要スペースの図は一般的な例で、特定の機種の値ではありません。お使いの機種の値は据付説明書でご確認ください。
            </p>
          </section>

          <section id="symptom" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機の汚れ・ふさがりで起こる症状</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>冷えが弱くなる・止まる</strong>：シャープは「能力が低下して冷えが弱くなります。場合によっては、保護装置がはたらき、動作しなくなる」と説明しています</li>
              <li><strong>運転効率の低下・運転音</strong>：パナソニックの記事は、吹き出し口や裏側のフィンをふさぐと運転効率が低下し、運転音が大きくなる可能性があるとしています</li>
              <li><strong>冬の暖房の効き</strong>：パナソニックは、室外機の吸い込み口・吹き出し口が雪でふさがれると暖房の効きが悪くなるとして、側面や背面も含めて30cm以上の雪を取り除くよう案内しています</li>
              <li><strong>故障</strong>：富士通ゼネラルの取扱説明書は「障害物があると性能が低下したり、正常な運転ができなかったりして、故障の原因」と記載しています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              周りを片付けても室外機が動かない・効きが戻らない場合は、故障の可能性があります。症状の切り分けは<Link href="/guide/outdoor-unit-not-working/" className="text-sky-700 underline">室外機が動かない原因</Link>と<Link href="/symptom/not-cooling/" className="text-sky-700 underline">エアコンが冷えない原因</Link>をご覧ください。
            </p>
          </section>

          <section id="cover" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機のカバー・日よけについてのメーカーの見解</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>日立</strong>：「室外機は、基本的にはカバーは不要です」。使わない時期にかける場合は運転しない（電源プラグを抜く、または専用ブレーカーを切る）よう案内し、「目隠し用のカバーなどは（中略）能力を発揮できなくなる可能性があるため、ご使用をお控えください」としています</li>
              <li><strong>ダイキン</strong>：「風が通るものであれば使用しても問題ないですが、あまり目の細かいものは（中略）お勧めしません」。カバーの上に水の入ったペットボトルなどを置くと収れん火災の可能性があると注意しています</li>
              <li><strong>富士通ゼネラル</strong>：日陰を作ると節電の効果があるとしたうえで「室外機をカバーなどで覆わないでください」と記載しています</li>
            </ul>
          </section>

          <section id="pro" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機の洗浄を業者に依頼する場合の料金</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              室外機の内部やアルミフィンの洗浄は、エアコンクリーニングのオプションとして依頼できます。公式サイトに掲載されている料金は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[520px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">業者</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">料金（税込）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">条件</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">ダスキン</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">6,600円</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">壁掛けタイプのオプション。業務用エアコンの室外機は受け付けていません。設置場所により見積もり</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">おそうじ本舗</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">5,500円／台</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">壁掛けタイプのクリーニングと併用。範囲は本体・外装カバー・アルミフィン・プロペラ。天吊り・屋根置きなどは対応不可（天井埋め込みタイプのオプションは8,800円）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}に各社の公式サイトで確認。キャンペーンや地域により異なる場合があります。ご依頼前に公式サイトで最新の料金をご確認ください。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              室内機のクリーニング料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>に、2社の比較は<Link href="/guide/duskin-vs-osoujihonpo/" className="text-sky-700 underline">ダスキンとおそうじ本舗の比較</Link>に掲載しています。
              なお、日立は室外機の熱交換器を自動で洗浄する機能を一部機種で案内しており、工場出荷時は設定されていないため、使用するにはご自身での設定が必要としています。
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
              <li>日立 よくあるご質問「室外機のお手入れ方法を知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-120.html</li>
              <li>日立 よくあるご質問（室外機のカバー）https://kadenfan.hitachi.co.jp/support/ra/q_a/post-39.html</li>
              <li>日立 室外機の熱交換器の洗浄についてのFAQ https://kadenfan.hitachi.co.jp/ra/faq/shitugaiki/003.html</li>
              <li>ダイキン CLUB DAIKIN「自分でできる室外機のお掃除範囲」https://www.ac.daikin.co.jp/clubdaikin/useful/aircon_care</li>
              <li>ダイキン 購入前チェック https://www.ac.daikin.co.jp/customercenter/useful/ra_check/main</li>
              <li>パナソニック UP LIFE（室外機の掃除）https://panasonic.jp/life/air/170005.html</li>
              <li>パナソニック 季節ごとのエアコントラブル https://panasonic.jp/aircon/contents/tips/season-trouble.html</li>
              <li>三菱電機 霧ヶ峰 エアコンのお手入れ https://www.mitsubishielectric.co.jp/home/kirigamine_user/care/</li>
              <li>シャープ サポート「室外機の確認」https://jp.sharp/support/air_con/doc/check_c_unit.html</li>
              <li>東芝ライフスタイル エアコンが冷えない https://www.toshiba-lifestyle.com/jp/air_conditioners/contents-list/airconditioner-not-cooling</li>
              <li>富士通ゼネラル 取扱説明書（AS-ZN253N-Wほか）https://fujitsu-general.com/datafiles/W9322864420-0301_OM_Ja_AS-ZN253N-W.pdf</li>
              <li>ダスキン エアコンクリーニング（壁掛けタイプ）https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>おそうじ本舗 エアコンクリーニング https://www.osoujihonpo.com/house-cleaning/aircon/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
                { href: "/guide/outdoor-unit-not-working/", label: "室外機が動かない原因" },
                { href: "/guide/parts-names/", label: "エアコンの部品の名称と役割" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度の目安" },
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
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
