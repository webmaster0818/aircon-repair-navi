import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "中古エアコンの取り付け｜依頼先と料金の目安・部品保有期間10年・事故の注意点を公式情報で確認【2026年12月確認】",
  description:
    "中古エアコンの取り付けについて、くらしのマーケットの相場表示（1台13,500円〜17,000円）、メーカー各社の補修用性能部品の保有期間（製造打ち切り後10年）、NITEの事故の注意喚起を確認し、依頼前の確認事項を整理しました。",
  alternates: { canonical: "/guide/used-aircon-installation/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "中古エアコンの取り付け費用はいくらですか？",
    a: "くらしのマーケットのエアコン取り付けのページでは、相場として1台13,500円〜17,000円が表示されています（2026年12月4日確認）。同ページは「インターネットで購入した中古エアコンの設置を依頼したい」場合も想定しており、標準作業には配管類（4m）の用意・真空引き作業・動作確認が含まれます。設置状況により追加料金がかかる場合があります。",
  },
  {
    q: "家電量販店に中古エアコンの取り付けを頼めますか？",
    a: "当サイトが確認した量販店の公式ページ（コジマ・エディオン・ノジマ）は、いずれも自店での購入時に取り付け工事を受ける説明で、持ち込みの中古品の取り付けを受けるとの記載は見当たりませんでした（2026年12月4日確認）。依頼前に店舗へ直接お問い合わせください。",
  },
  {
    q: "古い中古エアコンを取り付けても大丈夫ですか？",
    a: "ダイキン・日立は、ルームエアコンの補修用性能部品の保有期間を製造打ち切り後10年としています。パナソニックも保有期間の始期は製造を打ち切ったときとしています。製造から年数が経った機種は、故障しても部品がなく修理できない場合があります（2026年12月4日確認）。また、くらしのマーケットの注意事項には「10年以上経過している設備については保障できない場合があります」とあります。",
  },
  {
    q: "自分で取り付けてもよいですか？",
    a: "おすすめできません。NITE（製品評価技術基盤機構）は、エアコンで配線を途中接続したことによる火災事故などが発生しているとして、取り付け・取り外しは専門の知識や資格を有する業者に依頼するよう呼びかけています（2026年12月4日確認）。電気工事を伴う作業は資格が必要です。",
  },
  {
    q: "中古エアコンにも保証はありますか？",
    a: "リユース店の中には取り付けと保証を案内している店舗があります。たとえばトレジャーファクトリー久喜店は、専任の専門業者によるエアコン取付工事を受け、最大で1年間の保証が付くと案内しています（店舗ごとの案内です。2026年12月4日確認）。購入前に保証の期間と範囲を確認してください。",
  },
];

const checks = [
  { item: "製造年", detail: "本体の銘板で確認。補修用性能部品の保有期間はダイキン・日立とも製造打ち切り後10年" },
  { item: "冷媒の種類", detail: "R22を使う古い機種は、環境省の資料でHCFC-22（R22）は2020年1月1日以降生産が禁止されていると記載" },
  { item: "配管・部材", detail: "くらしのマーケットの標準作業は配管類4mの用意を含む。既存配管を使う場合の条件は配管の再利用のガイドを参照" },
  { item: "保証", detail: "販売店の中古品保証の有無と期間。取り付け業者の工事保証とは別" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function UsedAirconInstallationPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/used-aircon-installation/" },
          { name: "中古エアコンの取り付け", href: "/guide/used-aircon-installation/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            中古エアコンの取り付け
            <br className="hidden md:block" />
            依頼先・料金の目安と購入前の確認事項
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            中古エアコンの取り付けは、本体を持ち込みで受ける工事業者に依頼します。くらしのマーケットの相場表示では<strong className="font-semibold text-slate-900">1台13,500円〜17,000円</strong>です。
            ただし、メーカーの補修用性能部品の保有期間は製造打ち切り後10年のため、古い機種は故障時に修理できない場合があります。
            当サイトでは{UPDATED}に、工事の予約サイト・量販店・メーカー・NITE・環境省の公式ページを確認し、依頼先と購入前に確認することを整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>料金の目安：くらしのマーケットの相場表示で1台13,500円〜17,000円（配管4m・真空引き・動作確認を含む）</li>
              <li>量販店の公式ページには、持ち込みの中古品を取り付けるとの記載は見当たらない</li>
              <li>部品の保有期間：ダイキン・日立とも<strong>製造打ち切り後10年</strong></li>
              <li>NITEは配線の途中接続による火災事故を挙げ、取り付けは有資格の業者に依頼するよう呼びかけている</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="where" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">どこに頼めるか</h2>
            <ul className="space-y-3 text-sm leading-7 text-slate-700">
              <li className="rounded-xl border border-slate-200 p-4">
                <span className="font-bold text-slate-900">工事の予約サイト（くらしのマーケット）</span>：エアコン取り付けのページで「インターネットで購入した中古エアコンの設置を依頼したい」場合を想定しています。標準作業は「エアコン本体はお客様が用意」としたうえで、室内機・室外機の設置、配管類（4m）の用意と取り付け、真空引き作業、動作確認などです。相場表示は1台13,500円〜17,000円です。
              </li>
              <li className="rounded-xl border border-slate-200 p-4">
                <span className="font-bold text-slate-900">リユース店の取り付けサービス</span>：トレジャーファクトリーの一部店舗は、専任の専門業者によるエアコン取付工事を受けると案内しています（久喜店では最大で1年間の保証）。店舗ごとの案内のため、購入する店舗で確認してください。
              </li>
              <li className="rounded-xl border border-slate-200 p-4">
                <span className="font-bold text-slate-900">家電量販店</span>：コジマはコジマネットでの注文時に標準取付工事を有料で受け、既存エアコンの移設工事は受けないとしています。エディオン・ノジマも購入時の工事の案内で、持ち込み品の取り付けについての記載は見当たりませんでした。
              </li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              くらしのマーケットでの取り付けの頼み方は<Link href="/guide/kurashi-market-installation/" className="text-sky-700 underline">くらしのマーケットでエアコン取り付けを頼む場合</Link>に、標準工事と追加工事の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に掲載しています。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">購入前・依頼前に確認すること</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>項目</th>
                    <th className={th}>確認の内容</th>
                  </tr>
                </thead>
                <tbody>
                  {checks.map((c) => (
                    <tr key={c.item}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{c.item}</td>
                      <td className={td}>{c.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：ダイキン・日立の公式FAQ、環境省 PRTR ファクトシート、くらしのマーケット（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダイキンは公式コラムで、10年を過ぎると部品がなくなって修理ができなくなる場合もあると説明しています。製造から10年近い中古品は、取り付け費用と合わせて新品との総額で比べることをおすすめします。
              寿命の目安は<Link href="/guide/lifespan/" className="text-sky-700 underline">エアコンの寿命と買い替えの判断</Link>に、配管を再利用できる条件は<Link href="/guide/pipe-reuse/" className="text-sky-700 underline">エアコンの配管は再利用できるか</Link>に掲載しています。
            </p>
          </section>

          <section id="safety" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">NITEの注意喚起：中古品・古い製品の事故</h2>
            <p className="text-sm leading-7 text-slate-700">
              NITE（製品評価技術基盤機構）の2024年5月30日の発表では、2019〜2023年度に古い製品による事故がエアコンで340件ありました。
              エアコンでは、誤った内部洗浄や配線を途中接続したことによる火災事故などが発生しているとし、取り付け・取り外しは専門の知識や資格を有する業者に依頼するよう呼びかけています（{UPDATED}確認）。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              家庭用エアコンのフロン類の回収は、環境省のFAQによるとフロン排出抑制法ではなく家電リサイクル法で義務付けられています。不要になったエアコンの処分は<Link href="/guide/free-collection/" className="text-sky-700 underline">エアコンの無料回収</Link>でご説明しています。
              取り付けに必要な資格は<Link href="/guide/installation-license/" className="text-sky-700 underline">エアコン取り付けに資格は必要か</Link>に掲載しています。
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
              <li>くらしのマーケット「エアコン取り付け」https://curama.jp/aircon-install/</li>
              <li>コジマネット「エアコンの取り付け工事費用詳細」https://www.kojima.net/ec/guide/checkpoint/aircon-check.html</li>
              <li>エディオン よくあるご質問 https://faq.edion.com/kb/article/delivery028/</li>
              <li>ノジマ よくあるご質問（配送・工事）https://www.nojima.co.jp/support/faq/question/delivery_construction/</li>
              <li>ダイキン「エアコンの買替えと修理 どちらがいいの？寿命は何年？」https://www.ac.daikin.co.jp/customercenter/useful/article/7</li>
              <li>日立「補修用性能部品の保有期間」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-30.html</li>
              <li>パナソニック「補修用性能部品の保有期間」https://panasonic.jp/support/repair/warranty.html</li>
              <li>NITE「その“レトロ”ちょっと待った～！」（2024年5月30日）https://www.nite.go.jp/jiko/chuikanki/press/2024fy/prs24053001.html</li>
              <li>環境省 フロン排出抑制法 よくあるご質問 https://www.env.go.jp/earth/furon/faq/index.html</li>
              <li>環境省 PRTR ファクトシート（HCFC-22）https://www.prtr.env.go.jp/factsheet/factsheet/pdf/fc00104.pdf</li>
              <li>トレジャーファクトリー久喜店 https://www.treasure-f.com/shop/814/topics/525010/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/kurashi-market-installation/", label: "くらしのマーケットでエアコン取り付けを頼む場合" },
                { href: "/guide/online-purchase-installation/", label: "エアコンを通販で買う場合の取り付け工事" },
                { href: "/guide/pipe-reuse/", label: "エアコンの配管は再利用できるか" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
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
