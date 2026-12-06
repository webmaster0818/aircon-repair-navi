import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの試運転のやり方｜冷房の設定温度・時間・確認点をメーカー4社で比較【2026年12月確認】",
  description:
    "夏前のエアコンの試運転のやり方を、日立・三菱電機・シャープ・パナソニックの公式手順で比較しました。冷房の設定温度（16〜18℃）、運転時間（約10〜30分）、外気温の目安、確認する点と、不具合があった場合の相談先を掲載しています。",
  alternates: { canonical: "/guide/test-run/" },
};

const UPDATED = "2026年12月7日";

const faqs = [
  {
    q: "エアコンの試運転は何度で何分行えばよいですか？",
    a: "メーカーによって異なります。日立は冷房の最低設定温度16℃で約10分、三菱電機は最低温度16℃で10分程度運転したあと、さらに20分程度（合計約30分）、シャープは18℃で約10分、パナソニックは室内温度より3℃以上低くして30分以上としています（2026年12月7日確認）。お使いのメーカーの手順に合わせてください。",
  },
  {
    q: "試運転はいつ行うのがよいですか？",
    a: "三菱電機とパナソニックは4〜5月をすすめています。外気温の目安として、三菱電機は21℃以上の日、パナソニックは気温が20℃に到達した日を挙げています。日立は、室外機周辺の外気温が21℃以下の場合は製品保護のため冷房運転しないことがあるとして、暖かい日の気温が高い時間帯に行うよう案内しています（2026年12月7日確認）。",
  },
  {
    q: "試運転で冷たい風が出ない場合はどうすればよいですか？",
    a: "日立は、電源を切り、電源プラグを差し込み直してから再度冷房運転するよう案内しています。パナソニックは、リモコンの本体リセットボタンを押す、ボタンが無い場合は電源プラグを抜くかブレーカーを落とし、設定温度を下げて再度試すよう案内しています。改善しない場合は、購入した販売店かメーカーの修理窓口へご相談ください。",
  },
  {
    q: "試運転をしないとどうなりますか？",
    a: "不具合に気づくのが真夏になり、修理や工事を待つ期間が長くなるおそれがあります。日本冷凍空調工業会など4団体は、例年依頼が集中する7〜8月は工事実施までお待たせすることがあるとして、夏本番の前の試運転を呼びかけています。",
  },
];

const makers = [
  { maker: "日立", temp: "冷房・最低設定温度16℃", time: "約10分", season: "外気温21℃以下では冷房しないことがある。暖かい日の気温が高い時間帯に", check: "冷風・ランプの点滅・運転音・におい" },
  { maker: "三菱電機", temp: "冷房・最低温度16℃", time: "10分程度＋さらに20分程度（約30分）", season: "4〜5月。外気温21℃以上の日", check: "冷風・リモコン（10分後）／水漏れ・異音・異臭（さらに20分後）" },
  { maker: "シャープ", temp: "冷房・18℃", time: "約10分", season: "夏本番の前", check: "電源・風・におい・効き・ランプの点滅・エラー表示" },
  { maker: "パナソニック", temp: "冷房・室内温度より3℃以上低く", time: "30分以上", season: "4〜5月。気温が20℃に到達した日が目安", check: "冷風・におい・リモコン。対応機種は「冷房チェック運転」（約10〜13分）も可" },
];

export default function TestRunPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/test-run/" },
          { name: "エアコンの試運転のやり方", href: "/guide/test-run/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">お手入れガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの試運転のやり方
            <br className="hidden md:block" />
            冷房の設定温度・時間をメーカー4社で比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-07">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの試運転は、夏に冷房を使い始める前に、正常に動くかを確かめる点検です。
            <strong className="font-semibold text-slate-900">基本は「冷房を低い設定温度で10分以上運転し、冷たい風・ランプ・音・におい・水漏れを確かめる」</strong>ことですが、
            設定温度と時間はメーカーによって異なります。
            本記事では、当サイトが{UPDATED}に確認したメーカー4社の公式手順を比較し、手順と不具合があった場合の対応をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">冷房の試運転の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>設定温度：<strong>16〜18℃</strong>（日立・三菱電機・シャープ）、パナソニックは<strong>室温より3℃以上低く</strong></li>
              <li>運転時間：<strong>約10分</strong>（日立・シャープ）〜<strong>約30分</strong>（三菱電機・パナソニック）</li>
              <li>時期：<strong>4〜5月</strong>（三菱電機・パナソニック）。外気温が<strong>20〜21℃以上</strong>の日</li>
              <li>確認点：冷たい風・ランプの点滅・運転音・におい・<strong>室内機からの水漏れ</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー4社の冷房の試運転の手順の比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              各社の公式ページの記載を、当サイトで同じ項目に並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">運転・設定温度</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">時間</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">時期・外気温</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">確認する点</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.temp}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.time}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.season}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">※{UPDATED}確認。ダイキン・東芝・富士通ゼネラルの冷房の試運転の手順は、当サイトでは公式ページを確認できなかったため掲載していません。</p>
          </section>

          <section id="steps" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">試運転の手順</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              4社の手順に共通する項目を、当サイトで順番にまとめました。
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>電源まわりを確認する</strong>：ブレーカーが「入」になっているか、電源プラグやコンセントにホコリがたまっていないかを確かめます。日立とパナソニックは、ホコリが発火（トラッキング火災）につながるおそれがあるとしています。三菱電機は、プラグやコンセントの変色・がたつき・ゆるみ、コードの傷がある場合は使用をやめるよう案内しています</li>
              <li><strong>ドレンホースとフィルターを確認する</strong>：日立は、屋外の排水ホースの先端がごみで詰まっていないか、持ち上がっていないか、たまり水に浸かっていないかを確かめ、フィルターが汚れていれば清掃するよう案内しています</li>
              <li><strong>換気をする</strong>：パナソニックは、内部のカビやホコリが出ることがあるため、マスクをして窓を開け、換気しながら行うよう案内しています</li>
              <li><strong>冷房を低い設定温度で運転する</strong>：上の表のとおり、メーカーの設定温度と時間で運転します。冷たい風が出ているか、ランプが点滅していないかを確かめます</li>
              <li><strong>そのまま運転を続けて水漏れ・音・においを確かめる</strong>：三菱電機は、10分程度の運転のあと、さらに20分程度運転して、室内機からの水漏れ、異音・異臭がないかを確かめるよう案内しています</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              パナソニックの対応機種では、リモコンの本体リセットボタンを先の細い物で約5秒間押し続けると「冷房チェック運転」（約10〜13分）が始まり、終了後のお知らせ音で冷媒ガスの不足やフィルターの目詰まりの可能性を知らせます。
              日立の一部機種には、冷房シーズン前に自動で点検する「シーズン前自動点検機能」があります。
            </p>
          </section>

          <section id="trouble" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">不具合が見つかった場合</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>電源が入らない・リモコンが効かない</strong>：<Link href="/guide/power-not-on/" className="text-sky-700 underline">エアコンの電源が入らない原因</Link>・<Link href="/guide/remote-not-working/" className="text-sky-700 underline">リモコンが効かない原因</Link></li>
              <li><strong>冷たい風が出ない</strong>：<Link href="/symptom/not-cooling/" className="text-sky-700 underline">エアコンが冷えない原因と対策</Link></li>
              <li><strong>ランプが点滅する・エラーが出る</strong>：<Link href="/symptom/error-code/" className="text-sky-700 underline">メーカー別のエラー表示</Link></li>
              <li><strong>室内機から水が漏れる</strong>：<Link href="/guide/water-leak/" className="text-sky-700 underline">エアコンの水漏れ</Link></li>
              <li><strong>ポコポコ音がする</strong>：<Link href="/guide/pokopoko-noise/" className="text-sky-700 underline">エアコンのポコポコ音の原因と止め方</Link>（故障ではないとされています）</li>
              <li><strong>においが気になる</strong>：<Link href="/guide/smell/" className="text-sky-700 underline">エアコンが臭い原因</Link></li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              修理や買い替えが必要な場合は、早めの依頼をおすすめします。日本冷凍空調工業会・家電製品協会・全国電機商業組合連合会・大手家電流通協会の4団体は、例年依頼が集中する7〜8月は工事実施までお待たせすることがあるとしています。
              時期ごとの混み具合は<Link href="/guide/busy-season/" className="text-sky-700 underline">エアコン修理の繁忙期カレンダー</Link>に、冬の暖房の試運転は<Link href="/guide/heating-smell/" className="text-sky-700 underline">エアコンの暖房が臭い原因と試運転の手順</Link>に掲載しています。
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
              <li>日立 よくあるご質問「夏季になる前に行う、エアコンの試運転の方法を知りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-101.html</li>
              <li>三菱電機 霧ヶ峰「1年中エアコン使いこなし術」エアコン試運転のページhttps://www.mitsubishielectric.co.jp/home/kirigamine_user/smart_use/vol1/</li>
              <li>シャープ「夏本番に備えて、エアコンのおためし運転をおこないませんか？」https://jp.sharp/support/air_con/doc/trial_check.html</li>
              <li>パナソニック「冷房を使い始める前に エアコンの試運転のやり方」https://panasonic.jp/aircon/contents/tips/season-trouble/test-run.html</li>
              <li>日本冷凍空調工業会・家電製品協会・全国電機商業組合連合会・大手家電流通協会「夏シーズンの前に今すぐエアコンの試運転を実施しよう！」（長浜市掲載）https://www.city.nagahama.lg.jp/cmsfiles/contents/0000011/11631/6_Arcondicionado.pdf</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/busy-season/", label: "エアコン修理の繁忙期カレンダー" },
                { href: "/guide/heating-smell/", label: "暖房が臭い原因と冬前の試運転" },
                { href: "/guide/installation-timing/", label: "エアコンの取り付け時期" },
                { href: "/guide/water-leak/", label: "エアコンの水漏れ" },
                { href: "/guide/outdoor-unit-water/", label: "エアコンの室外機から水が出る原因" },
                { href: "/guide/pokopoko-noise/", label: "エアコンのポコポコ音の原因と止め方" },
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
