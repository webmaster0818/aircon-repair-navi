import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "日立の凍結洗浄とは｜動く条件・時間（約20〜240分）・電気代・手動での開始方法と、カビが取れない理由を公式FAQで確認【2026年12月確認】",
  description:
    "日立の凍結洗浄の仕組み・自動で動く条件（運転時間の合計約42時間または84時間など）・動作時間（約20〜240分）・電気代（1回約8円）・手動での開始方法を日立の公式FAQで整理しました。発生したカビは凍結洗浄では除去できない点も掲載しています。",
  alternates: { canonical: "/guide/hitachi-freeze-wash/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "凍結洗浄はどのくらいの頻度で動きますか？",
    a: "お買い上げ時の設定では、運転時間の合計が約42時間または84時間に達した後、エアコンを約10分または約30分以上運転して停止したときに、温度・湿度などの条件を満たすと自動で動きます（日立公式FAQ・2026年12月3日確認）。",
  },
  {
    q: "凍結洗浄の時間と電気代はどのくらいですか？",
    a: "室内機凍結洗浄の動作時間は約20〜240分間です。電気代について日立は「1回あたり約8円」（1kWh＝31円で計算・2024年9月現在の単価）としています。室外機凍結洗浄の動作時間は約60分間です。",
  },
  {
    q: "凍結洗浄が動かないのはなぜですか？",
    a: "室温約10〜32℃・室内の湿度約30〜70％・外気温約1〜43℃の条件を満たしていない、エアコンを運転している、リモコンに「室内洗浄なし」または「洗浄なし」と表示されている（自動で動かない設定）などが考えられます。湿度が高い梅雨時期や、冬季に外気温が氷点下を下回る場合は動作しません。",
  },
  {
    q: "凍結洗浄でカビは取れますか？",
    a: "取れません。日立は「発生したカビを凍結洗浄で除去することはできません」としており、凍結洗浄で汚れを落としきれなかった場合や内部にカビが発生した場合は、エアコンクリーニングを依頼するよう案内しています。",
  },
  {
    q: "凍結洗浄中にパキパキと音がするのは故障ですか？",
    a: "日立は、キシキシ・パキパキなどの音は熱交換器のフィンが凍結・解凍するときの音で、室内機凍結洗浄の動作中に発生することがあるとしています。音が続く・水が漏れるなど別の症状がある場合は、修理窓口にご相談ください。",
  },
];

const steps = [
  { step: "ファン掃除", detail: "ファンを逆回転させ、ホコリを熱交換器や排水トレーへ集める（約5秒間）" },
  { step: "凍結", detail: "急速冷却で熱交換器に大量の霜をつける" },
  { step: "解凍", detail: "一気に溶かして熱交換器と可動ブラシの汚れを洗い流す。洗浄した水はドレンホースを通って室外へ排水" },
  { step: "乾燥", detail: "熱交換器とファンブラシを乾燥（暖房運転後の凍結洗浄では乾燥をしない）" },
];

const conds = [
  { item: "運転時間", v: "エアコンを約10分または約30分以上運転して停止したときに、運転時間の合計が約42時間または84時間経過している" },
  { item: "室温・室内の湿度", v: "約10〜32℃・約30〜70％" },
  { item: "外気温", v: "約1〜43℃" },
  { item: "センサー搭載機種", v: "くらしAIカメラ・日照センサーの検知条件もある（機種の取扱説明書で確認）" },
  { item: "動かない時期", v: "梅雨や雨が降り続いた湿度の高い時期、冬季に外気温が氷点下を下回る場合" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function HitachiFreezeWashPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/hitachi-freeze-wash/" },
          { name: "日立の凍結洗浄とは", href: "/guide/hitachi-freeze-wash/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">メーカー別ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            日立の凍結洗浄とは
            <br className="hidden md:block" />
            動く条件・時間・電気代と使い方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            日立の凍結洗浄は、<strong className="font-semibold text-slate-900">熱交換器を凍らせて霜を付け、その霜を溶かして汚れを洗い流す機能</strong>です。
            当サイトでは{UPDATED}に、日立ルームエアコン「白くまくん」の公式FAQとラインアップ比較ページを確認し、動く条件・時間・電気代・手動での開始方法・動かないときの確認点を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>自動で動く：運転時間の合計<strong>約42時間または84時間</strong>ごと、運転停止後に条件を満たすと動作</li>
              <li>動作時間：室内機<strong>約20〜240分間</strong>、室外機 約60分間。電気代は<strong>1回約8円</strong></li>
              <li>室外機の凍結洗浄は<strong>お買い上げ時に設定されていない</strong>ため、自分で設定が必要</li>
              <li><strong>発生したカビは凍結洗浄では除去できない</strong>。その場合はクリーニングを依頼</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="flow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室内機凍結洗浄の流れ</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className={th}>工程</th>
                    <th className={th}>内容</th>
                  </tr>
                </thead>
                <tbody>
                  {steps.map((s) => (
                    <tr key={s.step}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{s.step}</td>
                      <td className={td}>{s.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立「「凍結洗浄」の動作条件や機能を知りたいです。」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              動作中は「クリーン」または「洗浄」ランプが点灯し、終了すると消灯します。日立は、室内機凍結洗浄中は窓や戸を開放しないよう求めています（露が付き、落ちて家財などをぬらす原因になることがあるため）。
              「凍結洗浄 除菌ヒートプラス」搭載機種の「ヒートプラス」機能は、ファン掃除の前に熱交換器とファンを熱して油汚れを落としやすくするもので、お買い上げ時は設定されていません。
            </p>
          </section>

          <section id="conditions" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">自動で動く条件</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">お買い上げ時は、運転停止後に次の条件をすべて満たすと、自動でファン掃除と室内機凍結洗浄が動作します。</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <tbody>
                  {conds.map((c) => (
                    <tr key={c.item}>
                      <th className={`${th} text-left whitespace-nowrap`}>{c.item}</th>
                      <td className={td}>{c.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立「「凍結洗浄」の動作条件や機能を知りたいです。」「凍結洗浄が動かないです。」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              室外機凍結洗浄は、設定してから約2か月経過するごとに、室温・外気温が約5〜25℃のときに動作します。夏季や冬季は条件を満たさないことが増えるとしています。機種によっては室外機の凍結洗浄機能はありません。
            </p>
          </section>

          <section id="manual" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">手動で開始する方法・止める方法</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>リモコンに「凍結洗浄」ボタンがある：ボタンを押す</li>
              <li>「凍結洗浄」ボタンがない：扉を開いて「洗浄」ボタンを約3秒間押し続ける</li>
              <li>開始されない場合：フィルター掃除の終了・中止から5分以上、室内機凍結洗浄の終了・中止から1時間以上たっていない</li>
              <li>止める：動作中に「停止」ボタンを押す。機種によってはその後乾燥運転が入るため、再度「停止」を押す。途中で止めると、次回の運転停止時に凍結洗浄が動作することがある</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              室外機の凍結洗浄はリモコンからすぐに開始することはできず、設定が必要です。設定方法は機種によって異なるため、取扱説明書をご確認ください。
            </p>
          </section>

          <section id="lineup" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">現行ラインアップでの搭載</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立のラインアップ比較ページ（{UPDATED}確認）では、プレミアムモデル・スリムモデルが「凍結洗浄 除菌ヒートプラス」（プレミアムモデルは銅 排水トレー自動お掃除も）、薄型モデル・ベーシックモデル・2027年度省エネ基準達成のベーシックモデルが「凍結洗浄 Light」を搭載しています。
              室外機の凍結洗浄は5モデルすべてに搭載され、ファン自動お掃除はプレミアムモデル・スリムモデルのみです。
              「凍結洗浄 Light」と通常の凍結洗浄の違いを説明した公式の記載は、当サイトでは確認できませんでした。
            </p>
          </section>

          <section id="cleaning" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニングが必要な場合</h2>
            <p className="text-sm leading-7 text-slate-700">
              日立は「室内機のファンの汚れを取りたいです。」のFAQで、次の場合はエアコンクリーニングを依頼するよう案内しています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>凍結洗浄を搭載していない製品</li>
              <li>凍結洗浄で汚れが落としきれなかった場合</li>
              <li>内部に発生したカビ（発生したカビを凍結洗浄で除去することはできません）</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              市販の洗浄スプレーについては、日立はエアコンの故障の原因となるため使用しないよう求めています。
              料金の目安は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金</Link>、お掃除機能付きエアコンのクリーニングについては<Link href="/guide/auto-clean-function/" className="text-sky-700 underline">エアコンのお掃除機能はいらない？</Link>でご説明しています。
              他社の乾燥機能（内部クリーン）との比較は<Link href="/guide/internal-clean/" className="text-sky-700 underline">エアコンの内部クリーンとは</Link>、日立のエラー表示は<Link href="/guide/error-code-hitachi/" className="text-sky-700 underline">日立エアコンのエラーコード</Link>をご覧ください。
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
              <li>日立「「凍結洗浄」の動作条件や機能を知りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-73.html</li>
              <li>日立「凍結洗浄が動かないです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-108.html</li>
              <li>日立「自動クリーン運転（凍結洗浄など）をすぐに開始したいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-110.html</li>
              <li>日立「ピキ・ジャバって何か知ってる？凍結洗浄ってどんな機能？」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-163.html</li>
              <li>日立「室内機のファンの汚れを取りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-33.html</li>
              <li>日立「室内機の音の原因を知りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-65.html</li>
              <li>日立「エアコンクリーニング（内部洗浄）をしたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-26.html</li>
              <li>日立 エアコンフルラインアップ シリーズ別かんたん比較 https://www.kadenova.global/ja-jp/hitachi/ra/fulllineup/comparison.html</li>
            </ul>
            <p className="mt-2 text-xs leading-6 text-slate-400">※日立家電品のサポートページは kadenfan.hitachi.co.jp から上記の URL に移転しています（製造元 ボッシュホームコンフォートジャパン株式会社）。</p>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/guide/mold-prevention/", label: "エアコンのカビ予防" },
                { href: "/guide/auto-clean-function/", label: "エアコンのお掃除機能はいらない？" },
                { href: "/guide/error-code-hitachi/", label: "日立エアコンのエラーコード" },
                { href: "/guide/smell/", label: "エアコンから変な臭いがする原因" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金" },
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
