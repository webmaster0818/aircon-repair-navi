import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "くらしのマーケットでエアコン取り付けを頼む場合｜相場表示・標準工事の範囲・キャンセル料・補償を公式で確認【2026年12月確認】",
  description:
    "くらしのマーケットのエアコン取り付けについて、公式ページを確認しました。相場の表示は1台13,500円〜17,000円で、配管4m・真空引き・アース接続などが標準工事に含まれます。キャンセル料（5日前まで無料・当日100%）と12月31日で終了した損害賠償補償制度、家電量販店の標準工事費との比較も掲載しています。",
  alternates: { canonical: "/guide/kurashi-market-installation/" },
};

const UPDATED = "2026年12月1日";

const faqs = [
  {
    q: "くらしのマーケットのエアコン取り付けの料金はいくらですか？",
    a: "くらしのマーケットのエアコン取り付けのページでは「エアコン取り付けの相場 1台 ¥13,500〜¥17,000」と表示されています（2026年12月1日確認）。料金は出店者（店舗）ごとに設定されており、配管が4mを超える場合やコンクリート壁の穴あけ、専用コンセントが近くにない場合などは追加料金になることがあると説明されています。",
  },
  {
    q: "標準工事には何が含まれますか？",
    a: "公式ページの標準的な作業内容には、配管パイプ・連絡電線・ドレンホースの設置、室外機据え置き台の設置、壁の配管穴開け（木造・モルタル・石膏・ALC）、配管類の用意（4m）、アース接続、真空引き作業、動作確認、作業場所の簡易清掃が挙げられています。エアコン本体は利用者が用意します（2026年12月1日確認）。",
  },
  {
    q: "予約をキャンセルするとキャンセル料はかかりますか？",
    a: "くらしのマーケットのキャンセルポリシーでは、役務提供日の5日前までは無料、4日前〜2日前は予約金額の25%、前日までは50%、当日は100%です。予約確定から48時間以内のキャンセルは無料ですが、会員登録時から起算して年3回までとされています（2026年12月1日確認）。",
  },
  {
    q: "工事でトラブルがあった場合の補償はありますか？",
    a: "くらしのマーケットの損害賠償補償制度は、2026年12月31日午後4時で終了しました（2027年1月1日確認）。対象になり得るのは、終了時刻までに起き、同じ時刻までに店舗から運営会社へ届出があった事故だけです。12月に予約した場合でも、1月以降に受ける作業は対象外です。店舗が独自に保険へ加入している場合もあるため、予約前にメッセージで加入の有無と補償の内容をご確認ください。",
  },
  {
    q: "当日や翌日の取り付けを予約できますか？",
    a: "くらしのマーケットのFAQでは、予約時の希望日時について「当日・翌日は選択できません」と案内されており、希望する場合は「このサービスについて質問する」から店舗に問い合わせるよう説明されています（2026年12月1日確認）。急ぎの場合は、家電量販店など他の依頼先もご検討ください。",
  },
];

const compare = [
  { who: "くらしのマーケット（相場の表示）", fee: "1台 13,500円〜17,000円", note: "出店者ごとに料金が異なる。表示に集計時点・算出方法の注記なし", checked: "2026年12月1日" },
  { who: "ヨドバシカメラ（標準工事費）", fee: "3.9kWまで 14,300円から", note: "配管4m未満（露出タイプのみ）", checked: "2026年11月22日" },
  { who: "ケーズデンキ（標準工事費）", fee: "4.0kWまで 18,700円", note: "配管4mまで。エアコンの販売に設置工事が必須", checked: "2026年11月22日" },
  { who: "ビックカメラ（標準工事費）", fee: "4.0kW以下 18,700円", note: "同社でエアコンを購入した場合の料金", checked: "2026年11月22日" },
  { who: "コジマ（標準工事費）", fee: "2.2〜4.9kW 18,700円", note: "配管4mまで（露出タイプのみ）", checked: "2026年11月22日" },
];

export default function KurashiMarketInstallationPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/kurashi-market-installation/" },
          { name: "くらしのマーケットでエアコン取り付けを頼む場合", href: "/guide/kurashi-market-installation/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            くらしのマーケットでエアコン取り付けを頼む場合
            <br className="hidden md:block" />
            相場表示・標準工事の範囲・キャンセル料・補償
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-01">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            くらしのマーケットのエアコン取り付けは、<strong className="font-semibold text-slate-900">出店者（店舗）を選んで予約し、エアコン本体は利用者が用意する</strong>仕組みです。
            公式ページの相場の表示は1台13,500円〜17,000円で、家電量販店4社の標準工事費（14,300円〜18,700円）と近い水準です。
            本記事では、当サイトが{UPDATED}にくらしのマーケットの公式ページで確認した標準工事の範囲・キャンセル料・補償の条件をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">くらしのマーケットのエアコン取り付けの要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>相場の表示：<strong>1台 13,500円〜17,000円</strong>（料金は店舗ごとに異なる）</li>
              <li>標準工事：<strong>配管4m・真空引き・アース接続・動作確認</strong>などを含む</li>
              <li>キャンセル料：<strong>5日前まで無料、4日前〜2日前25%、前日まで50%、当日100%</strong></li>
              <li>補償：<strong>損害賠償補償制度は2026年12月31日で終了</strong>（2027年1月1日確認）。店舗独自の保険の有無を予約前に確認</li>
              <li>予約：<strong>当日・翌日は選択できない</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金の目安と家電量販店との比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              くらしのマーケットの相場の表示と、当サイトが<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>で確認した家電量販店4社の標準工事費（税込）を並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">依頼先</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">料金</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">条件・注記</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">確認日</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map((r) => (
                    <tr key={r.who}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold align-top">{r.who}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.fee}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.note}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top text-xs">{r.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※くらしのマーケットの金額は公式ページの「エアコン取り付けの相場」の表示で、集計の時点や算出方法の注記はありません。実際の料金は予約する店舗のページでご確認ください。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              くらしのマーケットは、エアコン本体を通販などで購入し、取り付け工事だけを依頼したい場合の選択肢になります。
              家電量販店では、ケーズデンキのようにエアコンの販売に設置工事が必須の店舗や、ビックカメラのように自社で購入した場合の料金としている店舗があります。通販で購入した場合の工事の頼み方は<Link href="/guide/online-purchase-installation/" className="text-sky-700 underline">通販で買う場合の取り付け工事</Link>に掲載しています。
            </p>
          </section>

          <section id="scope" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">標準工事に含まれる作業と追加料金になる場合</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              くらしのマーケットのエアコン取り付けのページには、表示されている料金に含まれる作業として次の項目が挙げられています。
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
              <li>配管パイプ・連絡電線・ドレンホースの設置</li>
              <li>室外機据え置き台（プラロックなど）の設置</li>
              <li>壁の配管穴開け（木造・モルタル・石膏・ALC）</li>
              <li>配管類の用意（4m）と取り付け</li>
              <li>アース接続・真空引き作業・動作確認・作業場所の簡易清掃</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              同ページでは、室内機と室外機が4m以上離れている場合、穴を開ける壁がコンクリートやタイルの場合、エアコンの電力に応じた専用コンセントが近くにない場合などは料金が追加になることがあると説明されています。
              また、エアコンの取り付けには電気工事士の資格が必要な電気工事が伴うことが多いと記載されています。店舗ページで追加料金の項目と、保有資格の記載をご確認ください。
              真空引きの指定は<Link href="/guide/vacuum-pumping/" className="text-sky-700 underline">エアコンの真空引きとは</Link>、配管カバーは<Link href="/guide/piping-cover/" className="text-sky-700 underline">エアコンの配管カバーは必要か</Link>に掲載しています。
            </p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">予約から支払いまでの流れ</h2>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>店舗を選んで予約リクエスト</strong>：希望日時を選びます。FAQでは、当日・翌日は選択できないと案内されています</li>
              <li><strong>予約成立</strong>：店舗が作業日時を確定させると予約が成立します</li>
              <li><strong>作業・支払い</strong>：予約時に選んだ方法で支払います。支払い方法はオンラインカード決済・後払い決済・現金払いがあり、対応している方法は店舗やカテゴリによって異なります。支払い回数は一括払いのみです。PayPayなどのQRコード決済は「現金」を選ぶよう案内されています</li>
            </ol>
          </section>

          <section id="cancel" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">キャンセル料の規定</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              くらしのマーケットのキャンセルポリシーは、店舗ごとのキャンセルポリシーより優先されると記載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[420px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">キャンセルの時期</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">キャンセル料</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["予約確定から48時間以内", "無料（会員登録時から起算して年3回まで）"],
                    ["役務提供日の5日前まで", "無料"],
                    ["4日前〜2日前", "予約金額の25%"],
                    ["前日まで", "予約金額の50%"],
                    ["当日", "予約金額の100%"],
                  ].map(([t, f]) => (
                    <tr key={t}>
                      <td className="border border-slate-300 px-3 py-2">{t}</td>
                      <td className="border border-slate-300 px-3 py-2">{f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="guarantee" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">損害賠償補償制度の終了と条件</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>この制度は2026年12月31日午後4時で終了しました</strong>（公式のお知らせ・2027年1月1日確認）。終了時刻までに起き、同じ時刻までに店舗から届出があった事故だけが対象になり得ます</li>
              <li><strong>12月に予約しても、1月以降に受ける作業は対象外です</strong>。店舗が独自に加入している保険の有無を、予約前にメッセージでご確認ください</li>
              <li>くらしのマーケット経由で予約した作業で問題が発生した場合、修理費用などを<strong>店舗に対して最高1億円</strong>まで補償する制度でした。年間の補償限度額であり、必ず1億円が補償されるものではないと記載されています</li>
              <li>対象は<strong>2025年1月1日以降に発生した事故</strong>で、補償の可否は保険会社（三井住友海上火災保険株式会社）の審査で決まります</li>
              <li>エアコンの配線ミスで作業後に出火した例では、<strong>支払限度額500万円（1事故）</strong>が適用されると例示されています</li>
              <li>作業後に<strong>店舗が作業を加えた物そのもの</strong>が損壊した場合は対象外です</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              取り付け後に水漏れや冷えないなどの不具合が出た場合の対処は<Link href="/guide/installation-trouble/" className="text-sky-700 underline">取り付け工事のトラブルの対処</Link>に、くらしのマーケットでエアコン修理を依頼する場合の仕組みは<Link href="/company/kurashi-market" className="text-sky-700 underline">くらしのマーケットのエアコン修理</Link>に掲載しています。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">店舗を選ぶときの確認点</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              くらしのマーケットのFAQでは、資格・許認可の状況は各店舗が管理していると案内されています。予約前に次の点を店舗ページやメッセージでご確認いただくと安心です。
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li>電気工事士の資格の記載があるか（専用コンセントの工事が必要になりそうな場合は特に）</li>
              <li>配管の延長・化粧カバー・穴あけなど、追加料金の項目と金額</li>
              <li>既存エアコンの取り外し・処分を同時に依頼できるか</li>
            </ol>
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
              <li>くらしのマーケット エアコン取り付け https://curama.jp/aircon-install/</li>
              <li>くらしのマーケット キャンセルポリシー https://curama.jp/cancel-policy/announce/</li>
              <li>くらしのマーケット 損害賠償補償制度 https://curama.jp/guarantee/</li>
              <li>くらしのマーケット「損害賠償補償制度」終了のお知らせ（2027年1月1日確認）https://faq.curama.jp/docs/user/trouble-and-compensation/compensation-policy-end</li>
              <li>くらしのマーケット よくある質問（予約）https://faq.curama.jp/docs/user/reservation/</li>
              <li>くらしのマーケット よくある質問（支払いについて）https://faq.curama.jp/docs/user/payment/</li>
              <li>くらしのマーケット よくある質問（店舗の探し方）https://faq.curama.jp/docs/user/finding-service-providers/</li>
              <li>家電量販店4社の標準工事費：当サイト「エアコン取り付け費用」（2026年11月22日に各社公式ページで確認）</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/online-purchase-installation/", label: "通販で買う場合の取り付け工事" },
                { href: "/guide/installation-trouble/", label: "取り付け工事のトラブルの対処" },
                { href: "/guide/vacuum-pumping/", label: "エアコンの真空引きとは" },
                { href: "/company/kurashi-market", label: "くらしのマーケットのエアコン修理" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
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
