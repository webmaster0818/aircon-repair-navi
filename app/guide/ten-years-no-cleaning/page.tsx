import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンを10年掃除していない場合｜業者12社の受付条件と故障時の補償【2026年12月確認】",
  description:
    "10年間掃除していないエアコンも、正常に動いていればクリーニングを受ける業者はあります。ただし12社の公式サイトを確認すると、10社が製造や購入からの年数を条件にし、6社は8〜10年を過ぎた機種の故障を補償しないとしています。各社の条件と、買い替えとの判断の目安を掲載しています。",
  alternates: { canonical: "/guide/ten-years-no-cleaning/" },
};

const UPDATED = "2026年12月24日";

const faqs = [
  {
    q: "10年掃除していないエアコンでもクリーニングを頼めますか？",
    a: "頼める場合と断られる場合があります。おそうじ本舗は「古いエアコンでも不具合なく稼働しているものであれば、ほとんどの場合クリーニングいたします」としつつ、製造から9年以上の機種は断る場合や保証できない場合があると記載しています。カジタクは10年以上の機種を当日断る場合がある（施工しなかった場合は全額返金）、パナソニックは購入から10年以上の機種は対応できない場合がある、としています。ダスキンとヤマダデンキは年数を示していません（いずれも2026年12月24日確認）。",
  },
  {
    q: "10年掃除していないと電気代はどれくらい変わりますか？",
    a: "資源エネルギー庁の省エネポータルサイトでは、フィルターが目詰まりしたエアコン（2.5kW）とフィルターを月1〜2回清掃した場合を比べ、年間で約37.90kWh・約1,170円の節約になるとしています（目詰まりによる風量低下率を20％と想定）。内部の汚れによる差を示した公的な数値は、当サイトでは確認できていません。",
  },
  {
    q: "古いエアコンのクリーニングで壊れた場合は補償されますか？",
    a: "補償されない業者が多くあります。当サイトが確認した12社のうち6社が、一定の年数を過ぎた機種を補償の対象外としています。基準は清風が製造から約8年、おそうじ本舗・CaSy・ユアマイスターが9年、おそうじ革命が10年、おそうじLaboが製造終了から約10年です（2026年12月23〜24日確認）。依頼前に、室内機の製造年と補償の範囲を業者に確認してください。",
  },
  {
    q: "クリーニングと買い替えのどちらがよいですか？",
    a: "正常に動いていて、カビ臭さや風量の低下が気になる程度であれば、クリーニングで改善が見込めます。一方、冷えない・異音がする・水漏れが続くなど故障の症状がある場合は、クリーニングでは直りません。製造から10年前後の機種は部品の保有期間が終わっている可能性があるため、修理と買い替えを比較したうえでご判断ください。",
  },
  {
    q: "自分で内部を洗浄してもよいですか？",
    a: "お控えください。NITE（製品評価技術基盤機構）は、誤った内部洗浄方法による火災事故が2019年度までの5年間に20件発生したと公表し、内部洗浄は正しい知識を持った業者に依頼するよう呼びかけています。ご自身でできるのはフィルターなどメーカーが案内する範囲のお手入れです。",
  },
];

type Row = { name: string; rule: string; accept: string; cover: string };

const rows: Row[] = [
  {"name": "清風", "rule": "製造から約8年", "accept": "洗浄は可能。「古いタイプのエアコンでも洗浄は可能です」", "cover": "補償なし（約8年経過した機種）"},
  {"name": "ベアーズ", "rule": "製造後8年以上", "accept": "「経年劣化の具合により、清掃をお断りさせていただく場合もございます」", "cover": "純正部品ではなく、代替品での対応になる場合あり"},
  {"name": "おそうじ本舗", "rule": "製造から9年以上", "accept": "断る場合あり。FAQでは「不具合なく稼働しているものであれば、ほとんどの場合クリーニングいたします」", "cover": "本体交換などの補償の対象外"},
  {"name": "CaSy", "rule": "製造から9年以上", "accept": "年数で断る旨の記載は確認できず", "cover": "補償なし"},
  {"name": "ユアマイスター", "rule": "製造後9年以上", "accept": "「作業をお断りする場合もございます」", "cover": "補償なし（9年未満が条件）"},
  {"name": "おそうじ革命", "rule": "製造から10年以上", "accept": "「対応可能な場合が多い」が、年式により事前の確認が必要", "cover": "補償なし"},
  {"name": "アールクリーニング", "rule": "10年以上", "accept": "年数で断る旨の記載は確認できず", "cover": "「保障できない場合があります」。製造から10年未満は、洗浄が原因の故障を保証"},
  {"name": "カジタク", "rule": "10年以上", "accept": "当日断る場合あり。施工しなかった場合は全額返金", "cover": "エアコンの年数による補償の記載は確認できず"},
  {"name": "パナソニック", "rule": "購入から10年以上", "accept": "対応できない場合あり", "cover": "年数による補償の記載は確認できず"},
  {"name": "おそうじLabo", "rule": "製造終了から約10年", "accept": "年数で断る旨の記載は確認できず", "cover": "補償なし（故意・重大な過失を除く）"},
  {"name": "ダスキン", "rule": "年数の記載なし", "accept": "「製造後、長期間経過している機種」は断る場合あり", "cover": "年数による補償の記載は確認できず"},
  {"name": "ヤマダデンキ", "rule": "年数の記載なし", "accept": "設置場所や状況により対応できない場合あり", "cover": "年数による補償の記載は確認できず"},
];

export default function TenYearsNoCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/ten-years-no-cleaning/" },
          { name: "10年掃除していないエアコン", href: "/guide/ten-years-no-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンを10年掃除していない場合
            <br className="hidden md:block" />
            業者の受付条件とクリーニングか買い替えかの判断
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-24">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            10年間掃除していないエアコンでも、<strong className="font-semibold text-slate-900">正常に動いていればクリーニングを受け付ける業者はあります</strong>。
            ただし、主要12社の公式サイトを確認したところ、<strong className="font-semibold text-slate-900">10社が製造や購入からの年数を条件にし、うち6社は8〜10年を過ぎた機種の故障を補償しない</strong>としています（2026年12月23〜24日確認）。
            10年たったエアコンでは、「受けてもらえるか」と「壊れたときに補償されるか」を分けて確認することが大切です。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">先に確認していただきたい3点</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>室内機の銘板（側面などのシール）で<strong>製造年</strong>を確認する</li>
              <li>冷えない・異音・水漏れなど<strong>故障の症状がないか</strong>を確認する（クリーニングでは直りません）</li>
              <li>依頼先に<strong>年数による受付条件と、作業が原因で故障した場合の補償</strong>を確認する</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="accept" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">古いエアコンの受付条件と補償：主要12社の公式の記載</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の公式ページにある、製造年・購入年による条件を、基準の年数が短い順に並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">事業者</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">年数の条件</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">作業の受付</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">作業で故障した場合の補償</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.name}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.rule}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.accept}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top">{r.cover}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}に各社の公式ページで確認（おそうじLabo・ユアマイスターは12月23日）。条件は変更されることがあります。スマートフォンでは表を横に動かしてご覧ください。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              年数の記載がない業者でも、訪問時の状態確認で断られる場合があります。
              おそうじ本舗は年数で断る理由を「メーカーが部品の製造を終了しておりますので」と説明しています。
              10年前後の機種は、作業中に部品が破損した場合に交換部品が手に入らない可能性があるためです。清風やユアマイスターも、補償しない理由としてメーカーの部品がなくなることを挙げています。
              各社の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>に掲載しています。
            </p>
          </section>

          <section id="effect" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">掃除をしないことによる電気代の差（公的な試算）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              （2026年11月21日確認）資源エネルギー庁の省エネポータルサイトは、フィルターを月に1〜2回清掃した場合の省エネ効果を次のように示しています（目詰まりによる風量低下率を20％と想定）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">エアコンの能力</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">年間の省エネ量</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">年間の節約額</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="border border-slate-300 px-3 py-2">2.5kW</td><td className="border border-slate-300 px-3 py-2">37.90kWh</td><td className="border border-slate-300 px-3 py-2">約1,170円</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2">4.0kW</td><td className="border border-slate-300 px-3 py-2">40.30kWh</td><td className="border border-slate-300 px-3 py-2">約1,250円</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              当サイトの試算では、この差が10年間続いた場合、2.5kWで約11,700円、4.0kWで約12,500円になります（単価・使用条件は資源エネルギー庁の想定のまま、10倍した目安です）。
              ただし、これは<strong>フィルターの目詰まり</strong>による差で、ご自身のお手入れで防げる部分です。
              内部（熱交換器・送風ファン）の汚れによる電気代の差を示した公的な数値は、当サイトでは確認できていません。
              業者のクリーニングで変わる点・変わらない点は<Link href="/guide/cleaning-effect/" className="text-sky-700 underline">エアコンクリーニングの効果</Link>に整理しています。
            </p>
          </section>

          <section id="decide" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニングか買い替えかの判断の目安</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">状態</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">検討する対応</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="border border-slate-300 px-3 py-2 leading-6">正常に冷暖房できるが、カビ臭さ・吹き出し口の黒い汚れ・風量の低下が気になる</td><td className="border border-slate-300 px-3 py-2 leading-6">クリーニング。製造年と補償の範囲を事前に確認</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 leading-6">冷えない・暖まらない、異音、水漏れが続く、ランプが点滅する</td><td className="border border-slate-300 px-3 py-2 leading-6">クリーニングでは直らないため、点検・修理の見積もりを取る（<Link href="/symptom/" className="text-sky-700 underline">症状別の確認</Link>）</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 leading-6">製造から10年前後で、修理の見積もりが高い、または部品がない</td><td className="border border-slate-300 px-3 py-2 leading-6">買い替えを比較する（<Link href="/guide/lifespan/" className="text-sky-700 underline">寿命と買い替えの判断</Link>）</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              エアコンの設計上の標準使用期間や平均使用年数は<Link href="/guide/lifespan/" className="text-sky-700 underline">エアコンの寿命</Link>に、修理と買い替えの費用の比べ方は<Link href="/cost/replace-vs-repair/" className="text-sky-700 underline">修理と買い替えの判断基準</Link>に掲載しています。
              買い替えまでの間も使い続ける場合は、<Link href="/guide/cleaning-frequency/" className="text-sky-700 underline">クリーニングの頻度の目安</Link>もご参照ください。
            </p>
          </section>

          <section id="diy" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ご自身で内部を洗浄するのはお控えください</h2>
            <p className="text-sm leading-7 text-slate-700">
              長く掃除していないと内部まで洗いたくなりますが、NITE（製品評価技術基盤機構）は、誤った内部洗浄方法による火災事故が2019年度までの5年間に20件発生したと公表しています。
              洗浄液が内部の配線端子に付着し、トラッキング現象で出火した事故例があり、NITEは「エアコンの内部洗浄は正しい知識を持った業者に依頼してください」と呼びかけています。
              ご自身でできる範囲は<Link href="/guide/diy-cleaning/" className="text-sky-700 underline">エアコン掃除を自分でできる範囲</Link>をご覧ください。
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
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（確認日を記したもの以外は{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>おそうじ本舗「壁掛けタイプエアコンクリーニング」https://www.osoujihonpo.com/house-cleaning/aircon/wall/</li>
              <li>おそうじ本舗 よくあるご質問（古いエアコン）https://www.osoujihonpo.com/house-cleaning/faq/53/</li>
              <li>パナソニック「Panasonic エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>カジタク エアコンクリーニング https://www.kajitaku.com/lp/lp-00056</li>
              <li>清風 よくあるご質問 https://seifu-ac.jp/guide/faq.html</li>
              <li>ベアーズ「エアコンクリーニング」https://www.happy-bears.com/houseclean/aircon/</li>
              <li>CaSy「エアコンクリーニング」・ユアマイスター「ご満足保証」「エアコンクリーニング」（12月23日確認）・おそうじLabo 特定商取引法に基づく表記（12月23日確認）</li>
              <li>おそうじ革命 よくあるご質問 https://www.osoujikakumei.jp/support/faq/</li>
              <li>アールクリーニング よくある質問 https://r-cleaning.com/qa/ ・エアコンクリーニング https://r-cleaning.com/air-conditioner/</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>ヤマダデンキ「ヤマダデンキのエアコンクリーニング」https://www.yamada-denki.jp/service/house_cleaning/aircon.html</li>
              <li>資源エネルギー庁 省エネポータルサイト「空調｜無理のない省エネ節約」https://www.enecho.meti.go.jp/category/saving_and_new/saving/general/howto/airconditioning/index.html（2026年11月21日確認）</li>
              <li>NITE「エアコンの内部洗浄による事故に注意」（2020年6月25日）https://www.nite.go.jp/jiko/chuikanki/press/2020fy/prs200625.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度の目安" },
                { href: "/guide/cleaning-effect/", label: "エアコンクリーニングの効果と依頼の判断" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐ方法" },
                { href: "/guide/disassembly-cleaning/", label: "完全分解洗浄と通常洗浄の違い" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニング料金の比較" },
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
