import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "賃貸のエアコンクリーニングは誰が負担するか｜国交省ガイドライン・東京都ガイドラインと特約の有効要件、退去時の確認点【2026年12月確認】",
  description:
    "賃貸住宅のエアコンクリーニング費用の負担を、国土交通省と東京都のガイドラインで確認しました。喫煙等の臭いがなければ内部洗浄は貸主負担が目安ですが、特約がある場合は内容で判断されます。特約の3要件、国民生活センターの相談事例、入居中に頼む前の確認点を掲載しています。",
  alternates: { canonical: "/guide/rental-cleaning/" },
};

const UPDATED = "2026年12月2日";

const faqs = [
  {
    q: "賃貸のエアコンクリーニング代は入居者の負担ですか？",
    a: "国土交通省のガイドラインでは、エアコンの内部洗浄は「喫煙等による臭い等が付着していない限り」賃貸人（貸主）負担とすることが妥当とされています。ただし、契約にエアコンクリーニング特約がある場合は、特約の内容が有効かどうかで判断されます。まず契約書と重要事項説明書をご確認ください（2026年12月2日確認）。",
  },
  {
    q: "契約書に「退去時のエアコンクリーニング費用は借主負担」とあれば払う必要がありますか？",
    a: "特約が有効であれば支払うことになります。国土交通省のガイドラインは、借主に特別の負担を課す特約の要件として、①特約の必要性と客観的・合理的理由があり暴利的でないこと、②借主が通常の原状回復義務を超える負担を認識していること、③借主が義務負担の意思表示をしていることの3点を挙げています。",
  },
  {
    q: "入居中に自分でエアコンクリーニングを頼んでもよいですか？",
    a: "備え付けのエアコンは貸主の所有物のため、事前に管理会社または大家に連絡することをおすすめします。国民生活センターは、入居時に設置されていた機器の不具合はすぐに貸主側に連絡して相談するよう呼びかけ、貸主側に無断で修繕を行うと退去時の原状回復の際にトラブルになる可能性があるとしています。",
  },
  {
    q: "タバコを吸っていた場合はどうなりますか？",
    a: "国土交通省のガイドラインでは、喫煙等によりクロス等がヤニで変色したり臭いが付着したりしている場合は、通常の使用による汚損を超えると判断される場合が多いとされています。エアコンの内部洗浄も「喫煙等の臭いなどが付着していない場合」が貸主負担の条件です。",
  },
  {
    q: "クリーニング費用で困ったときはどこに相談できますか？",
    a: "消費者ホットライン「188」で最寄りの消費生活センター等につながります。国民生活センターによると、賃貸住宅の原状回復の相談は2025年度に14,711件寄せられています（2026年7月31日更新のページで確認）。",
  },
];

const cases = [
  { item: "エアコンの内部洗浄（喫煙等の臭いなどが付着していない場合）", who: "貸主", src: "国交省 別表1・別表3／東京都" },
  { item: "全体のハウスクリーニング（借主が通常の清掃をしている場合）", who: "貸主", src: "国交省 別表1" },
  { item: "エアコン（借主所有）設置による壁のビス穴・跡", who: "貸主", src: "国交省 別表1・別表3／東京都" },
  { item: "タバコ等のヤニ・臭い（クロス等の変色・臭いの付着）", who: "借主", src: "国交省 別表1・別表3" },
  { item: "クーラー（借主所有）から水漏れし、放置したため壁が腐食", who: "借主", src: "国交省 別表1／東京都" },
  { item: "クーラー（貸主所有）から水漏れし、借主が放置したため壁が腐食", who: "借主（通常損耗を超えると判断されることが多い）", src: "国交省 別表1" },
];

export default function RentalCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/rental-cleaning/" },
          { name: "賃貸のエアコンクリーニングは誰が負担するか", href: "/guide/rental-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            賃貸のエアコンクリーニングは誰が負担するか
            <br className="hidden md:block" />
            ガイドラインの目安と特約の確認点
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            賃貸住宅のエアコンクリーニング費用は、<strong className="font-semibold text-slate-900">喫煙等の臭いがなければ貸主負担というのがガイドライン上の目安</strong>です。
            ただし、契約にエアコンクリーニング特約がある場合は、その内容が有効かどうかで負担が変わります。
            当サイトでは{UPDATED}に、国土交通省・東京都のガイドライン、民法の条文、国民生活センターの相談事例を確認しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">賃貸のエアコンクリーニングの要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>内部洗浄：<strong>喫煙等の臭いなどがなければ貸主負担</strong>が目安（国交省・東京都）</li>
              <li>特約：<strong>実務でよく結ばれる</strong>（国交省 参考資料）。有効かどうかは3つの要件で判断</li>
              <li>入居中に頼む場合：<strong>事前に管理会社・大家へ連絡</strong>（無断の対応は退去時のトラブルのもと）</li>
              <li>困ったとき：<strong>消費者ホットライン188</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="guideline" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">国土交通省ガイドラインでのエアコン内部洗浄の扱い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」は、エアコンの内部洗浄について次のように考え方を示しています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              喫煙等による臭い等が付着していない限り、通常の生活において必ず行うとまでは言い切れず、賃借人の管理の範囲を超えているので、賃貸人負担とすることが妥当と考えられる。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」別表1（冊子p.21）（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              民法第621条も、借主の原状回復義務から「通常の使用及び収益によって生じた賃借物の損耗並びに賃借物の経年変化」を除いています。
              なお、同ガイドラインは、クリーニングについては経過年数を考慮せず、借主が通常の清掃を実施していない場合は清掃費用相当分を借主負担とするとしています。
            </p>
          </section>

          <section id="cases" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコンに関する負担区分の一覧</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">国土交通省・東京都のガイドラインにあるエアコン関連の項目を、当サイトで表に整理しました。いずれも特約がない場合の目安です。</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">項目</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">負担の目安</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">資料</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((r) => (
                    <tr key={r.item}>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.item}</td>
                      <td className="border border-slate-300 px-3 py-2 font-semibold align-top">{r.who}</td>
                      <td className="border border-slate-300 px-3 py-2 text-xs leading-6 align-top">{r.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：国土交通省ガイドライン 別表1・別表3、東京都「賃貸住宅トラブル防止ガイドライン」第4版（{UPDATED}確認）</p>
          </section>

          <section id="tokuyaku" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エアコンクリーニング特約がある場合</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              国土交通省が令和5年3月に公表した参考資料では、実務で締結されることが多い特約として「ハウスクリーニング特約、エアコンクリーニング特約」が挙げられています。
              東京都のガイドラインも、過剰な金額でなければ、当事者間の合意によってハウスクリーニング費用を借主負担とする特約を結ぶことは有効と考えるのが一般的としています。
            </p>
            <p className="text-sm leading-7 text-slate-700 mb-3">国土交通省のガイドラインは、借主に特別の負担を課す特約の要件を次のように示しています。</p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              ① 特約の必要性があり、かつ、暴利的でないなどの客観的、合理的理由が存在すること<br />
              ② 賃借人が特約によって通常の原状回復義務を超えた修繕等の義務を負うことについて認識していること<br />
              ③ 賃借人が特約による義務負担の意思表示をしていること
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」（冊子p.6〜7）（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              同ガイドラインのQ&amp;A（Q16）は、クリーニング特約の有効・無効は、借主が負担する内容・範囲が示されているか、通常損耗分も負担させる趣旨と範囲が明記または口頭で説明されているか、費用として妥当か等の点から判断されるとしています。
              退去時の専門業者による清掃費2万5000円（消費税別）の特約が有効とされた例（東京地裁平成21年9月18日判決）と、「ルームクリーニングに要する費用は賃借人が負担する」との記載だけでは通常損耗まで負担させる特約とはいえないとされた例（東京地裁平成21年1月16日判決）が紹介されています。
            </p>
          </section>

          <section id="kokusen" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">国民生活センターに寄せられた相談事例</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li>
                入居時に初期費用としてエアコンクリーニング代約2万円を支払っていたのに、退去時にも原状回復費用約6万円のうちエアコンクリーニング費用として2万円を請求された（2025年10月受付。国民生活センター 2026年2月17日公表）。
              </li>
              <li>
                契約書にはエアコンの清掃代は「室内に喫煙の形跡が残っている場合のみ」と記載されていたのに、喫煙していない借主のクリーニング代にエアコンの清掃代が含まれていた（2022年4月受付。同 2023年2月1日公表）。
              </li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              国民生活センターは、契約時にハウスクリーニング費用をどちらが負担するのかなど、退去する際の費用負担に関する事項を必ず確認するよう呼びかけています。
            </p>
          </section>

          <section id="during" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">入居中にエアコンクリーニングを頼む前の確認点</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>エアコンが設備かどうか</strong>：東京都のガイドラインは、前の居住者が置いていったエアコンなど契約書に付帯設備として記載されていないものは貸主負担とならないケースもあるとして、重要事項説明書や契約書での確認を求めています。</li>
              <li><strong>管理会社・大家への連絡</strong>：備え付けのエアコンは貸主の所有物です。業者に依頼する前に連絡し、費用の負担や業者の指定があるかをご確認ください。</li>
              <li><strong>故障や水漏れに気づいたら</strong>：民法第615条は、賃借物が修繕を要するときは借主が遅滞なく貸主に通知しなければならないとしています。故障時の負担は<Link href="/guide/rental-aircon-repair/" className="text-sky-700 underline">賃貸のエアコンが故障した場合の修理費の負担</Link>に掲載しています。</li>
              <li><strong>日ごろの手入れ</strong>：東京都のガイドラインは、退去時の清掃のチェックポイントとして「エアコンのフィルター」の清掃を挙げています。</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              自分で費用を負担して依頼する場合の業者の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>に掲載しています。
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
            <p className="mt-3 text-xs leading-6 text-slate-400">※本記事はガイドライン等の公表資料をもとにした一般的な目安です。個別の契約の有効性は、契約内容や事情により判断が異なります。</p>
          </section>

          <section id="sources" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」https://www.mlit.go.jp/common/001016469.pdf</li>
              <li>国土交通省 原状回復ガイドライン 参考資料（令和5年3月）https://www.mlit.go.jp/jutakukentiku/house/content/001611293.pdf</li>
              <li>東京都住宅政策本部「賃貸住宅トラブル防止ガイドライン」第4版 https://www.juutakuseisaku.metro.tokyo.lg.jp/fudosan/tintai/310-3/guidelines</li>
              <li>民法 第615条・第621条 e-Gov法令検索 https://laws.e-gov.go.jp/law/129AC0000000089</li>
              <li>国民生活センター 賃貸住宅の原状回復トラブルにご注意！（2026年2月17日）https://www.kokusen.go.jp/news/data/n-20260217_1.html</li>
              <li>国民生活センター 報告書（2023年2月1日）https://www.kokusen.go.jp/pdf/n-20230201_2.pdf</li>
              <li>国民生活センター 賃貸住宅の原状回復トラブル（相談件数）https://www.kokusen.go.jp/soudan_topics/data/chintai.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/rental-aircon-repair/", label: "賃貸のエアコンが故障した場合の修理費の負担" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度" },
                { href: "/guide/diy-cleaning/", label: "エアコンを自分で掃除する方法" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗とトラブル" },
                { href: "/guide/smell/", label: "エアコンの臭いの原因と対処" },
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
