import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンからゴキブリが入る経路と対策｜配管穴・ドレンホース・室外機の注意点と殺虫剤をかけてはいけない理由をメーカー資料で確認【2026年12月確認】",
  description:
    "エアコンからゴキブリなどの虫が入る経路と対策を、殺虫剤メーカー（KINCHO・アース製薬）の公式情報と、日立・三菱電機・ダイキン・富士通ゼネラルの取扱説明書・据付説明書で確認しました。エアコンの配管まわりのすき間、ドレンホース、室外機まわりの注意点と、本体に殺虫剤を吹きつけてはいけない理由を掲載しています。",
  alternates: { canonical: "/guide/cockroach/" },
};

const UPDATED = "2026年12月2日";

const faqs = [
  {
    q: "エアコンからゴキブリが入ることはありますか？",
    a: "あります。KINCHO（大日本除虫菊）は、ゴキブリの主な侵入経路の一つとして「エアコンの配管」を挙げ、大きなクロゴキブリの成虫でも約5mmのすき間があれば侵入し、幼虫は1mm程度のすき間でも入るとしています。アース製薬もエアコンを侵入経路の例に挙げています（2026年12月2日確認）。",
  },
  {
    q: "エアコンの中にゴキブリがいる場合、殺虫剤をかけてもよいですか？",
    a: "本体に吹きつけてはいけません。日立と三菱電機の取扱説明書は「殺虫剤・可燃性スプレー・消臭剤・抗菌剤などを吹きつけない」とし、火災・変形・冷媒漏れ・水漏れの原因になることがあるとしています。ダイキンも可燃性スプレー（殺虫剤など）を本体の近くで使用したり直接吹きかけたりしないよう求めています（2026年12月2日確認）。",
  },
  {
    q: "くん煙タイプの殺虫剤を使うときにエアコンはどうすればよいですか？",
    a: "ダイキンの取扱説明書は「発煙タイプの殺虫剤や防カビ剤を使用するときは運転しない」とし、使用後は十分換気してから運転するよう求めています。蓄積した薬剤成分が吹出口から放出され、健康を害する原因になるためです。",
  },
  {
    q: "虫がエアコンの故障の原因になることはありますか？",
    a: "メーカーは虫や小動物による故障に注意を促しています。富士通ゼネラルの取扱説明書は、室外機の周辺に落ち葉などがあると「小動物や虫などが侵入して内部の電気部品に触れると、故障の原因になります」としています。ダイキン・シャープも、室外機の周辺に物を置いたり落ち葉がたまったりしないようにすること（虫などが侵入し、故障・発火・発煙の原因）を求めています。",
  },
  {
    q: "配管穴のすき間は自分でふさいでもよいですか？",
    a: "KINCHOは、配管まわりなどを点検し、ふさげる場所は専用のパテやテープでふさぐよう案内しています。メーカーの据付説明書でも、壁穴と配管のすき間はエアコン据付用パテなどで完全にシールするよう指示されています。パテが劣化している場合や、すき間が大きい場合は、取り付け業者に相談すると安心です。",
  },
];

const routes = [
  { route: "エアコンの配管まわり（壁の穴のすき間）", detail: "KINCHO が主な侵入経路の一つとして挙げています。据付説明書でもパテでのシールが指示されています", link: null },
  { route: "ドレンホース（室外に出ている排水ホース）", detail: "パナソニックは虫の巣で詰まりやすいとし、防虫キャップやネットを紹介しています", link: "/guide/insect-cap/" },
  { route: "室外機のまわり", detail: "落ち葉や物があると虫などが侵入し、故障・発火・発煙の原因になるとメーカーが注意しています", link: "/guide/outdoor-unit-cleaning/" },
];

export default function CockroachPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/cockroach/" },
          { name: "エアコンからゴキブリが入る経路と対策", href: "/guide/cockroach/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンからゴキブリが入る経路と対策
            <br className="hidden md:block" />
            殺虫剤をかけてはいけない理由
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            ゴキブリは、<strong className="font-semibold text-slate-900">エアコンの配管まわりのわずかなすき間から室内に入る</strong>ことがあります。
            当サイトでは{UPDATED}に、殺虫剤メーカーの公式情報と、エアコンメーカーの取扱説明書・据付説明書を確認しました。
            本記事では、侵入経路ごとの対策と、エアコンの中に虫がいるときにしてはいけないことをご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">エアコンとゴキブリ対策の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>侵入経路：<strong>エアコンの配管まわりのすき間</strong>（成虫は約5mm、幼虫は1mm程度で侵入：KINCHO）</li>
              <li>対策：<strong>配管穴のすき間をパテでふさぐ・ドレンホースの点検・室外機まわりの片付け</strong></li>
              <li>禁止：<strong>エアコン本体に殺虫剤を吹きつけない</strong>（火災・変形・冷媒漏れ・水漏れの原因：日立・三菱電機）</li>
              <li>くん煙剤：<strong>使用中は運転しない</strong>、使用後は十分換気してから運転（ダイキン）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="routes" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコンまわりの侵入経路と対策</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">KINCHOは、ゴキブリの侵入について次のように説明しています。</p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              ゴキブリは人が寝静まった後、玄関ドアの下や通気口、エアコンや水道の配管、換気扇のなどのわずかなスキマから家に侵入します。大きなクロゴキブリの成虫でも、約5mmのスキマがあれば体をねじ込んできます。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：KINCHO（大日本除虫菊）「ゴキブリの侵入経路」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700 mb-4">
              アース製薬も「1～2mmの隙間があれば、そこから侵入してしまう」として、換気扇やエアコン、お風呂の排水口を例に挙げています。
              エアコンまわりの主な経路と対策を、当サイトで表に整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">経路</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">公式情報での扱い</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((r) => (
                    <tr key={r.route}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold align-top">{r.route}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">
                        {r.detail}
                        {r.link && (
                          <>
                            {"（"}<Link href={r.link} className="text-sky-700 underline">詳しく見る</Link>{"）"}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              ※エアコンメーカーの資料は「虫など」「小動物」と記載しており、ゴキブリを名指ししたものは当サイトの確認範囲では見当たりませんでした。
            </p>
          </section>

          <section id="putty" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">配管穴のすき間をふさぐ</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              KINCHOは、幼虫は1mm程度のすき間でも入ってくるとして、配管まわりなどを点検し、ふさげる場所は専用のパテやテープでできるだけふさぐよう案内しています。
            </p>
            <p className="text-sm leading-7 text-slate-700">
              エアコンメーカーの据付説明書でも、壁穴と配管のすき間はパテでシールするよう指示されています。日立は、壁穴部と配管ブッシュ・配管のすき間を「エアコン据付用パテにて完全にシールしてください」とし、シールが完全でないと高湿空気の浸入による露たれや、臭いの浸入の原因になるとしています。
              三菱電機は、内外接続電線と壁の中の金属部との接触や「小動物の侵入など」を防止するため、壁穴用スリーブを必ず使用するよう求めています。
              パテが硬くなってすき間ができている場合は、取り付け業者や修理業者にご相談ください。配管まわりの部材は<Link href="/guide/piping-cover/" className="text-sky-700 underline">エアコンの配管カバーは必要か</Link>でもご説明しています。
            </p>
          </section>

          <section id="drain" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ドレンホースと室外機まわりの対策</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              パナソニックの暮らし情報サイトでは、ドレンホースは細くて砂ボコリや虫の巣で詰まりやすいため時々のぞき込んで掃除すること、虫やゴミが入り込むのを防ぐなら防虫用のキャップやネットをかぶせるのもおすすめであることが紹介されています。
              ダイキンも、ドレンホースの先に「防虫ドレンキャップ」を取り付けることで害虫の侵入を防ぐと案内しています。
              一方で、パナソニックの取扱説明書は、ドレンホースの先端をふさぐと室内ユニットから水漏れする原因になるとしています。キャップの選び方と注意点は<Link href="/guide/insect-cap/" className="text-sky-700 underline">エアコンの防虫キャップは必要か</Link>に掲載しています。
            </p>
            <p className="text-sm leading-7 text-slate-700">
              室外機については、ダイキンとシャープの取扱説明書が、周辺に物を置いたり落ち葉がたまったりしないようにするよう求めています（虫などが侵入し、故障・発火・発煙の原因）。
              室外機まわりの掃除の方法は<Link href="/guide/outdoor-unit-cleaning/" className="text-sky-700 underline">エアコンの室外機の掃除</Link>をご覧ください。
            </p>
          </section>

          <section id="spray" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコンに殺虫剤をかけてはいけない理由</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">日立と三菱電機の取扱説明書には、同じ趣旨の注意が記載されています。</p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              殺虫剤・可燃性スプレー・消臭剤・抗菌剤などを吹きつけない　火災・変形・冷媒漏れ・水漏れの原因になることがあります。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立 ルームエアコン取扱説明書（RAS-CT2226S ほか）、三菱電機 ルームエアコン取扱説明書（MSZ-BXV2223 ほか）（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダイキンの取扱説明書も、可燃性スプレー（ヘアスプレー・殺虫剤・除菌剤・エアダスターなど）を本体の近くで使用したり直接吹きかけたりしないよう求めています。
              くん煙タイプの殺虫剤については「発煙タイプの殺虫剤や防カビ剤を使用するときは運転しない」とし、使用後は十分換気してから運転するよう案内しています。
              エアコンの中で虫が動いている、内部から異音がするといった場合は、本体に薬剤をかけずに運転を止め、修理業者やメーカーにご相談ください。
            </p>
          </section>

          <section id="season" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ゴキブリが活動する時期</h2>
            <p className="text-sm leading-7 text-slate-700">
              名古屋市は「春から秋の暖かい季節は、ゴキブリの活動が活発な時期です。また、暖房のゆき届いたビルや飲食店では年中活動しています」としています。
              横浜市も、暖房器具の普及により1年中姿を見かけるようになったとし、昼間はすき間などにひそみ夜間に活動すると説明しています。
              両市とも、小さなすき間をふさぐことを対策に挙げています。エアコンを使い始める前の点検の時期に、配管まわりとドレンホースもあわせてご確認ください。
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
              <li>KINCHO（大日本除虫菊）ゴキブリの侵入経路 https://www.kincho.co.jp/gaichu/taisaku/gokiburi_shinnyu.html</li>
              <li>アース製薬 ゴキブリの知恵袋 https://www.earth.jp/en/gaichu/wisdom/gokiburi/article_001.html</li>
              <li>日立 ルームエアコン取扱説明書（RAS-CT2226S ほか）https://kadenfan.hitachi.co.jp/support/raj/item/docs/ras_ct2226s_b_tori.pdf</li>
              <li>日立 ルームエアコン据付説明書（RAS-M22C）https://kadenfan.hitachi.co.jp/support/ra/item/docs/ras_m22c_a_sue.pdf</li>
              <li>三菱電機 ルームエアコン取扱説明書（MSZ-BXV2223 ほか）https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IB/jg79d340h01.pdf</li>
              <li>三菱電機 ルームエアコン据付説明書（MSZ-GV）https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IM/dg79a08eh01.pdf</li>
              <li>ダイキン ルームエアコン取扱説明書（AN36XRBKS-W ほか・AN255AEBKSW ほか）ダイキン工業 技術資料ダウンロード（DT-NET）</li>
              <li>ダイキン工業 エアコンの標準取付工事とは？ https://www.ac.daikin.co.jp/customercenter/useful/article/22</li>
              <li>シャープ ルームエアコン取扱説明書（AY-N22DKS ほか）https://jp.sharp/support/air_con/doc/ayn22_56dks_mn.pdf</li>
              <li>富士通ゼネラル ルームエアコン取扱説明書（AS-223NNE3）https://www.fujitsu-general.com/datafiles/W9319147246-0301_OM_Ja_AS-223NNE3.pdf</li>
              <li>パナソニック UP LIFE（ドレンホースの手入れ）https://panasonic.jp/life/air/170005.html</li>
              <li>パナソニック ルームエアコン取扱説明書（CS-222DLX ほか）https://panasonic.jp/p-db/contents/manualdl/1428436230075.pdf</li>
              <li>名古屋市 ゴキブリ https://www.city.nagoya.jp/kenkofukushi/eisei/1014926/1015240/1015241/1015243.html</li>
              <li>横浜市 ゴキブリ https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/seikatsu/kokyo/gaichu/gokiburi.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/insect-cap/", label: "エアコンの防虫キャップは必要か" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
                { href: "/guide/noise/", label: "エアコンの異音の原因" },
                { href: "/guide/diy-cleaning/", label: "エアコンを自分で掃除する方法" },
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
