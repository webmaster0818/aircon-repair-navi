import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンでブレーカーが落ちる原因と対処｜契約アンペア・セーブ運転・漏電の見分け方とブレーカーを何度も入れ直してはいけない理由【2026年12月確認】",
  description:
    "エアコンを使うとブレーカーが落ちる原因と対処を、日立の公式FAQとNITE（製品評価技術基盤機構）の事故報告で確認しました。どのブレーカーが落ちたかによる原因の見分け方、契約アンペアと最大電流の計算方法、セーブ運転、すぐに使用を中止すべき症状を掲載しています。",
  alternates: { canonical: "/guide/breaker-trips/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "エアコンを使うとブレーカーが落ちるのはなぜですか？",
    a: "日立の公式FAQでは、原因として「エアコン本体や、同時に使用している電化製品に不具合が起きている」場合と「適切なアンペア数を超えている」場合が挙げられています（2026年12月3日確認）。暖房は消費電力が大きくなりやすく、ほかの電化製品と同時に使うと契約アンペアを超えることがあります。",
  },
  {
    q: "ブレーカーが落ちたら、すぐに入れ直してもよいですか？",
    a: "原因を確かめずに入れ直すことは避けてください。NITE（製品評価技術基盤機構）は、エアコン専用のブレーカーが落ちた際に原因を確認せず3〜4回入れ直したところ、配管の通る壁の穴から出火した事故を報告しています。NITEは、ブレーカーを復帰する場合は異常のある製品の電源プラグを抜くなど原因を取り除いてから復帰するよう求めています。",
  },
  {
    q: "エアコンに必要なアンペア数はどうやって調べますか？",
    a: "日立の公式FAQでは、最大消費電力を電圧で割って求める例が示されています。同社のRAS-X40M2は暖房時の最大消費電力3,900Wで、100Vで割ると最大電流は約39Aです。必要なアンペアはカタログや取扱説明書に記載されています。契約アンペアはメインブレーカー周辺の「40A」などの表示や、電力会社の「電気ご使用量のお知らせ」で確認できます。",
  },
  {
    q: "セーブ運転とは何ですか？",
    a: "運転中の最大電流を制限する機能です。日立の公式FAQでは、最大電流値が約20Aのエアコンでセーブ設定をすると最大電流値を約15Aに制限するとしています。ただし最大能力が低下し、部屋が暖まるまでに時間がかかること、外気温が低いときは設定温度に到達しないことがあると注意されています。搭載の有無と設定方法は機種ごとに異なります。",
  },
  {
    q: "修理が必要なのはどのような場合ですか？",
    a: "日立の公式FAQでは、エアコンの電源プラグを差し込むだけでブレーカーが落ちる場合や、ほかの電化製品を使っていなくてもたびたびブレーカーが落ちる場合は、本体の故障や漏電の可能性があるとしています。感電防止のためすぐに使用を中止し、販売店や修理相談窓口に点検を相談するよう案内されています。設置直後から起きる場合は、販売店または設置業者に相談するよう案内されています。",
  },
];

const breakers = [
  {
    name: "メイン（主幹）ブレーカー・アンペアブレーカー",
    cause: "家全体の電気の使い過ぎ（容量オーバー）",
    action: "同時に使う電化製品を減らす・契約アンペアを見直す・セーブ運転を使う",
  },
  {
    name: "エアコン用の分岐（安全）ブレーカー",
    cause: "その回路の容量オーバー、または機器のショート",
    action: "エアコン以外の機器がつながっていないか確認。エアコン単独で落ちる場合は点検を依頼",
  },
  {
    name: "漏電遮断器（漏電ブレーカー）",
    cause: "機器や配線の漏電",
    action: "使用を中止し、電源プラグを抜いて販売店・修理窓口・電気工事店に相談",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function BreakerTripsPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/breaker-trips/" },
          { name: "エアコンでブレーカーが落ちる原因と対処", href: "/guide/breaker-trips/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンでブレーカーが落ちる原因と対処
            <br className="hidden md:block" />
            何度も入れ直してはいけない理由
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンでブレーカーが落ちる原因は、<strong className="font-semibold text-slate-900">電気の使い過ぎ（容量オーバー）と、機器の故障・漏電</strong>に大きく分かれます。
            当サイトでは{UPDATED}に、日立の公式FAQと、NITE（独立行政法人製品評価技術基盤機構）の事故報告資料を確認しました。
            本記事では、落ちたブレーカーの種類による見分け方と、修理を依頼すべき症状をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>原因：<strong>契約アンペアの超過</strong>、または<strong>エアコン本体・同時使用の電化製品の不具合</strong>（日立）</li>
              <li>計算例：暖房の最大消費電力3,900W ÷ 100V ＝ <strong>最大電流 約39A</strong>（日立 RAS-X40M2）</li>
              <li>危険：<strong>原因を確かめずにブレーカーを入れ直さない</strong>（3〜4回入れ直して出火した事例：NITE）</li>
              <li>すぐ点検：<strong>電源プラグを差すだけで落ちる・単独でもたびたび落ちる</strong>場合は故障や漏電の可能性（日立）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="which" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">どのブレーカーが落ちたかで原因を見分ける</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              NITEの資料では、住宅のブレーカーを、漏電したときに回路を遮断する「漏電遮断器」と、容量オーバーや機器のショートのときに回路を遮断する「配線用遮断器」（主幹ブレーカー・分岐ブレーカー）に分けて説明しています。
              主に東日本では、アンペアブレーカー（サービスブレーカー）も取り付けられているとしています。分電盤でどのブレーカーが切れているかを確認すると、原因の見当がつきます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>落ちたブレーカー</th>
                    <th className={th}>主な原因</th>
                    <th className={th}>対処</th>
                  </tr>
                </thead>
                <tbody>
                  {breakers.map((b) => (
                    <tr key={b.name}>
                      <td className={`${td} font-semibold`}>{b.name}</td>
                      <td className={td}>{b.cause}</td>
                      <td className={td}>{b.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              出典：NITE「ブレーカーの復帰により発生（拡大）した事故について」の区分をもとに当サイトで整理（{UPDATED}確認）。NITEは、接地（アース）をしていなければ漏電遮断器は正常に作動しないとも注記しています。
            </p>
          </section>

          <section id="ampere" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">契約アンペアとエアコンの最大電流を確認する</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              日立の公式FAQは、エアコンの動作に必要なアンペアが足りないとブレーカーが落ちる原因になるとして、次の計算例を示しています。
            </p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              暖房時の最大消費電力 3,900W ÷ 電圧 100V ＝ 最大電流：約39A（運転内容などにより消費電力は変動するため、常時39Aではありません。）
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立 よくあるご質問「ブレーカーが落ちてしまいます。」（RAS-X40M2の例・{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              この例では、契約が40Aの場合、1A以上の電化製品を同時に使うと上限を超えてブレーカーが落ちる原因になると説明されています。
              契約アンペアは、メインブレーカー周辺の「40A」などの記載か、電力会社から届く「電気ご使用量のお知らせ」で確認できます（スマートメーターの場合は電力会社に問い合わせ）。
              頻繁にメインブレーカーが落ちる場合の対策として、同時に使う電化製品を減らす、契約アンペアを増やす、エアコン専用コンセントをつける電気工事を依頼する、の3つが挙げられています。
              専用コンセントについては<Link href="/guide/dedicated-outlet/" className="text-sky-700 underline">エアコンの専用コンセントは必要か</Link>でご説明しています。
            </p>
          </section>

          <section id="save" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">セーブ運転で最大電流を抑える</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立は、ほかの電化製品と同時に使うとブレーカーが落ちる場合にセーブ設定（アンペア切り換え）をすすめています。最大電流値が約20Aのエアコンでは、セーブ設定で約15Aに制限されます。
              ただし、セーブ設定中は最大能力が低下し、部屋が暖まるまでに時間がかかること、外気温が低いときは設定温度に到達しないことがあると注意されています。
              搭載の有無と設定方法は機種ごとに異なるため、取扱説明書でご確認ください。
            </p>
          </section>

          <section id="danger" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ブレーカーを何度も入れ直してはいけない理由</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">NITEは、ブレーカーの復帰によって起きた事故として、次のエアコンの事例を報告しています。</p>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              エアコンのスイッチを入れたが、運転ランプが消えていたため、ブレーカー（エアコン専用）を確認すると、ブレーカーが落ちていた。（原因を確認せず）ブレーカーの再投入を３～４回繰り返した。そのうち、配管が通っている壁の穴から火の玉がポタポタとソファーに落ちてきた。
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：NITE 製品安全センター「ブレーカーの復帰により発生（拡大）した事故について」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              この事例では、取扱説明書で禁止されている電源コードの途中接続があり、接続部の発熱で出火したと推定されています。
              NITEは、ブレーカーが作動した場合は使用していた製品に異常が生じている可能性があるとし（明らかな電気の使い過ぎを除く）、原因を取り除いてから復帰するよう求めています。
              製品の電源スイッチを入れたらブレーカーが落ちた、火花が散った、異常音がした場合は、その製品の異常でブレーカーが落ちたものと推定されるとしています。
            </p>
          </section>

          <section id="repair" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">点検・修理を依頼すべき症状</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>エアコンの電源プラグを差し込むだけでブレーカーが落ちる（日立：故障や漏電の可能性）</li>
              <li>ほかの電化製品を使っていなくても、たびたびブレーカーが落ちる（同上）</li>
              <li>設置直後から落ちる（日立：設置や接続の問題がないか販売店・設置業者に相談）</li>
              <li>漏電遮断器が落ちる、焦げ臭い、火花や異常音があった</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              日立は、故障や漏電の可能性がある場合は感電防止のためすぐに使用を中止し、販売店か修理相談窓口に点検を相談するよう案内しています。
              ブレーカーが落ちていないのに電源が入らない場合は<Link href="/guide/power-not-on/" className="text-sky-700 underline">エアコンの電源が入らない場合の確認手順</Link>を、修理の依頼先は<Link href="/guide/where-to-repair/" className="text-sky-700 underline">エアコン修理はどこに頼むか</Link>をご覧ください。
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
              <li>日立 よくあるご質問「ブレーカーが落ちてしまいます。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-113.html</li>
              <li>日立 よくあるご質問「エアコンに必要なアンペア容量を知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-42.html</li>
              <li>NITE 製品安全センター「ブレーカーの復帰により発生（拡大）した事故について」https://www.nite.go.jp/data/000005685.pdf</li>
              <li>パナソニック UP LIFE「エアコンが故障したかも？症状別の原因やチェックポイント」https://panasonic.jp/life/air/170129.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/power-not-on/", label: "エアコンの電源が入らない場合" },
                { href: "/guide/dedicated-outlet/", label: "エアコンの専用コンセントは必要か" },
                { href: "/guide/stops-midway/", label: "エアコンが途中で止まる原因" },
                { href: "/guide/fire-risk/", label: "エアコンの火災リスク" },
                { href: "/guide/where-to-repair/", label: "エアコン修理はどこに頼むか" },
                { href: "/cost/repair-price/", label: "エアコン修理の費用" },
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
