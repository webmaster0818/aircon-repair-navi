import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン室外機の錆と塩害対策｜耐塩害仕様の目安（海から約300m〜1km）・錆びたときに点検を頼む目安をメーカー資料で確認【2026年12月確認】",
  description:
    "エアコン室外機の錆と塩害対策を、三菱電機・シャープ・富士通ゼネラル・日立・パナソニックの公式資料で確認しました。耐塩害仕様の適用環境、海沿いでの据え付けと手入れの注意、据付台や取付部品が錆びたときに使用を止めて点検を頼む目安を整理しています。",
  alternates: { canonical: "/guide/outdoor-unit-rust/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "室外機が錆びてもそのまま使えますか？",
    a: "表面の小さな錆と、据付台や吊り金具の錆とでは対応が異なります。日立（RAS-V22Bほか）の取扱説明書は、据付台が極端に錆びていないか、室外機が傾いていないかを確認するよう警告しており、室外機が倒れたり落下したりしてけがの原因になるとしています。三菱電機・パナソニックの取扱説明書も、取付部品が腐食している・ゆるんでいる場合は使用を中止し、販売店に点検を相談するよう記載しています。",
  },
  {
    q: "海の近くでは耐塩害仕様が必要ですか？",
    a: "三菱電機の業務用空調の塗装仕様書（耐塩害仕様）は、耐塩害仕様の適用環境を、潮風が直接当たらず、室外機が雨で洗われる場所、海までの距離が約300mを超え1km以内の場所などとしています。海水の飛沫や潮風に直接さらされる場所には、耐塩害仕様でも設置しないよう求めています。家庭用エアコンの対応機種は販売店でご確認ください。",
  },
  {
    q: "耐塩害仕様なら錆びませんか？",
    a: "錆びないわけではありません。三菱電機は、耐塩害仕様品を使用した場合でも腐食・発錆に対して万全ではないとしています。富士通ゼネラル（AS-ZN253N）も、室外機にさびや腐食を抑える処理を施しているが、据え付け環境によっては必ずしも万全ではないと記載しています。",
  },
  {
    q: "海沿いでは室外機に日除けを付けてもよいですか？",
    a: "三菱電機の耐塩害仕様の留意事項では、外装パネルに付いた塩分などが雨水で洗い流される効果を損なわないよう、日除けなどは取り付けないよう求めています。海から離れた地域の日除けの考え方は「エアコン室外機の設置場所」で整理しています。",
  },
  {
    q: "シャープの「JRA耐塩害仕様」とは何ですか？",
    a: "シャープ（AC-N22ATCほか）の取扱説明書は、「JRA耐塩害仕様」は日本冷凍空調工業会標準規格JRA9002にもとづいていると説明しています。",
  },
];

const care = [
  { item: "設置場所", point: "海水の飛沫や潮風に直接さらされる場所に設置しない。空気熱交換器の面に潮風が直接当たらない向きにする" },
  { item: "日除け", point: "外装に付いた塩分を雨水が洗い流す効果を損なわないよう、日除けなどを付けない" },
  { item: "水平", point: "ベース内に水がたまると腐食が進むため、水抜けを損なわないよう水平に据え付ける" },
  { item: "水洗い", point: "海岸地帯では、付いた塩分を落とすため定期的に水洗いする" },
  { item: "傷の補修", point: "据え付けやメンテナンスでついた傷は補修する" },
  { item: "点検", point: "機器の状態を定期的に点検し、必要に応じて再防錆処理や部品交換を行う" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function OutdoorUnitRustPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/outdoor-unit-rust/" },
          { name: "室外機の錆と塩害対策", href: "/guide/outdoor-unit-rust/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン室外機の錆と塩害対策
            <br className="hidden md:block" />
            点検を頼む目安
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            室外機の錆で特に注意が必要なのは、<strong className="font-semibold text-slate-900">据付台や吊り金具など、室外機を支える部品の錆</strong>です。メーカー各社は、取付部品が腐食している場合は使用を中止して点検を受けるよう案内しています。
            当サイトでは{UPDATED}に、三菱電機・シャープ・富士通ゼネラル・日立・パナソニックの取扱説明書と三菱電機の耐塩害仕様の資料を確認し、錆びたときの判断と海沿いでの対策を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>据付台・取付部品の腐食やゆるみ</strong>は使用を中止して販売店に点検を相談（日立・三菱電機・パナソニック）</li>
              <li>耐塩害仕様の適用環境は<strong>潮風が直接当たらない・海まで約300m超〜1km以内</strong>など（三菱電機の業務用資料）</li>
              <li>耐塩害仕様でも<strong>腐食・発錆に対して万全ではない</strong>（三菱電機・富士通ゼネラル）</li>
              <li>海沿いでは<strong>定期的な水洗い</strong>、日除けを付けない、水平に据え付ける</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">錆びたときに点検を頼む目安</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立の取扱説明書は、警告として「据付台が極端に錆びている、あるいは室外機が傾いたりしていないかを確認する」ことを挙げ、室外機が倒れたり落下したりしてけがなどの原因になるとしています。
              三菱電機（MSZ-ZXVシリーズ）とパナソニック（CS-221CXほか）の取扱説明書も、架台や吊り下げなどの取付部品が腐食している、ゆるんでいるといった症状がある場合は、故障や事故防止のため使用を中止し、電源プラグを抜いて販売店に連絡するよう記載しています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>天吊り・壁面・屋根置きの金具が錆びている：落下のおそれがあるため早めに点検を依頼する</li>
              <li>室外機が傾いている・ぐらつく：据付台の腐食やゆるみを確認してもらう</li>
              <li>外装の小さな錆：三菱電機は、傷は補修し、必要に応じて再防錆処理を行うよう案内しています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              天吊りなどの金具の交換費用は<Link href="/guide/outdoor-unit-ceiling/" className="text-sky-700 underline">室外機の天吊り（公団吊り）の工事費</Link>、修理の依頼先は<Link href="/guide/where-to-repair/" className="text-sky-700 underline">エアコン修理はどこに頼むか</Link>をご覧ください。
            </p>
          </section>

          <section id="salt" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">塩害と耐塩害仕様</h2>
            <p className="text-sm leading-7 text-slate-700">
              富士通ゼネラル（AS-ZN253N）の取扱説明書は、海浜地区など塩分の多い場所を据え付けを避ける場所の一つに挙げています。シャープは、海浜地区・温泉地帯・硫化ガスのある場所では故障の原因になることがあるとしています。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              三菱電機の業務用空調の塗装仕様書（耐塩害仕様・EYNT-14122E）は、耐塩害仕様の適用環境を「潮風にはかからないが、その雰囲気にあるような場所」とし、具体的には室外機が雨で洗われる場所、潮風の当たらないところ、海までの距離が約300mを超え1km以内、室外機が建物の影になる場所を挙げています。
              これより厳しい環境には耐重塩害仕様を使う区分になっており、海岸からの距離の目安は内海・外洋・沖縄や離島で異なり、設置環境によって条件が変わるとしています。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              この資料は業務用空調のものです。家庭用エアコンでは、シャープが「JRA耐塩害仕様室外機」（日本冷凍空調工業会標準規格JRA9002にもとづく）を記載しているように、機種によって耐塩害仕様の有無が異なります。購入時に販売店で対応機種を確認してください。
            </p>
          </section>

          <section id="care" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">海沿いでの据え付けと手入れ</h2>
            <p className="text-sm leading-7 text-slate-700">三菱電機は、耐塩害仕様品でも腐食・発錆に対して万全ではないとして、次の点に留意するよう求めています。</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className={th}>項目</th>
                    <th className={th}>三菱電機の留意事項</th>
                  </tr>
                </thead>
                <tbody>
                  {care.map((c) => (
                    <tr key={c.item}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{c.item}</td>
                      <td className={td}>{c.point}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：三菱電機「塗装仕様書（耐塩害仕様）EYNT-14122E」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              室外機の掃除の手順と注意点は<Link href="/guide/outdoor-unit-cleaning/" className="text-sky-700 underline">エアコンの室外機の掃除方法</Link>に、置き場所の選び方は<Link href="/guide/outdoor-unit-location/" className="text-sky-700 underline">エアコン室外機の設置場所</Link>に掲載しています。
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
              <li>三菱電機「塗装仕様書（耐塩害仕様）EYNT-14122E」https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/C_TEC/eynt-14122-e.pdf</li>
              <li>三菱電機 MSZ-ZXVシリーズ 取扱説明書 https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/k_ibim/MSZ-ZXVxx1-H02.pdf</li>
              <li>シャープ AC-N22ATCほか 取扱説明書 https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf</li>
              <li>シャープ ルームエアコン工事説明書（TINS-B951JBRZ）https://jp.sharp/support/air_con/doc/TINS-B951JBRZ.pdf</li>
              <li>富士通ゼネラル AS-ZN253N 取扱説明書 https://fujitsu-general.com/datafiles/W9322864420-0301_OM_Ja_AS-ZN253N-W.pdf</li>
              <li>日立 RAS-V22Bほか 取扱説明書 https://kadenfan.hitachi.co.jp/support/ra/item/docs/ras_v22b_b.pdf</li>
              <li>パナソニック CS-221CXほか 取扱説明書 https://panasonic.jp/manualdl/p-db/cs/cs_281cx_01.pdf</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/outdoor-unit-location/", label: "エアコン室外機の設置場所" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除方法" },
                { href: "/guide/outdoor-unit-ceiling/", label: "室外機の天吊り（公団吊り）の工事費" },
                { href: "/guide/outdoor-unit-not-working/", label: "エアコンの室外機が動かない原因" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
                { href: "/guide/where-to-repair/", label: "エアコン修理はどこに頼むか" },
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
