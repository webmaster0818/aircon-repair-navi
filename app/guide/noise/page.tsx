import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの異音「ガガガ」「カタカタ」の原因｜メーカー6社の公式説明で音別に確認【2026年12月】",
  description:
    "エアコンの異音を、ダイキン・三菱電機・日立・シャープ・東芝・ゼネラルの公式FAQと取扱説明書で音別に確認しました。「ガガガ」「カタカタ」はパネルやフィルターの取り付け不良、「プシュー」は暖房の霜取りの音とされています。すぐ止めるべき音と、公式の修理料金の目安も掲載しています。",
  alternates: { canonical: "/guide/noise" },
};

const UPDATED = "2026年12月30日";

const toc = [
  { id: "summary", label: "異音の見分け方（早見）" },
  { id: "gagaga", label: "「ガガガ」「カタカタ」が鳴るときの確認手順" },
  { id: "types", label: "音の種類別の早見表（メーカー6社）" },
  { id: "outdoor", label: "室外機の音が大きいとき" },
  { id: "callpro", label: "すぐに止めて点検を依頼する音" },
  { id: "price", label: "異音の修理料金の目安（公式）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典" },
];

const careSounds = [
  { sound: "カタカタ・ガガガ・ガタン", meaning: "フロントパネルやエアフィルターなどが正しく取り付けられていない可能性", action: "パネル・フィルター・ダストボックスを取り付け直す", maker: "日立（三菱電機・ゼネラルも、フィルター掃除中の「ガタガタ」「カチッカチッ」に同じ説明）" },
  { sound: "ポコポコ・ポンポン・ボコボコ", meaning: "排水用のドレンホースから外の空気が入る音", action: "換気扇を止める、窓や給気口を開ける。続く場合は逆止弁", maker: "6社とも同じ趣旨" },
  { sound: "ゴー・ボー・ヒューヒュー", meaning: "フィルターの汚れで風の通りが悪くなり、風の音が大きくなっている可能性", action: "フィルターを掃除する、風量を下げる", maker: "ダイキン・東芝" },
  { sound: "シャー・ジー・パチパチ", meaning: "空気清浄ユニットの動作音、または汚れによる異常放電の可能性（東芝）。ユニットの汚れ（ゼネラル）", action: "掃除できる機種は取扱説明書の手順で掃除する。運転中は電極部に触れない", maker: "東芝・ゼネラル" },
];

const normalSounds = [
  { sound: "プシュー・ブシュー", meaning: "冷媒の流れが切り替わる音。暖房の霜取り運転や運転停止のときなどに出る", maker: "6社" },
  { sound: "シュルシュル・シャー・ジュルジュル・グッグッ", meaning: "エアコンの内部を冷媒が流れる音", maker: "ダイキン・日立・シャープ・東芝・ゼネラル（三菱電機は「水が流れる音」と表記）" },
  { sound: "ピシッ・パキ・ガチッ・ミシッ", meaning: "温度の変化で、パネルなどの樹脂部品が伸び縮みする音。暖房の使い始めや停止後に出やすい", maker: "6社" },
  { sound: "カチッ・ウィーン・コトコト", meaning: "風向きを変える板などの部品が動く音（ダイキン・シャープ）、室外機への通電を入・切する音（シャープ）", maker: "ダイキン・シャープ" },
  { sound: "シャカシャカ・カサカサ・ブーン・チリチリ", meaning: "フィルターの自動掃除が動いている音。運転停止後に鳴ることもある", maker: "三菱電機・日立・シャープ・ゼネラル" },
  { sound: "ポタポタ・ピチャピチャ", meaning: "結露水が内部の受け皿に落ちる音。水が漏れていなければ故障ではないとされている", maker: "ダイキン・日立" },
];

const serviceSounds = [
  { sound: "キュルキュル・キーキー・ガリガリ", meaning: "ファンなどの動く部品が当たり、こすれている可能性", maker: "ダイキン" },
  { sound: "コトコト・カサカサ・カッカッ（物が当たるような音）", meaning: "ファンが周辺の部品に接触している、または内部に異物が入っている可能性", maker: "日立" },
  { sound: "ピーピー（警報のように鳴り続ける）", meaning: "エラー状態。電源を切って1分ほど待ち、入れ直しても再び鳴る場合は故障の可能性", maker: "ダイキン" },
  { sound: "異常な音がしてガタガタと振動する", meaning: "直ちに使用を中止し、電源プラグを抜いて点検・修理を依頼する症状", maker: "シャープ" },
  { sound: "運転音が異常に大きい", meaning: "すぐに運転を停止し、電源プラグを抜いて点検修理を相談する症状", maker: "ゼネラル" },
];

const prices = [
  { maker: "シャープ", item: "室内機から気になる音がする（部品交換）", price: "18,000〜50,000円" },
  { maker: "シャープ", item: "室外機から気になる音がする（部品交換）", price: "18,000〜50,000円" },
  { maker: "シャープ", item: "室外機から気になる音がする（圧縮機など冷媒回路の交換・購入後5年以上）", price: "60,000〜98,000円" },
  { maker: "三菱電機", item: "室内機からポコポコ異音がする（清掃・調整・部品追加）", price: "8,800〜13,200円" },
  { maker: "ダイキン", item: "室内機のファンが回らない", price: "51,000〜98,000円程度" },
  { maker: "ダイキン", item: "室外機のファンが回らない", price: "37,000〜79,000円程度" },
];

const faqs = [
  {
    q: "エアコンの「ガガガ」という音は故障によるものですか？",
    a: "故障とは限りません。日立は、室内機の「カタカタ」「ガガガ」「ガタン」という音について、フロントパネルやエアフィルターなどが正しく取り付けられていない可能性があると説明しています。取り付け直しても改善しない場合や、大きな音がする場合は、販売店または修理相談窓口への点検の相談を案内しています（2026年12月30日確認）。",
  },
  {
    q: "暖房中に「プシュー」という音がするのは故障ですか？",
    a: "ダイキン・東芝・シャープ・ゼネラルは、霜取り運転のときなどに出る音と説明しており、ダイキン・東芝・ゼネラルは故障ではないとしています（2026年12月30日確認）。霜取り運転は、暖房中に室外機に付いた霜を溶かす運転です。",
  },
  {
    q: "冬になると室外機の音が大きくなるのはなぜですか？",
    a: "三菱電機は、気温が低い日は室温と設定温度の差が大きくなりやすく、室外機の圧縮機の回転数が上がるため動作音が大きくなることがあるが、故障ではないと説明しています。日立とシャープも、暖房時や気温が低い日に室外機の音が大きくなる場合があると案内しています（2026年12月30日確認）。",
  },
  {
    q: "異音がする状態で使い続けても問題ありませんか？",
    a: "音の種類によります。冷媒が流れる音や樹脂部品のきしみ音は、メーカー各社が故障ではないと説明しています。一方、シャープは「異常な音やガタガタと振動する」場合、ゼネラルは「運転音が異常に大きい」場合に、運転を止めて電源プラグを抜き、点検・修理を依頼するよう取扱説明書に記載しています（2026年12月30日確認）。焦げ臭いにおいをともなう場合も同じです。",
  },
  {
    q: "異音の修理費用はどのくらいかかりますか？",
    a: "シャープの公式の目安では、室内機・室外機とも、気になる音がする場合の部品交換が18,000〜50,000円、室外機の圧縮機など冷媒回路の交換が60,000〜98,000円です。三菱電機は、室内機のポコポコ音の修理を8,800〜13,200円としています（いずれも税込・2026年12月30日確認）。実際の金額は機種や原因によって異なるため、見積もりでご確認ください。",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2 text-left";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "エアコンの異音「ガガガ」「カタカタ」の原因｜メーカー6社の公式説明で音別に確認【2026年12月】",
  datePublished: "2026-06-29",
  dateModified: "2026-12-30",
  author: { "@type": "Organization", name: "エアコン修理ナビ編集部" },
  publisher: { "@type": "Organization", name: "エアコン修理ナビ" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/noise" },
          { name: "エアコンの異音の原因と対処", href: "/guide/noise" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">
            症状別ガイド
          </p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの異音「ガガガ」「カタカタ」の原因：
            <br className="hidden md:block" />
            メーカー6社の公式説明で音別に確認
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <Image
              src="/images/hero-c.jpg"
              alt="エアコンの異音を確認するイメージ"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 pt-8">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            室内機の<strong className="font-semibold text-slate-900">「ガガガ」「カタカタ」という音は、パネルやフィルターが正しく取り付けられていない場合があり、付け直しで改善することがあります</strong>（日立の公式FAQ）。
            一方、「キュルキュル」とこすれる音や、大きな振動をともなう音は点検が必要です。
            当サイトでは、ダイキン・三菱電機・日立・シャープ・東芝・ゼネラルの6社の公式FAQと取扱説明書を{UPDATED}に確認し、音の種類ごとに整理しました。
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            ※音の聞こえ方には個人差があり、同じ音でも機種によって原因が異なる場合があります。お使いの機種の取扱説明書もあわせてご確認ください。パナソニックは公式FAQを確認できなかったため、掲載していません。
          </p>
        </div>

        <nav aria-label="目次" className="max-w-3xl mx-auto px-5 mt-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-sm font-bold text-slate-700 mb-3 tracking-wide">目次</p>
            <ol className="space-y-2 text-[0.95rem] text-slate-700">
              {toc.map((t, i) => (
                <li key={t.id} className="flex gap-3">
                  <span className="text-sky-600 font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${t.id}`} className="hover:text-sky-700 hover:underline underline-offset-4">{t.label}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">異音の見分け方（早見）</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li><strong className="text-slate-900">故障ではないとされる音</strong>：プシュー、シュルシュル、ピシッ、カチッ、ウィーン など</li>
              <li><strong className="text-slate-900">お手入れや付け直しで改善することがある音</strong>：ガガガ、カタカタ、ポコポコ、ゴー など</li>
              <li><strong className="text-slate-900">点検を依頼する音</strong>：キュルキュル、ガリガリ、鳴り続けるピーピー、異常に大きい音、ガタガタという振動</li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              ダイキンは、故障ではない音であっても、以前より音が大きくなった場合や、以前はしなかった音が突然するようになった場合は、販売店または同社への点検の依頼を案内しています。
            </p>
          </section>

          <section id="gagaga" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">「ガガガ」「カタカタ」が鳴るときの確認手順</h2>
            <ol className="list-decimal pl-6 space-y-3 text-slate-700 leading-7">
              <li><strong>鳴るタイミングを確認する</strong>：電源を入れた直後だけの「カタカタ」は、室外機の電磁弁が開閉する音の可能性があり、日立は故障ではないと説明しています。</li>
              <li><strong>フィルターの自動掃除中かを確認する</strong>：三菱電機は、フィルター掃除中に「ガタッ」「バキッ」や連続した「ガタガタ」という音がする場合、ダストボックスやフィルターカセットが正しく取り付けられていないと説明しています。</li>
              <li><strong>運転を止め、電源プラグを抜いてから付け直す</strong>：フロントパネル、エアフィルター、ダストボックスを、取扱説明書の手順で取り付け直します。</li>
              <li><strong>室外機の周りを確認する</strong>：ダイキンは、室外機の周りに物があると、ガタガタという振動音やファンの音が反響して大きくなる原因になるとして、物を取り除くよう案内しています。</li>
              <li><strong>改善しない場合は点検を依頼する</strong>：付け直しても鳴る場合や、大きな音がする場合は、ファンへの接触や異物の可能性があります。内部は分解せず、販売店やメーカーの窓口にご相談ください。</li>
            </ol>
          </section>

          <section id="types" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">音の種類別の早見表（メーカー6社）</h2>
            <h3 className="font-bold text-slate-900 text-lg mb-3">お手入れや付け直しで改善することがある音</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead><tr><th className={th}>音</th><th className={th}>公式が示す原因</th><th className={th}>対処</th><th className={th}>説明しているメーカー</th></tr></thead>
                <tbody>
                  {careSounds.map((r) => (
                    <tr key={r.sound}><td className={`${td} font-bold text-sky-700`}>{r.sound}</td><td className={td}>{r.meaning}</td><td className={td}>{r.action}</td><td className={td}>{r.maker}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              ポコポコ音の止め方は、<Link href="/guide/pokopoko-noise/" className="text-sky-700 underline">エアコンのポコポコ音の原因と止め方</Link>に詳しく掲載しています。
            </p>
            <h3 className="font-bold text-slate-900 text-lg mt-8 mb-3">故障ではないとされる音</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead><tr><th className={th}>音</th><th className={th}>公式が示す原因</th><th className={th}>説明しているメーカー</th></tr></thead>
                <tbody>
                  {normalSounds.map((r) => (
                    <tr key={r.sound}><td className={`${td} font-bold text-sky-700`}>{r.sound}</td><td className={td}>{r.meaning}</td><td className={td}>{r.maker}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">※{UPDATED}に、各社の公式FAQ・取扱説明書の記載を当サイトで整理しました。取扱説明書は、三菱電機・シャープ・ゼネラルの一部機種のものです。</p>
          </section>

          <section id="outdoor" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機の音が大きいとき</h2>
            <p className="leading-8 text-slate-700">
              三菱電機は、気温が低い日は圧縮機の回転数が上がり、室外機の音が大きくなることがあるものの、故障ではないと説明しています。始動時や室温が変化したときに、唸るような音が聞こえる場合もあるとしています。
              音が気になる場合、シャープは室外機パワーを「低め」に設定する方法を、東芝は室外機の静音設定を案内しています。東芝は、静音設定にすると運転開始時の暖まりが弱くなることがあると説明しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              日立は、該当しない異音がする場合や、運転音が急に大きくなって止まらない場合は、室外機に問題が発生している可能性があるとして、運転を停止して点検を相談するよう案内しています。
            </p>
          </section>

          <section id="callpro" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">すぐに止めて点検を依頼する音</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead><tr><th className={th}>音・状態</th><th className={th}>公式の説明</th><th className={th}>メーカー</th></tr></thead>
                <tbody>
                  {serviceSounds.map((r) => (
                    <tr key={r.sound}><td className={`${td} font-bold text-amber-800`}>{r.sound}</td><td className={td}>{r.meaning}</td><td className={`${td} whitespace-nowrap`}>{r.maker}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              焦げ臭いにおいがする、電源プラグが異常に熱い、ブレーカーが頻繁に落ちるといった症状がある場合も、運転を止めて電源プラグを抜き、点検をご依頼ください。
              冷えない・水漏れなどほかの症状がある場合は、<Link href="/symptom/noise" className="text-sky-700 underline">異音の症状ページ</Link>から対応する業者をご確認いただけます。
            </p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">異音の修理料金の目安（公式）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[520px]">
                <thead><tr><th className={th}>メーカー</th><th className={th}>症状・作業</th><th className={th}>目安（税込）</th></tr></thead>
                <tbody>
                  {prices.map((r) => (
                    <tr key={r.maker + r.item}><td className={`${td} whitespace-nowrap`}>{r.maker}</td><td className={td}>{r.item}</td><td className={`${td} font-semibold whitespace-nowrap`}>{r.price}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              いずれも技術料・部品代・出張料を含む目安で、メーカーに直接依頼した場合の金額です（{UPDATED}確認）。シャープとダイキンは保証期間終了後の目安です。ダイキンは異音の項目がないため、ファンの修理の目安を参考として掲載しています。
              修理をしなかった場合も、シャープは出張診断料9,020円（出張距離20km以内）、三菱電機は見積診断料5,390円がかかります。
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              ファンの交換費用は<Link href="/cost/fan-motor/" className="text-sky-700 underline">ファンモーターの交換費用</Link>をご覧ください。
            </p>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">よくある質問</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f, i) => (
                <details key={i} className="group py-4">
                  <summary className="flex cursor-pointer items-start gap-3 font-semibold text-slate-800 list-none">
                    <span className="text-sky-600">Q.</span>
                    <span>{f.q}</span>
                  </summary>
                  <p className="mt-3 pl-7 text-slate-600 leading-7 text-[0.95rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="sources" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>ダイキン「室内機から変わった音がする」https://www.daikincc.com/faq/customer/web/knowledge3009.html ／「室外機から変わった音がする」https://www.daikincc.com/faq/customer/web/knowledge3010.html ／「ファンが回らない（修理金額）」https://www.daikincc.com/faq/customer/web/knowledge2741.html</li>
              <li>三菱電機 よくあるご質問 No.9491・2659・723 https://faq01.mitsubishielectric.co.jp/faq/show/9491?site_domain=default ／取扱説明書（MSZ-R2223 ほか）／修理料金の目安 https://www.mitsubishielectric.co.jp/ldg/repair/charge/kirigamine.html</li>
              <li>日立「室内機の音の原因を知りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-65.html ／「カタカタと音がします。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-70.html ／「室外機の音が気になります。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/a07.html</li>
              <li>シャープ 取扱説明書（AC-N22ATC ほか）https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf ／出張修理概算料金 https://jp.sharp/support/repair_cost_air_con.html</li>
              <li>東芝 よくあるご質問 ID 642・685・2672 https://faq-toshiba-lifestyle.dga.jp/answer.html?id=2672</li>
              <li>ゼネラル 取扱説明書（AS-AH221L ほか、AS-ZN253N ほか）https://fujitsu-general.com/datafiles/W9322864420-0301_OM_Ja_AS-ZN253N-W.pdf</li>
            </ul>

            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">異音が続く場合の専門業者への相談</p>
              <p className="text-sky-100 text-sm mb-5">無料見積もりで原因と費用の目安を確認できます。</p>
              <Link href="/ranking" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                修理業者ランキングを見る
              </Link>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/repair-price/", label: "エアコン修理の費用・料金相場" },
                { href: "/guide/pokopoko-noise/", label: "エアコンのポコポコ音の原因と止め方" },
                { href: "/guide/heating-not-working/", label: "エアコンの暖房が効かない原因" },
                { href: "/symptom/noise", label: "エアコンの異音の症状ページ" },
                { href: "/company/aircon-trouble-center", label: "エアコントラブルセンターの口コミ・評判" },
                { href: "/company/denki-koujiya", label: "電気の工事屋さんの口コミ・評判" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
