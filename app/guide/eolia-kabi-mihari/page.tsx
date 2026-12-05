import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エオリアのカビみはりとは｜動く条件（累積12時間）・対応シリーズ・内部クリーン運転との違いをパナソニック公式で確認【2026年12月確認】",
  description:
    "パナソニックのエアコン「エオリア」のカビみはりについて、動く条件（高温多湿が累積12時間以上）、2026年モデルの対応シリーズ、内部クリーン運転・おそうじタイマーとの違い、設定方法を公式ページと取扱説明書で確認しました。",
  alternates: { canonical: "/guide/eolia-kabi-mihari/" },
};

const UPDATED = "2026年12月6日";

const faqs = [
  {
    q: "カビみはりとは何ですか？",
    a: "パナソニックのエアコン（エオリア）の機能で、エアコンを停止している間も温度・湿度センサーで室内を見張り、カビが成長しやすい状態が続くと自動で内部クリーン運転を行います。パナソニックの公式ページでは、エアコン内部の高温多湿状態が累積で12時間以上になると内部クリーン運転を行うと説明しています（2026年12月6日確認）。",
  },
  {
    q: "内部クリーン運転とは何が違いますか？",
    a: "パナソニックのよくある質問では、内部クリーン運転は冷房・除湿を使ったあとに内部を乾かす機能、カビみはりはエアコンを停止している間に温度・湿度を見張り、条件になると自動で内部クリーン運転を行う機能と説明しています。「使ったあとは内部クリーン運転、使っていない間はカビみはり」という役割分担です。",
  },
  {
    q: "カビみはりは最初から動いていますか？",
    a: "動いていません。公式ページ・取扱説明書とも「あらかじめ設定が必要」と記載しています。LXシリーズの取扱説明書では、リモコンの「みはり」ボタンを押すたびに「カビみはり・室温みはり」「カビみはり」「室温みはり」「取り消し」と切り替わる手順が案内されています。ボタンの名称や手順は機種で異なるため、お使いの機種の取扱説明書をご確認ください。",
  },
  {
    q: "カビみはりで動いているとき、ランプはどうなりますか？",
    a: "カビみはりによる内部クリーン運転中は、おそうじランプ（橙）とナノイーXランプ（青）が点灯すると公式ページに記載されています。停止したはずのエアコンが動いていても、これらのランプが点いていれば故障ではありません。",
  },
  {
    q: "カビみはりを使えばクリーニングは不要ですか？",
    a: "不要にはなりません。パナソニックは内部クリーン運転について「生えてしまったカビを取り除く機能ではありません」と説明しています。すでにカビやにおいが気になる場合は、点検やクリーニングを検討してください。",
  },
];

const series = [
  { name: "Xシリーズ", kabi: "対応（エアコン内部・お部屋）", room: "対応" },
  { name: "LVシリーズ", kabi: "対応（エアコン内部・お部屋）", room: "対応" },
  { name: "EXシリーズ", kabi: "対応（エアコン内部）", room: "対応" },
  { name: "GXシリーズ", kabi: "対応（エアコン内部）", room: "対応" },
  { name: "Jシリーズ", kabi: "対応機種に記載なし", room: "対応（温度のみ）" },
  { name: "Cシリーズ", kabi: "対応機種に記載なし", room: "対応（温度のみ）" },
];

const functions = [
  {
    name: "内部クリーン運転",
    when: "冷房・除湿などを30分以上運転して停止したとき（自動）",
    what: "熱交換器の加熱乾燥とナノイーXの送風。最大約95分",
    setting: "不要（標準で動作）",
  },
  {
    name: "カビみはり",
    when: "停止中に高温多湿状態が累積12時間以上（人が居続けた場合は累積24時間以上）になったとき",
    what: "内部クリーン運転を約80〜95分（LXシリーズ取扱説明書）",
    setting: "必要",
  },
  {
    name: "おそうじタイマー",
    when: "毎日決めた時刻（30分以上運転していた場合）",
    what: "フィルターおそうじのあと内部クリーン運転",
    setting: "必要",
  },
  {
    name: "連続運転時内部クリーン運転",
    when: "つけっぱなしの冷房・除湿中、午前3時",
    what: "冷房・除湿を一時停止し、約25分間ナノイーXを内部に充満させたあと元の運転に戻る",
    setting: "必要",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function EoliaKabiMihariPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/eolia-kabi-mihari/" },
          { name: "エオリアのカビみはりとは", href: "/guide/eolia-kabi-mihari/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">メーカー別の機能ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エオリアのカビみはりとは
            <br className="hidden md:block" />
            動く条件・対応シリーズ・内部クリーン運転との違い
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-06">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            カビみはりは、パナソニックのエアコン「エオリア」に搭載されている機能です。<strong className="font-semibold text-slate-900">エアコンを停止している間も温度・湿度センサーで見張り、エアコン内部が高温多湿の状態に累積12時間以上なると、自動で内部クリーン運転を行います</strong>。使用後に乾燥させる内部クリーン運転に対して、使っていない間のカビ対策を受け持つ機能です。
            当サイトでは{UPDATED}にパナソニックの公式ページ（エアコン内部のカビ対策ガイド・2026年モデルの特長ページ）と取扱説明書を確認し、動く条件・対応シリーズ・設定方法と、似た機能との違いを整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>停止中に高温多湿状態が累積12時間以上で、自動で内部クリーン運転（人が居続けた場合は累積24時間以上）</li>
              <li>初期状態では動かず、リモコンなどで設定が必要</li>
              <li>2026年モデルではX・LV・EX・GXシリーズが対応。J・Cシリーズは対応機種に記載なし</li>
              <li>動作中はおそうじランプ（橙）とナノイーXランプ（青）が点灯</li>
              <li>生えてしまったカビを取り除く機能ではない（公式の説明）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="condition" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">カビみはりが動く条件</h2>
            <p className="text-sm leading-7 text-slate-700">
              パナソニックの「エアコン内部のカビ対策ガイド」では、カビみはりを次のように説明しています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>エアコン停止中に温度・湿度センサーを稼働させる</li>
              <li>エアコン内部にカビが発生しやすい高温多湿状態が<strong>累積で12時間以上</strong>になると、自動で内部クリーン運転をする</li>
              <li>人が居続けた場合は、<strong>累積で24時間以上</strong>になると自動で内部クリーン運転をする</li>
              <li>内部クリーン運転を途中で止めた場合も、人感センサーで人がいない状態が1時間続いていると判定すると、自動で内部クリーン運転が入る</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              LXシリーズ（CS-LX222Dほか）の取扱説明書では、カビみはりの内部クリーン運転は「ナノイーX」の送風と暖房の運転で、約80分〜95分間行うと記載されています。エアフィルターに汚れがたまっている場合は、内部クリーン運転の前にフィルターおそうじ運転も行われます。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              公式ページでは、寝ている場合など人の動きが少ないと人感センサーが不在と判定して内部クリーン運転が入り、部屋の温度が上がる場合があると注意書きがあります。動く時間を決めておきたい場合は、後述のおそうじタイマーの利用が案内されています。
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：パナソニック「エアコン内部のカビ対策ガイド」、同 LXシリーズ取扱説明書「停止中に『みはり』機能を動作させる」（{UPDATED}確認）</p>
          </section>

          <section id="series" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2026年モデルの対応シリーズ（家電販売店モデル）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[520px]">
                <thead>
                  <tr>
                    <th className={th}>シリーズ</th>
                    <th className={th}>カビみはり</th>
                    <th className={th}>室温みはり</th>
                  </tr>
                </thead>
                <tbody>
                  {series.map((s) => (
                    <tr key={s.name}>
                      <td className={`${td} font-semibold`}>{s.name}</td>
                      <td className={td}>{s.kabi}</td>
                      <td className={td}>{s.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：パナソニック「2026年モデル エオリア 特長 リモコン・便利（家電販売店モデル）」の「みはり機能」の対応機種（{UPDATED}確認）。表は当サイトが同ページの記載を整理したものです。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              同じカビみはりでも、XシリーズとLVシリーズは「エアコン内部・お部屋」、EXシリーズとGXシリーズは「エアコン内部」と対象が分けて記載されています。2026年モデルの特長ページでは、カビみはりの効果について、室温25℃・湿度70％の試験室で冷房を約3時間運転したあと、カビみはりの有無で1週間後のカビセンサーの菌糸長を比べた試験（環境生物学研究所）を根拠として示しています。
              2025年以前のモデルや住宅設備モデルでは対応状況が異なる場合があります。お使いのエアコンの品番で取扱説明書をご確認ください。
            </p>
          </section>

          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">内部クリーン運転・おそうじタイマーとの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              パナソニックのカビ対策ガイドでは、内部クリーン運転のほかに、ご自身で設定する機能として「おそうじタイマー」「連続運転時内部クリーン運転」「カビみはり」の3つを挙げています。当サイトで、それぞれが動くタイミングを1つの表にまとめました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className={th}>機能</th>
                    <th className={th}>動くタイミング</th>
                    <th className={th}>行う運転</th>
                    <th className={th}>設定</th>
                  </tr>
                </thead>
                <tbody>
                  {functions.map((f) => (
                    <tr key={f.name}>
                      <td className={`${td} font-semibold`}>{f.name}</td>
                      <td className={td}>{f.when}</td>
                      <td className={td}>{f.what}</td>
                      <td className={td}>{f.setting}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：パナソニック「エアコン内部のカビ対策ガイド」、LXシリーズ取扱説明書（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              内部クリーン運転は、30分以上運転して停止したときに自動で始まり、1回の電気代は約1.7円（最大約95分・消費電力量約54.9Wh・電気料金目安単価31円/kWhで計算）と公式に案内されています。冷房をつけっぱなしにする家庭では使用後の内部クリーン運転が入りにくいため、公式のよくある質問では、定期的に内部クリーン運転を行う設定やカビみはりの設定を確認するよう勧めています。
              他社の内部クリーン機能との比較は<Link href="/guide/internal-clean/" className="text-sky-700 underline">エアコンの内部クリーンとは</Link>でご説明しています。
            </p>
          </section>

          <section id="setting" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">設定方法と、あわせて設定できる室温みはり</h2>
            <p className="text-sm leading-7 text-slate-700">
              LXシリーズの取扱説明書では、運転中または停止中にリモコンの「みはり」ボタンを押し、押すたびに次の順に切り替わると案内されています。
            </p>
            <ol className="mt-3 text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-1">
              <li>カビみはり・室温みはり</li>
              <li>カビみはり</li>
              <li>室温みはり</li>
              <li>取り消し</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              室温みはりは、停止中に部屋の温度などを検知して自動で冷房または暖房を始める機能です。同じ取扱説明書では、室内ユニット天面付近の温度が31℃以上かつ湿度60％以上の状態が10分間続くと冷房、15℃以下の状態が10分間続くと暖房を始めると記載されています。2026年モデルの特長ページでは、旅行などで長期間使わない場合は室温みはりの設定を取り消しておくことを勧めています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              公式のよくある質問では、機種によって設定方法や対応状況が異なるため、リモコンやエオリアアプリの設定を確認するよう案内しています。ボタン名や手順は、お手元の取扱説明書を優先してください。
            </p>
          </section>

          <section id="limits" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">カビみはりでできないこと・クリーニングを検討する目安</h2>
            <p className="text-sm leading-7 text-slate-700">
              パナソニックは、内部クリーン運転について「生えてしまったカビを取り除く機能ではありません」と説明し、設置環境や使用状況によってはカビが発生する場合があるとしています。次のような場合は、機能の設定だけでは解決しにくいため、点検やクリーニングを検討してください。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>吹出口やルーバーに黒い点状の汚れが見える</li>
              <li>運転を始めると、においが続く</li>
              <li>長期間クリーニングをしていない</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              パナソニックでは、メーカーによるエアコンクリーニングのサービスも案内しています。料金は<Link href="/guide/panasonic-cleaning/" className="text-sky-700 underline">パナソニックのエアコンクリーニング料金</Link>に、ご自身でできる予防の手順は<Link href="/guide/mold-prevention/" className="text-sky-700 underline">エアコンのカビ予防</Link>にまとめています。においの原因別の対処は<Link href="/guide/smell/" className="text-sky-700 underline">エアコンのにおいの原因と対処</Link>をご覧ください。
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
              <li>パナソニック「エアコンを清潔に使いつづけていただくために エアコン内部のカビ対策ガイド」https://panasonic.jp/aircon/contents/start-guide/clean-a.html</li>
              <li>パナソニック「2026年モデル エオリア 特長 リモコン・便利（家電販売店モデル）」https://panasonic.jp/aircon/feature/26useful.html</li>
              <li>パナソニック「ルームエアコン 取扱説明書 CS-LX222D ほか（LXシリーズ）」https://panasonic.jp/p-db/contents/manualdl/1428436230075.pdf</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/guide/mold-prevention/", label: "エアコンのカビ予防" },
                { href: "/guide/hitachi-freeze-wash/", label: "日立の凍結洗浄とは" },
                { href: "/guide/panasonic-cleaning/", label: "パナソニックのエアコンクリーニング料金" },
                { href: "/guide/error-code-panasonic/", label: "パナソニックエアコンのエラーコード" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度" },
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
