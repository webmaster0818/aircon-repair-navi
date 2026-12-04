import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "賃貸でエアコンの穴あけはできるか｜国交省ガイドラインのビス穴の扱いと、URの模様替え承諾の例・退去時の負担【2026年12月確認】",
  description:
    "賃貸住宅でエアコン設置のために壁に穴をあける場合の考え方を、国交省の原状回復ガイドライン（ビス穴は通常損耗）、民法621条、UR都市機構の模様替えの承諾基準で整理しました。",
  alternates: { canonical: "/guide/rental-hole-drilling/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "賃貸でエアコン用の穴を勝手にあけてもよいですか？",
    a: "おすすめしません。配管を通す穴（スリーブ）を新たにあけることは建物に手を加える工事にあたるため、事前に賃貸人（大家・管理会社）の承諾を得てください。たとえばUR都市機構は、エアコンを設置するために壁にスリーブを開けるなどの改装を行う際は、URの承諾が必要としています。",
  },
  {
    q: "エアコン設置で付いたビス穴は退去時に請求されますか？",
    a: "国土交通省の「原状回復をめぐるトラブルとガイドライン（再改訂版）」では、賃借人所有のエアコン設置による壁のビス穴・跡は通常の損耗と考えられるとし、賃貸人の負担に分類しています。民法621条も、通常の使用による損耗と経年変化は賃借人の原状回復義務から除いています。ただし、契約書の特約の内容によって扱いが異なる場合があります。",
  },
  {
    q: "配管用の貫通穴も通常損耗になりますか？",
    a: "国土交通省のガイドラインの例示は「エアコン（賃借人所有）設置による壁のビス穴、跡」で、配管を通すために壁を貫通させた穴の扱いは明記されていません（2026年12月5日確認）。URは、スリーブを開けるなどの模様替えを承諾する際は原則として退去時の原状回復を条件とし、一部を免除するとしています。貫通穴の退去時の扱いは、承諾を得る際に書面で確認しておくことをおすすめします。",
  },
  {
    q: "穴をあけずにエアコンを設置する方法はありますか？",
    a: "既存のスリーブ（配管穴）がある場合はそれを利用できます。UR都市機構の模様替え項目一覧表でも、専用回路コンセント・スリーブ・取付金具がある住戸と、ない住戸を分けて扱っています。スリーブがなく穴をあけられない場合は、窓用エアコンが選択肢になります。",
  },
];

const gl = [
  { item: "エアコン（賃借人所有）設置による壁のビス穴、跡", side: "賃貸人の負担（通常の損耗）", reason: "テレビ等と同様に生活の必需品になっており、設置で生じたビス穴等は通常の損耗と考えられる" },
  { item: "壁等の画鋲、ピン等の穴（下地ボードの張替えは不要な程度）", side: "賃貸人の負担（通常の損耗）", reason: "ポスター等の掲示は通常の生活の範囲と考えられる" },
  { item: "壁等のくぎ穴、ネジ穴（重量物をかけるためで、下地ボードの張替えが必要な程度）", side: "賃借人の負担", reason: "画鋲等に比べて深く範囲も広いため、通常の使用による損耗を超えると判断されることが多い" },
  { item: "クーラー（賃借人所有）から水漏れし、放置したため壁が腐食", side: "賃借人の負担", reason: "保守は所有者が行うべきもので、怠った結果の腐食は善管注意義務違反と判断されることが多い" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function RentalHoleDrillingPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/rental-hole-drilling/" },
          { name: "賃貸でエアコンの穴あけはできるか", href: "/guide/rental-hole-drilling/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            賃貸でエアコンの穴あけはできるか
            <br className="hidden md:block" />
            承諾の取り方と退去時の負担の考え方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            賃貸住宅でエアコン用の穴をあける場合は、<strong className="font-semibold text-slate-900">工事の前に賃貸人（大家・管理会社）の承諾を得る</strong>ことが前提です。
            退去時の負担については、国土交通省のガイドラインがエアコン設置による<strong className="font-semibold text-slate-900">壁のビス穴・跡を通常の損耗（賃貸人の負担）</strong>に分類しています。一方、配管を通す貫通穴の扱いはガイドラインに明記がないため、承諾を得る際に確認しておく必要があります。
            当サイトでは{UPDATED}に、国交省のガイドライン・民法・UR都市機構の資料を確認して整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>既存のスリーブ（配管穴）がある場合は、それを使うのが基本</li>
              <li>新たに穴をあける場合は事前に賃貸人の承諾を得る（URは模様替えの承諾が必要と明記）</li>
              <li>国交省ガイドライン：エアコン（賃借人所有）設置による壁のビス穴・跡は通常の損耗</li>
              <li>配管用の貫通穴の退去時の扱いは明記なし。承諾時に書面で確認する</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="guideline" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">国交省ガイドラインでの壁の穴の扱い</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[700px]">
                <thead>
                  <tr>
                    <th className={th}>ガイドラインの例示</th>
                    <th className={th}>負担の区分</th>
                    <th className={th}>ガイドラインの考え方</th>
                  </tr>
                </thead>
                <tbody>
                  {gl.map((g) => (
                    <tr key={g.item}>
                      <td className={`${td} font-semibold`}>{g.item}</td>
                      <td className={td}>{g.side}</td>
                      <td className={td}>{g.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              民法621条は、賃借人は賃貸借の終了時に損傷を原状に戻す義務を負うとしたうえで、通常の使用によって生じた損耗と経年変化をその対象から除いています。ガイドラインの考え方と合わせると、エアコンの取り付けで生じたビス穴は、通常の範囲であれば退去時に賃借人が負担しないのが原則です。
              ただし、ガイドラインの負担区分は一般的な例示であり、契約書に特約がある場合は内容によって扱いが変わることがあります。
            </p>
          </section>

          <section id="ur" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">承諾の例：UR都市機構の模様替えの基準</h2>
            <p className="text-sm leading-7 text-slate-700">
              UR都市機構の「住まいのしおり」（2020年3月版の掲載ファイル）では、家具の配置換えなどは模様替えにあたらない一方、エアコンを設置するために壁にスリーブを開けるなどの改装や造作を行う際は、URの承諾が必要と記載されています。主な内容は次のとおりです。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>模様替えは、図面やパンフレットを添えて「模様替え等承諾申請書」を提出し、事前に審査・承諾を受ける</li>
              <li>承諾の条件は原則として退去時に自己負担で原状回復すること。ただし一部の模様替えは原状回復を免除</li>
              <li>専用回路コンセント・スリーブ・取付金具がない住戸で、セパレート型エアコンの専用回路コンセント・スリーブ・取付金物を設置する場合は、原状回復義務が「免除」と記載（エアコン用スリーブは室外機が設置可能な居室が対象）</li>
              <li>原状回復を免除された場合でも、退去時にその部分に汚損・破損があれば補修費用を負担する</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              URの基準はUR賃貸住宅のものですが、一般の賃貸住宅でも、どの工事に承諾が要るか、退去時に元に戻す必要があるかを事前に確認するという考え方は参考になります。承諾は口頭ではなく、工事の内容と退去時の扱いを書面に残しておくと、退去時のトラブルを防ぎやすくなります。
            </p>
          </section>

          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">穴あけが必要な場合の進め方</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-2">
              <li><strong>既存の配管穴の有無を確認する</strong>：エアコン用のスリーブやキャップ付きの穴があれば、穴あけは不要です。穴の位置と大きさは<Link href="/guide/pipe-hole-position/" className="text-sky-700 underline">エアコンの配管穴の位置と大きさ</Link>でご確認いただけます。</li>
              <li><strong>契約書の特約を確認する</strong>：設備の設置や原状回復について特約がないかを確認します。</li>
              <li><strong>賃貸人・管理会社に承諾を求める</strong>：穴の位置・大きさ・室外機の置き場所を伝え、退去時に穴をふさぐ必要があるかも確認します。</li>
              <li><strong>工事業者に見積もりを依頼する</strong>：家電量販店によっては木造・モルタル壁の穴あけ1か所を標準工事に含みますが、コンクリート壁の穴あけは追加工事になります。各社の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に掲載しています。</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              分譲マンションの場合は、外壁が共用部分にあたるため管理規約の確認が必要です。詳しくは<Link href="/guide/condo-installation/" className="text-sky-700 underline">マンションでエアコンを取り付けるときの確認事項</Link>をご覧ください。賃貸住宅の備え付けエアコンが故障した場合の費用負担は<Link href="/guide/rental-aircon-repair/" className="text-sky-700 underline">賃貸のエアコンが故障した場合の修理費</Link>でご説明しています。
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
              <li>国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」https://www.mlit.go.jp/common/001016469.pdf</li>
              <li>e-Gov法令検索「民法」第621条 https://laws.e-gov.go.jp/law/129AC0000000089</li>
              <li>UR都市機構「住まいのしおり」居住のご案内（模様替え願・模様替え項目一覧表）https://www.ur-net.go.jp/chintai_portal/kyojyusha/lrmhph000000hlyd-att/202003_jp35-39.pdf</li>
              <li>UR都市機構「エアコンを設置・ご購入される皆さまへ」https://www.UR-net.go.jp/chintai_portal/bjdv9d0000001u3w-att/air_conditioner.pdf</li>
              <li>東京都住宅政策本部「賃貸住宅トラブル防止ガイドライン」https://www.juutakuseisaku.metro.tokyo.lg.jp/fudosan/tintai/310-3/guidelines</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/pipe-hole-position/", label: "エアコンの配管穴の位置と大きさ" },
                { href: "/guide/condo-installation/", label: "マンションでのエアコン取り付け" },
                { href: "/guide/rental-cleaning/", label: "賃貸のエアコンクリーニングは誰が負担するか" },
                { href: "/guide/rental-aircon-repair/", label: "賃貸のエアコンが故障した場合の修理費" },
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/installation-license/", label: "エアコン取り付けに資格は必要か" },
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
