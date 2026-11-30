import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの内部クリーンとは｜メーカー7社の運転時間・電気代・止めてよいかを公式FAQで比較【2026年11月確認】",
  description:
    "エアコンの内部クリーン（内部乾燥）について、メーカー7社の公式FAQと取扱説明書を確認しました。冷房・除湿の後に送風や弱い暖房で内部を乾かす運転で、時間は機種により約20分〜240分、電気代は1回約0.3〜5円です。すでに付いたカビは取れない点も各社共通です。",
  alternates: { canonical: "/guide/internal-clean/" },
};

const UPDATED = "2026年11月30日";

const faqs = [
  {
    q: "エアコンの内部クリーンとは何をする運転ですか？",
    a: "冷房・除湿の運転後に、送風や弱い暖房でエアコン内部を乾燥させ、カビの増殖を抑える運転です。ダイキンは「送風運転と暖房運転でエアコン内部を乾燥させます」、パナソニックは「送風→暖房→送風」の順に運転すると説明しています（2026年11月30日確認）。",
  },
  {
    q: "内部クリーンの電気代はいくらですか？",
    a: "メーカー公表値は、パナソニック約1.7円、富士通ゼネラル約0.6〜1.8円、日立（内部送風乾燥）約1円未満、ダイキン最大約5円（いずれも31円/kWhで算出）、シャープ約0.3〜2円（27円/kWhで算出）です（2026年11月30日確認）。機種により異なります。",
  },
  {
    q: "内部クリーンを途中で止めてもよいですか？",
    a: "止めることはできますが、各社とも最後まで運転することをすすめています。ダイキンは「途中で停止した場合、エアコン内部を乾燥しきれないことがあります」、シャープは「最後まで運転してください」と案内しています。室温の上昇が気になる場合は、自動の設定を切り、外出時などに手動で運転する方法も各社が案内しています（2026年11月30日確認）。",
  },
  {
    q: "内部クリーンでカビは取れますか？",
    a: "取れません。パナソニックは「すでに付着した臭いやカビ菌を取り除くことはできません」、三菱電機は「すでに発生しているカビを取り除くことはできません」と説明しています（2026年11月30日確認）。すでにカビ臭い場合は、エアコンクリーニングをご検討ください。",
  },
  {
    q: "冷房を止めたのに温風が出たり、部屋が暑くなったりするのは故障ですか？",
    a: "内部クリーン中の弱い暖房運転による場合は、故障ではありません。東芝は運転停止後の温風について「故障ではありません」と説明し、三菱電機は「お部屋の温度が約２～３℃上昇」することがあるとしています。東芝は送風乾燥に切り替えると室温の変化が少なくなると案内しています（2026年11月30日確認）。",
  },
];

const rows = [
  {
    maker: "ダイキン",
    name: "内部クリーン",
    time: "約85〜135分（取扱説明書）／約50〜100分（FAQ）",
    cost: "最大約5円（31円/kWh）",
    setting: "購入時は「入」。冷房・除湿などを5分以上運転して停止したとき",
  },
  {
    maker: "パナソニック",
    name: "内部クリーン",
    time: "約40〜240分（FAQ）",
    cost: "約1.7円（約54.9Wh・31円/kWh）",
    setting: "冷房・除湿を30分以上運転して停止したとき。「自動なし」も設定可",
  },
  {
    maker: "三菱電機",
    name: "内部クリーン（内部乾燥）",
    time: "合計時間の記載は確認できず（取説の図に送風約25分・弱暖房最大10分など）",
    cost: "記載は確認できず",
    setting: "購入時は未設定。設定後は毎回自動。冷房約3分以上・除湿約6分以上の運転が必要",
  },
  {
    maker: "日立",
    name: "内部送風乾燥／内部クリーン／カビバスター",
    time: "内部送風乾燥 約2時間・内部クリーン 約60分（FAQ。ページにより記載が異なります）",
    cost: "内部送風乾燥 約1円未満（31円/kWh）",
    setting: "内部送風乾燥は購入時からオン。カビバスターは工場出荷時は未設定",
  },
  {
    maker: "東芝",
    name: "セルフクリーン",
    time: "記載は確認できず",
    cost: "記載は確認できず",
    setting: "運転内容は「暖房乾燥」と「送風乾燥」を切り替え可能",
  },
  {
    maker: "シャープ",
    name: "内部清浄",
    time: "冷房・除湿の後 約70〜90分／暖房などの後 約20分",
    cost: "約0.3〜2円（27円/kWh）",
    setting: "購入時は自動。運転1分未満のときは行わない",
  },
  {
    maker: "富士通ゼネラル",
    name: "内部クリーン",
    time: "約90〜100分",
    cost: "微弱暖房あり 約1.8円／送風のみ 約0.6円（31円/kWh）",
    setting: "冷房・除湿を10分以上運転して停止したとき",
  },
];

export default function InternalCleanPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/internal-clean/" },
          { name: "エアコンの内部クリーンとは", href: "/guide/internal-clean/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの内部クリーンとは
            <br className="hidden md:block" />
            メーカー7社の運転時間・電気代・止めてよいか
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-11-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの内部クリーンは、<strong className="font-semibold text-slate-900">冷房・除湿の後に送風や弱い暖房でエアコン内部を乾かし、カビの増殖を抑える運転</strong>です。
            内部の汚れを洗い流す機能ではなく、すでに付いたカビは取れないと各社が説明しています。
            本記事では、当サイトが{UPDATED}にメーカー7社の公式FAQと取扱説明書を確認した結果をもとに、運転時間・電気代・設定と、止めてよいかについてご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">内部クリーンについてのメーカーの案内（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>運転の内容：<strong>冷房・除湿の停止後に、送風や弱い暖房で内部を乾燥</strong></li>
              <li>運転時間：<strong>機種により約20分〜240分</strong>（公表値が確認できた5社）</li>
              <li>電気代：<strong>1回約0.3円〜最大約5円</strong>（公表値が確認できた5社）</li>
              <li>限界：<strong>すでに付いたカビ・臭いは取り除けない</strong>（各社共通）</li>
              <li>止めてよいか：止められるが、<strong>最後まで運転することを各社がすすめている</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー7社の内部クリーンの比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の公式FAQ・取扱説明書に記載されている運転時間・電気代・設定を、同じ項目でそろえました。機能の名称は各社で異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー（機能名）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">運転時間</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">電気代（1回）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">設定・動く条件</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 align-top">
                        <span className="font-semibold whitespace-nowrap">{r.maker}</span>
                        <span className="block text-xs text-slate-500 mt-1">{r.name}</span>
                      </td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.time}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.cost}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.setting}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。ダイキンは取扱説明書（うるさらX AN225ARBKSほか）とFAQで時間の記載が異なるため、両方を掲載しています。日立は同じ運転でもページにより時間の記載が異なります（内部送風乾燥は約2時間と約8〜16分の記載があります）。電気代の算出単価は、シャープが27円/kWh、ほかの社は31円/kWhです。東芝は取扱説明書の閲覧に利用条件への同意が必要なため、時間・電気代は確認していません。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              日立の「凍結洗浄」は、熱交換器を凍らせて汚れを洗い流す運転で、乾燥させる内部クリーンとは別の機能です。フィルターのほこりを自動で取る「お掃除機能」との違いは<Link href="/guide/auto-clean-function/" className="text-sky-700 underline">お掃除機能付きエアコンは必要か</Link>に掲載しています。
            </p>
          </section>

          <section id="limit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">内部クリーンではすでに付いたカビは取れません</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">各社は、内部クリーンの役割をカビの増殖の抑制に限っています。</p>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>ダイキン</strong>：「付着したホコリやカビを取り除く機能ではありません」</li>
              <li><strong>パナソニック</strong>：「すでに付着した臭いやカビ菌を取り除くことはできません」</li>
              <li><strong>三菱電機</strong>：「すでに発生しているカビを取り除くことはできません」</li>
              <li><strong>日立</strong>：「すでに発生したカビやウィルスを除去・殺菌することはできません」（内部クリーン）</li>
              <li><strong>シャープ</strong>：「すでに発生したカビは内部清浄運転では取れません」</li>
              <li><strong>富士通ゼネラル</strong>：「付いてしまったカビは取り除けません」。カビが付いていると運転時にニオイが発生することがあるとしています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              内部クリーン中にカビ臭がする場合は、内部にすでにカビが付いている可能性があります。原因と対処は<Link href="/symptom/bad-smell/" className="text-sky-700 underline">エアコンが臭い原因と対策</Link>に、業者のクリーニング料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>に掲載しています。
            </p>
          </section>

          <section id="during" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">運転中に部屋が暑くなる・ランプが点くのは故障ではありません</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>室温・湿度の上昇</strong>：三菱電機は「お部屋の温度が約２～３℃上昇したり、お部屋の湿度があがることも」あるとし、パナソニック・シャープ・富士通ゼネラルも室温が上がることがあると記載しています</li>
              <li><strong>運転停止後の温風</strong>：東芝は、運転内容が「暖房乾燥」に設定されているためで「故障ではありません」と説明しています</li>
              <li><strong>ニオイ</strong>：三菱電機は「ホコリ臭がする場合があります」、ダイキンはニオイや湿気が気になるときは換気を行うよう案内しています</li>
              <li><strong>ランプ</strong>：ダイキンは内部クリーン・おそうじランプ（緑）、シャープはプラズマクラスターランプ（水色）、三菱電機はクリーンランプまたは「CL」表示が点灯します（機種により異なります）</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              冷房を止めた後に運転が続いて止まらないように見える場合も、内部クリーンの可能性があります。運転中に止まる症状の切り分けは<Link href="/guide/stops-midway/" className="text-sky-700 underline">エアコンが途中で止まる原因</Link>をご覧ください。
            </p>
          </section>

          <section id="stop" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">内部クリーンは止めてもよいか：各社の見解</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>ダイキン</strong>：「途中で停止した場合、エアコン内部を乾燥しきれないことがあります」。室内の温度や湿度が好みに合わない場合は、自動内部クリーンを「切」にするよう案内しています</li>
              <li><strong>パナソニック</strong>：「途中で止めることはできます」としつつ、できるだけ最後まで運転することをすすめています。「自動なし」にした場合は、都合のよいタイミングで内部クリーン運転を行うよう案内しています</li>
              <li><strong>三菱電機</strong>：不快な場合は「お部屋に人がいないとき（外出時など）に使用するか、設定の解除をおすすめします」。湿度の高い部屋では設定しておくことをすすめています</li>
              <li><strong>日立</strong>：カビバスターは「1年通して設定しておくことをおすすめ」としています</li>
              <li><strong>シャープ</strong>：「カビの増殖やニオイを抑制するために、最後まで運転してください」</li>
              <li><strong>富士通ゼネラル</strong>：「毎回のご使用をお勧めします」。部屋に居続ける場合は、冷房を止めずに設定温度を上げて運転を続ける方法を案内しています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              なお、パナソニック・日立・シャープ・富士通ゼネラルは、切タイマーやおやすみタイマーで停止した場合などに内部クリーンが動かないと記載しています。毎回タイマーで止めている場合は、手動での運転が案内されています。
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
              <li>ダイキン うるさらX AN225ARBKSほか 取扱説明書（3P780650-5）https://www.free.dtnet.daikin.co.jp/DT-NET/</li>
              <li>ダイキン お客様サポート（内部クリーン）https://www.ac.daikin.co.jp/customercenter/kuukinavi/home/modal/010</li>
              <li>パナソニック よくあるご質問 https://jpn.faq.panasonic.com/app/answers/detail/a_id/62157/ ／ a_id/62161/ ／ a_id/64294/</li>
              <li>パナソニック はじめてガイド（内部クリーン）https://panasonic.jp/aircon/contents/start-guide/clean-a.html</li>
              <li>三菱電機 よくあるご質問 https://faq01.mitsubishielectric.co.jp/faq/show/2643 ／ https://faq01.mitsubishielectric.co.jp/faq/show/2714</li>
              <li>三菱電機 MSZ-R2223ほか 取扱説明書 https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IB/jg79d340h01.pdf</li>
              <li>日立 よくあるご質問 https://kadenfan.hitachi.co.jp/support/ra/q_a/post-99.html ／ post-159.html ／ a34.html ／ a01.html</li>
              <li>日立 凍結洗浄FAQ https://kadenfan.hitachi.co.jp/ra/faq/touketusenjo/003.html</li>
              <li>東芝ライフスタイル よくあるご質問 https://faq-toshiba-lifestyle.dga.jp/answer.html?id=2573</li>
              <li>東芝ライフスタイル Nシリーズ 清潔機能 https://www.toshiba-lifestyle.com/jp/air_conditioners/feature/n_series_clean/</li>
              <li>シャープ AC-N22ATCほか 取扱説明書 https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf</li>
              <li>ゼネラル（富士通ゼネラル）よくあるご質問 https://www.generalww.com/jp/support/faq/as/0030/index.html ／ 0045 ／ 0025 ／ 0072 ／ 0076</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/auto-clean-function/", label: "お掃除機能付きエアコンは必要か" },
                { href: "/symptom/bad-smell/", label: "エアコンが臭い原因と対策" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度の目安" },
                { href: "/guide/stops-midway/", label: "エアコンが途中で止まる原因" },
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
