import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン掃除に使える洗剤｜メーカー5社の取扱説明書で確認した中性洗剤の使い方と使ってはいけない洗剤・道具【2026年12月確認】",
  description:
    "エアコン掃除に使える洗剤と使ってはいけない洗剤を、日立・三菱電機・シャープ・富士通ゼネラル・パナソニックの取扱説明書で確認し、部品別に比較しました。フィルターは薄めた中性洗剤、本体は水かぬるま湯で拭くのが各社共通で、ベンジン・シンナー・みがき粉・40℃以上のお湯は5社とも使用しないよう求めています。",
  alternates: { canonical: "/guide/cleaning-detergent/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "エアコン掃除にはどの洗剤を使えばよいですか？",
    a: "メーカーの取扱説明書が案内しているのは中性洗剤です。日立・シャープ・パナソニックはエアフィルターの汚れがひどいときに中性洗剤で洗うよう案内し、三菱電機は台所用中性洗剤を使用量の目安まで溶かしたぬるま湯を使うよう求めています（2026年12月3日確認）。",
  },
  {
    q: "使ってはいけない洗剤はありますか？",
    a: "ベンジン・シンナー・みがき粉は、当サイトが確認した5社すべての取扱説明書で使用しないよう記載されています。シャープは漂白剤・酸性洗剤・アルカリ性洗剤・消臭剤、パナソニックは漂白剤、富士通ゼネラルはアルコールも挙げています。塗装面やプラスチック部品の変色・変形・傷の原因になるためです。",
  },
  {
    q: "洗剤を原液のまま使ってもよいですか？",
    a: "使わないでください。三菱電機の取扱説明書は「洗剤を原液のまま使用すると、プラスチックが割れる原因になります」としています。各社とも「薄めた中性洗剤」と案内しており、洗剤を使った後は水でよくすすぐよう求めています。",
  },
  {
    q: "お湯で洗ってもよいですか？",
    a: "40℃以上のお湯は使わないでください。日立・シャープ・富士通ゼネラル・パナソニックの取扱説明書は40℃以上のお湯を使わないよう記載しており、日立はエアフィルターが縮んだりプラスチック部品が変形したりすることがあるとしています。三菱電機はぬるま湯に中性洗剤を溶かして使うよう案内しています。",
  },
  {
    q: "エアコン内部も洗剤で洗えますか？",
    a: "取扱説明書で利用者に案内されているのは、エアフィルター・パネル・ルーバーなど取り外しや拭き掃除ができる部分です。熱交換器やファンなどの内部の洗浄は、専門業者への依頼をおすすめします。自分で掃除できる範囲は当サイトの「エアコン掃除を自分でできる範囲」でご説明しています。",
  },
];

const makers = [
  {
    maker: "日立",
    model: "RAS-CT2226S ほか",
    use: "エアフィルター・ダストボックスは、汚れがひどいときは中性洗剤で洗い、よくすすいでから室内で陰干し",
    body: "外観部品は水洗いせず、柔らかい布で拭く。化学ぞうきんはその注意書きに従う",
    ng: "ベンジン・シンナー・みがき粉、40℃以上のお湯",
  },
  {
    maker: "三菱電機",
    model: "MSZ-BXV2223 ほか",
    use: "前面パネルは、汚れが目立つときは台所用中性洗剤を使用量の目安まで溶かしたぬるま湯で洗い、水でよくすすぐ",
    body: "室内機は中性洗剤のぬるま湯を使い、そのあと水拭きで洗剤を落とす。室外機は中性洗剤のぬるま湯を布に含ませて拭く",
    ng: "ガソリン・ベンジン・シンナー・磨き粉、洗剤の原液（プラスチックが割れる原因）",
  },
  {
    maker: "シャープ",
    model: "AY-N22DKS ほか",
    use: "エアーフィルターは、汚れがひどいときは薄めた中性洗剤でつけ置き洗い。ルーバーも薄めた中性洗剤で軽く拭くように水洗い",
    body: "本体は柔らかい布でから拭き。汚れがひどいときは水かぬるま湯を含ませてよく絞った布で拭く",
    ng: "シンナー・ベンジン・みがき粉・消臭剤・漂白剤・酸性/アルカリ性洗剤・タワシやスポンジの硬い面、40℃以上のお湯",
  },
  {
    maker: "富士通ゼネラル",
    model: "AS-223NNE3",
    use: "空気清浄フィルター（別売品）は、汚れがひどい場合は薄めた台所用洗剤（中性）で押し洗い。エアフィルターは掃除機か水洗い",
    body: "本体・上下風向板は、水かぬるま湯を含ませた柔らかい布で拭き、柔らかい布でから拭き",
    ng: "アルコール・ベンジン・シンナー・みがき粉、40℃以上の温水",
  },
  {
    maker: "パナソニック",
    model: "CS-222DLX ほか",
    use: "エアフィルターは、汚れがひどいときは薄めた中性洗剤でつけ置き洗いし、十分に乾かす",
    body: "洗剤などを含ませた布で拭いたり、直接吹きつけたりしない（損傷や故障の原因）",
    ng: "タワシのような硬いもの・シンナーやみがき粉・漂白剤、40℃以上のお湯",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function CleaningDetergentPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/cleaning-detergent/" },
          { name: "エアコン掃除に使える洗剤", href: "/guide/cleaning-detergent/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン掃除に使える洗剤
            <br className="hidden md:block" />
            メーカー5社の取扱説明書で比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコン掃除に使える洗剤は、<strong className="font-semibold text-slate-900">薄めた中性洗剤</strong>です。
            当サイトでは{UPDATED}に、日立・三菱電機・シャープ・富士通ゼネラル・パナソニックのルームエアコン取扱説明書を確認し、部品ごとの洗い方と使ってはいけない洗剤・道具を比較しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>フィルター：汚れがひどいときは<strong>薄めた中性洗剤</strong>で洗い、よくすすいで日陰で乾かす（各社共通）</li>
              <li>本体：<strong>水かぬるま湯を含ませた柔らかい布</strong>で拭く。洗剤を使う場合は後で水拭きして落とす</li>
              <li>5社とも禁止：<strong>ベンジン・シンナー・みがき粉</strong>。4社が<strong>40℃以上のお湯</strong>も禁止</li>
              <li>原液は不可：<strong>プラスチックが割れる原因</strong>（三菱電機）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー5社の取扱説明書の比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の取扱説明書のお手入れの項目を、当サイトで部品別に整理しました。機種によって部品や記載が異なるため、お使いの機種の取扱説明書もあわせてご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[820px]">
                <thead>
                  <tr>
                    <th className={th}>メーカー（確認した機種）</th>
                    <th className={th}>洗剤を使える部品と使い方</th>
                    <th className={th}>本体の拭き方</th>
                    <th className={th}>使ってはいけないもの</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((m) => (
                    <tr key={m.maker}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>
                        {m.maker}
                        <span className="block text-xs font-normal text-slate-500">{m.model}</span>
                      </td>
                      <td className={td}>{m.use}</td>
                      <td className={td}>{m.body}</td>
                      <td className={td}>{m.ng}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社ルームエアコン取扱説明書（{UPDATED}確認・出典欄に記載）</p>
          </section>

          <section id="neutral" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">中性洗剤の使い方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">三菱電機の取扱説明書は、洗剤の濃さと洗い流し方を具体的に記載しています。</p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              室内機のお手入れをするときは、台所用中性洗剤を使用量の目安まで溶かしたぬるま湯を使い、そのあと水拭きなどして洗剤を落としてください。洗剤を原液のまま使用すると、プラスチックが割れる原因になります。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：三菱電機 ルームエアコン取扱説明書（MSZ-BXV2223 ほか）（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ほかの4社も「中性洗剤」「薄めた中性洗剤」「薄めた台所用洗剤（中性）」と表記しており、洗った後はよくすすいで日陰で乾かすよう案内しています。
              シャープとパナソニックは、直射日光・ドライヤー・ストーブで乾かさないよう求めています（変色・変形の原因）。
              パナソニックは、本体を洗剤などを含ませた布で拭いたり直接吹きつけたりしないよう求めているため、本体は水かぬるま湯で拭くのが無難です。
            </p>
          </section>

          <section id="ng" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">使ってはいけない洗剤・道具</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>ベンジン・シンナー・みがき粉</strong>：5社すべてが記載。日立は塗装面やプラスチック部品を傷めるためとしています</li>
              <li><strong>40℃以上のお湯</strong>：日立・シャープ・富士通ゼネラル・パナソニックが記載。日立はエアフィルターが縮んだりプラスチック部品が変形したりすることがあるとしています</li>
              <li><strong>漂白剤</strong>：シャープ・パナソニックが記載</li>
              <li><strong>酸性・アルカリ性洗剤、消臭剤</strong>：シャープが記載</li>
              <li><strong>アルコール</strong>：富士通ゼネラルが記載</li>
              <li><strong>タワシ・スポンジの硬い面</strong>：シャープ・パナソニックが記載</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              シャープは、プラズマクラスターイオンの発生に影響するとして、エアコン付近でガラスクリーナー・化学ぞうきん・ワックスなどを使わないよう求めています。
              市販のエアコン洗浄スプレーについては、メーカーが使用を控えるよう案内しています。理由は<Link href="/guide/smell/" className="text-sky-700 underline">エアコンから変な臭いがする原因と対処</Link>でご説明しています。
            </p>
          </section>

          <section id="inside" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">内部の汚れは専門業者へ</h2>
            <p className="text-sm leading-7 text-slate-700">
              取扱説明書で利用者に案内されているのは、エアフィルター・パネル・ルーバーなど取り外しや拭き掃除ができる部分です。
              熱交換器やファンにカビやホコリが付いている場合は、エアコンクリーニングを専門業者に依頼することをおすすめします。
              自分で掃除できる範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコン掃除を自分でできる範囲</Link>、料金の目安は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>をご覧ください。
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
              <li>日立 ルームエアコン取扱説明書（RAS-CT2226S ほか）https://kadenfan.hitachi.co.jp/support/raj/item/docs/ras_ct2226s_b_tori.pdf</li>
              <li>三菱電機 ルームエアコン取扱説明書（MSZ-BXV2223 ほか）https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IB/jg79d340h01.pdf</li>
              <li>シャープ ルームエアコン取扱説明書（AY-N22DKS ほか）https://jp.sharp/support/air_con/doc/ayn22_56dks_mn.pdf</li>
              <li>富士通ゼネラル ルームエアコン取扱説明書（AS-223NNE3）https://www.fujitsu-general.com/datafiles/W9319147246-0301_OM_Ja_AS-223NNE3.pdf</li>
              <li>パナソニック ルームエアコン取扱説明書（CS-222DLX ほか）https://panasonic.jp/p-db/contents/manualdl/1428436230075.pdf</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除" },
                { href: "/guide/smell/", label: "エアコンから変な臭いがする原因" },
                { href: "/guide/heating-smell/", label: "エアコンの暖房が臭い原因と対処" },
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
