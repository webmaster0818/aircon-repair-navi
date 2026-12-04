import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "マンションでエアコンを取り付けるときの確認事項｜国交省の標準管理規約で見る申請が要る工事・室外機の置き場所・穴あけの扱い【2026年12月確認】",
  description:
    "分譲マンションでエアコンを取り付けるときの確認事項を、国土交通省のマンション標準管理規約（令和7年改正）とメーカー公式資料で整理しました。理事長への申請が要る工事の例、外壁・バルコニーが共用部分であること、室外機の置き場所の注意点をまとめています。",
  alternates: { canonical: "/guide/condo-installation/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "マンションでエアコンを付けるのに管理組合の許可は要りますか？",
    a: "工事の内容とマンションの管理規約によります。国土交通省のマンション標準管理規約（単棟型）第17条は、専有部分の工事のうち共用部分や他の住戸に影響を与えるおそれのあるものは、あらかじめ理事長に申請し、書面（電磁的方法を含む）による承認を受けることとしています。同コメントは、承認が必要な例として「主要構造部に直接取り付けるエアコンの設置」を挙げています。既存の配管穴と室外機置き場を使う交換は扱いが異なることがあるため、お住まいの管理規約・使用細則を管理会社にご確認ください。",
  },
  {
    q: "外壁に新しく配管穴をあけてもよいですか？",
    a: "標準管理規約では、内外壁・床スラブ・柱などは共用部分（別表第2）です。同規約の別添2は、躯体コンクリートへの穿孔やアンカーボルトの打ち込みを伴う工事について、構造安全性への影響を確認するとしています。区分所有者の判断だけではあけられないのが一般的で、管理組合の承認が前提になります。",
  },
  {
    q: "室外機はバルコニーのどこに置いてもよいですか？",
    a: "バルコニーは共用部分で、区分所有者は専用使用権にもとづいて使用します（標準管理規約第14条）。標準管理規約の別添2は、エアコン室外機を置く場合は躯体にボルトなどを打ち込まないかを確認するとしています。また、隣戸との隔板の近くには避難上支障となる物を置けません（消防庁告示）。日立は、集合住宅では管理会社に確認するよう案内しています。",
  },
  {
    q: "申請にはどんな書類が必要ですか？",
    a: "標準管理規約第17条では、設計図・仕様書・工程表を添付した申請書を理事長に提出し、理事会の決議で承認・不承認を決める流れです。実際の様式や提出期限はマンションごとに異なります。工事業者に見積もりを依頼するときに、管理組合へ出す図面や仕様書を用意してもらえるかも確認しておくと手続きが進めやすくなります。",
  },
  {
    q: "室外機を天吊りや壁面に付けると費用は変わりますか？",
    a: "三菱電機は、集合住宅でベランダ置き・窓下置き以外の場所に室外機を設置する場合は追加費用が発生することがあるとしています。天吊りの工事費は「室外機の天吊り（公団吊り）の工事費」に販売店ごとに掲載しています。",
  },
];

const steps = [
  { step: "管理規約・使用細則を読む", detail: "エアコン・室外機・配管穴に関する規定、工事の申請・届出の要否を確認する" },
  { step: "既存の配管穴と室外機置き場を確認", detail: "新築時に用意された配管穴（スリーブ）・室外機置き場・専用コンセントがあるか。あれば使えるかを工事業者に確認する" },
  { step: "工事業者に現地確認と見積もりを依頼", detail: "穴あけ・天吊り・配管延長などの追加工事の有無と、管理組合に出す図面・仕様書の用意を確認する" },
  { step: "必要なら理事長に申請し承認を受ける", detail: "標準管理規約第17条では、設計図・仕様書・工程表を添えて申請し、理事会の決議で承認・不承認を決める" },
  { step: "工事日を管理会社に届け出る", detail: "承認が要らない工事でも、業者の立入りや騒音を事前に届け出る規定がある（標準管理規約第17条第7項）" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function CondoInstallationPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/condo-installation/" },
          { name: "マンションでのエアコン取り付け", href: "/guide/condo-installation/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            マンションでエアコンを取り付けるときの
            <br className="hidden md:block" />
            管理規約と確認事項
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            分譲マンションでは、外壁やバルコニーが<strong className="font-semibold text-slate-900">共用部分</strong>のため、配管穴をあける・室外機を固定するといった工事は管理組合の承認が必要になることがあります。
            当サイトでは{UPDATED}に、国土交通省のマンション標準管理規約（令和7年改正・単棟型）とそのコメント、消防庁告示、日立・三菱電機の公式資料を確認し、工事前に確かめることを整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>共用部分や他の住戸に影響するおそれのある工事は、<strong>理事長に申請し書面で承認</strong>を受ける（標準管理規約第17条）</li>
              <li>承認が要る例に<strong>「主要構造部に直接取り付けるエアコンの設置」</strong>（同コメント）</li>
              <li>内外壁・バルコニーは共用部分。<strong>躯体への穴あけ・ボルト打ち込み</strong>は構造への影響を確認する対象</li>
              <li>実際のルールはマンションごとの管理規約で決まる。<strong>まず管理会社に確認</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="rules" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">標準管理規約での扱い</h2>
            <p className="text-sm leading-7 text-slate-700">
              マンション標準管理規約は、国土交通省が管理規約を作るときの参考として示しているひな形です。多くのマンションの規約はこれをもとにしていますが、内容はマンションごとに異なります。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-2">
              <li><strong>第17条（専有部分の修繕等）</strong>：専有部分の修繕・模様替え・建物に定着する物件の取付けのうち、共用部分や他の専有部分に影響を与えるおそれのあるものは、あらかじめ理事長に申請し、書面による承認を受ける。申請書には設計図・仕様書・工程表を添付し、理事会の決議で承認・不承認を決める。工事後に共用部分などに影響が出た場合は、工事を発注した区分所有者の責任と負担で対応する。</li>
              <li><strong>第17条関係コメント</strong>：承認が必要なものの具体例として、床のフローリング、ユニットバスの設置、<strong>主要構造部に直接取り付けるエアコンの設置</strong>、配管（配線）の枝管の取付け・取替え、間取りの変更などを挙げている。</li>
              <li><strong>別表第2（共用部分の範囲）</strong>：内外壁・界壁・床スラブ・柱・基礎部分・バルコニーなどは共用部分。</li>
              <li><strong>第14条（バルコニー等の専用使用権）</strong>：バルコニーは区分所有者が専用使用権を持つ共用部分として使う。</li>
              <li><strong>別添2</strong>：バルコニーに物を固定する工事で、あらかじめ定められた場所への設置でないものは、避難上の支障・防水層や排水への影響・躯体の損傷を確認するとし、エアコン室外機については躯体にボルトなどを打ち込まないか確認するとしている。躯体コンクリートへの穿孔やアンカーボルトの打込みを伴う工事は、構造安全性への影響を確認する対象。</li>
            </ul>
          </section>

          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">工事までの確認の流れ</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className={th}>順番</th>
                    <th className={th}>確認すること</th>
                    <th className={th}>内容</th>
                  </tr>
                </thead>
                <tbody>
                  {steps.map((s, i) => (
                    <tr key={s.step}>
                      <td className={`${td} whitespace-nowrap`}>{i + 1}</td>
                      <td className={`${td} font-semibold`}>{s.step}</td>
                      <td className={td}>{s.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：国土交通省「令和7年改正マンション標準管理規約（単棟型）」第17条ほか（{UPDATED}確認）。申請の要否・様式はマンションごとの管理規約によります。</p>
          </section>

          <section id="outdoor" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機の置き場所</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機は、集合住宅の室外機の設置方法をベランダ置き・天吊り・壁面付け・窓下置きに分け、ベランダ置き・窓下置き以外は追加費用が発生することがあるとしています。
              日立は、消防法や都道府県の条例を満たす場所に設置し、集合住宅の場合は管理会社に確認するよう案内しています。
              バルコニーの隣戸との隔板には、その近くに避難上支障となる物品を置くことを禁じる旨の表示が求められています（平成17年消防庁告示第3号）。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              団地などで壁に埋込みボルトがある場合、シャープ・富士通ゼネラル・三菱電機の据付説明書は、室内機の据付板を公団用の取付穴に合わせて取り付ける方法を記載しています。
              スペースや日除けの注意点は<Link href="/guide/outdoor-unit-location/" className="text-sky-700 underline">エアコン室外機の設置場所</Link>、天吊りの費用は<Link href="/guide/outdoor-unit-ceiling/" className="text-sky-700 underline">室外機の天吊り（公団吊り）の工事費</Link>をご覧ください。
            </p>
          </section>

          <section id="cost" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">費用と業者選び</h2>
            <p className="text-sm leading-7 text-slate-700">
              穴あけ・配管延長・天吊りなどは、販売店の多くが標準工事とは別の追加工事として料金を定めています。
              販売店ごとの標準工事と追加工事の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に、専用コンセントの要否は<Link href="/guide/dedicated-outlet/" className="text-sky-700 underline">エアコンの専用コンセント</Link>に、配管穴の大きさと位置は<Link href="/guide/pipe-hole-position/" className="text-sky-700 underline">エアコンの配管穴の位置と大きさ</Link>に掲載しています。
              賃貸マンションの場合は、管理規約ではなく貸主・管理会社の承諾が必要です。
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
              <li>国土交通省「令和7年改正マンション標準管理規約（単棟型）」および同コメント https://www.mlit.go.jp/jutakukentiku/house/content/002048165.pdf</li>
              <li>総務省消防庁「特定共同住宅等の構造類型を定める件（平成17年消防庁告示第3号）」https://www.fdma.go.jp/laws/kokuji/post39/</li>
              <li>日立「エアコン（室外機）の設置に必要な寸法や条件を教えてください。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-5.html</li>
              <li>三菱電機「失敗しない！エアコン選びと設置のポイント」https://www.mitsubishielectric.co.jp/home/kirigamine/special/erabikata/</li>
              <li>三菱電機 ルームエアコン据付説明書（JG79A863H01）https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IM/jg79a863h01.pdf</li>
              <li>シャープ ルームエアコン工事説明書（TINS-B951JBRZ）https://jp.sharp/support/air_con/doc/TINS-B951JBRZ.pdf</li>
              <li>富士通ゼネラル ルームエアコン据付説明書 https://www.fujitsu-general.com/jp/support/downloads/data/aircon/installation/inst-9332947182-01.pdf</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/pipe-hole-position/", label: "エアコンの配管穴の位置と大きさ" },
                { href: "/guide/outdoor-unit-location/", label: "エアコン室外機の設置場所" },
                { href: "/guide/outdoor-unit-ceiling/", label: "室外機の天吊り（公団吊り）の工事費" },
                { href: "/guide/dedicated-outlet/", label: "エアコンの専用コンセント" },
                { href: "/guide/rental-aircon-repair/", label: "賃貸のエアコンが故障したとき" },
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
