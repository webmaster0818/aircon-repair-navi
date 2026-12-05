import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの取り付け時期はいつがよいか｜消費者物価指数で見た月別の価格の動きと工事が混み合う7〜8月【2026年12月確認】",
  description:
    "エアコンの購入・取り付けに向く時期を、総務省の消費者物価指数（ルームエアコン・月次）の2022〜2025年の動きと、業界団体が案内する工事の混雑時期（7〜8月）から整理しました。",
  alternates: { canonical: "/guide/installation-timing/" },
};

const UPDATED = "2026年12月6日";

// 総務省統計局 2025年基準消費者物価指数 品目別価格指数 全国 月次「ルームエアコン」（2025年=100）
// ratio = 各年の12か月平均を100としたときの各月の値を、2022〜2025年の4年で平均（当サイト算出）
const months = [
  { m: "1月", ratio: "90.5", y2025: "96.3", y2026: "95.0" },
  { m: "2月", ratio: "89.2", y2025: "94.0", y2026: "98.4" },
  { m: "3月", ratio: "90.9", y2025: "96.0", y2026: "108.3" },
  { m: "4月", ratio: "100.6", y2025: "104.5", y2026: "113.2" },
  { m: "5月", ratio: "108.7", y2025: "107.8", y2026: "116.9" },
  { m: "6月", ratio: "108.6", y2025: "105.6", y2026: "114.2" },
  { m: "7月", ratio: "105.2", y2025: "102.1", y2026: "113.8" },
  { m: "8月", ratio: "103.6", y2025: "100.5", y2026: "114.6" },
  { m: "9月", ratio: "101.0", y2025: "96.8", y2026: "112.0" },
  { m: "10月", ratio: "101.9", y2025: "101.2", y2026: "112.9" },
  { m: "11月", ratio: "100.8", y2025: "99.0", y2026: "（未公表）" },
  { m: "12月", ratio: "98.8", y2025: "96.3", y2026: "（未公表）" },
];

const years = [
  { y: "2022年", low: "2月（67.5）", high: "6月（87.8）", gap: "約30%" },
  { y: "2023年", low: "2月（74.5）", high: "5月（96.2）", gap: "約29%" },
  { y: "2024年", low: "1月（82.1）", high: "6月（100.5）", gap: "約22%" },
  { y: "2025年", low: "2月（94.0）", high: "5月（107.8）", gap: "約15%" },
];

const faqs = [
  {
    q: "エアコンの取り付けはいつ頼むのがよいですか？",
    a: "工事の予約を取りやすいのは夏の前です。日本冷凍空調工業会など4団体の案内では、例年7〜8月は修理や設置工事の依頼が集中し、工事までお待たせすることがあると説明しています。価格の面では、当サイトが総務省の消費者物価指数（ルームエアコン）を集計したところ、2022〜2025年は毎年1〜3月が低く、5〜6月が高い傾向でした。",
  },
  {
    q: "エアコンが一番安くなる月はいつですか？",
    a: "消費者物価指数（ルームエアコン・全国）では、2022〜2025年の4年とも、年間で最も低いのは1月か2月でした（当サイト集計・2026年12月6日確認）。ただし物価指数は全国の店頭価格の動きを示すもので、個々の店舗や機種の価格を示すものではありません。",
  },
  {
    q: "夏に壊れた場合はどうすればよいですか？",
    a: "7〜8月は工事や修理が混み合うため、取り付けまで日数がかかる場合があります。修理と買い替えのどちらにするかの判断は、修理と買い替えの比較のページをご覧ください。修理業者の繁忙期は、エアコン修理の繁忙期カレンダーにまとめています。",
  },
  {
    q: "取り付けの前に確認しておくことはありますか？",
    a: "専用コンセントの有無、室外機の置き場所、配管穴の位置、マンションの場合は管理規約で申請が必要な工事かどうかを確認しておくと、当日の追加工事を減らせます。夏前に今のエアコンを試運転しておくと、不具合に早く気付けます。",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function InstallationTimingPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/installation-timing/" },
          { name: "エアコンの取り付け時期", href: "/guide/installation-timing/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの取り付け時期はいつがよいか
            <br className="hidden md:block" />
            月別の価格の動きと工事が混み合う時期
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-06">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの購入と取り付けは、<strong className="font-semibold text-slate-900">工事が混み合う7〜8月を避け、価格が比較的低い1〜3月から春先までに済ませる</strong>のが一つの目安です。
            当サイトでは{UPDATED}に、総務省統計局の消費者物価指数（品目「ルームエアコン」・全国・月次）を2022〜2025年の4年分集計し、月ごとの価格の動きを確認しました。あわせて、業界団体とメーカーが案内している工事の混雑時期をまとめています。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>物価指数は4年とも1月か2月が年間で最も低く、5月か6月が最も高い（当サイト集計）</li>
              <li>4年平均では、2月は年平均より約11%低く、5〜6月は約9%高い</li>
              <li>例年7〜8月は修理・設置工事の依頼が集中し、工事まで待つことがある（業界4団体の案内）</li>
              <li>パナソニックの解説記事でも、工事が空いている春と秋を勧めている</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">月別の価格の動き（消費者物価指数・ルームエアコン）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className={th}>月</th>
                    <th className={th}>2022〜2025年の平均（各年の年平均＝100）</th>
                    <th className={th}>2025年の指数</th>
                    <th className={th}>2026年の指数</th>
                  </tr>
                </thead>
                <tbody>
                  {months.map((r) => (
                    <tr key={r.m}>
                      <td className={`${td} font-semibold`}>{r.m}</td>
                      <td className={td}>{r.ratio}</td>
                      <td className={td}>{r.y2025}</td>
                      <td className={td}>{r.y2026}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              出典：総務省統計局「2025年基準消費者物価指数 長期時系列データ 品目別価格指数 全国 月次」の品目「ルームエアコン」（2025年＝100、2026年10月分まで公表・{UPDATED}取得）。左の列は、各年の12か月平均を100としたときの各月の値を2022〜2025年で平均した当サイトの計算です。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              4年間の平均で最も低いのは2月（89.2）、最も高いのは5月（108.7）と6月（108.6）でした。指数は毎年4月から上がり始め、5〜6月に年間の高値を付けたあと、秋から冬にかけて下がる動きを繰り返しています。2026年も1月の95.0から5月の116.9まで上がりました。
            </p>
            <div className="overflow-x-auto mt-5">
              <table className="w-full border-collapse text-sm min-w-[480px]">
                <thead>
                  <tr>
                    <th className={th}>年</th>
                    <th className={th}>最も低い月（指数）</th>
                    <th className={th}>最も高い月（指数）</th>
                    <th className={th}>高低の差</th>
                  </tr>
                </thead>
                <tbody>
                  {years.map((r) => (
                    <tr key={r.y}>
                      <td className={`${td} font-semibold`}>{r.y}</td>
                      <td className={td}>{r.low}</td>
                      <td className={td}>{r.high}</td>
                      <td className={td}>{r.gap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：同上。高低の差は「最も高い月÷最も低い月−1」の当サイトの計算です。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              消費者物価指数は全国の店頭などで調べた価格の動きを示す指数で、個々の店舗・機種の販売価格や値引き額を示すものではありません。また、指数は年ごとの値上がりの影響も含んでいるため、同じ年の中で月を比べる目安としてご覧ください。実際の価格は、標準工事費や既存エアコンの取り外し・処分費を含めた総額で比べることをおすすめします。工事費の内訳は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け工事の費用</Link>にまとめています。
            </p>
          </section>

          <section id="busy" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">工事が混み合う時期</h2>
            <p className="text-sm leading-7 text-slate-700">
              日本冷凍空調工業会・家電製品協会・全国電機商業組合連合会・大手家電流通協会の4団体による試運転の呼びかけ（長浜市のウェブサイトに掲載）では、「夏本番の修理や設置工事は非常に混み合います」とし、例年、依頼が集中する7〜8月は工事実施まで待つことがあると案内しています。同じ資料では、夏本番の前にメーカー推奨の試運転を行い、不具合がないか確認するよう呼びかけています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              パナソニックの暮らしの情報サイト「UP LIFE」の記事（2023年9月21日掲載・戸井田園子氏の監修）でも、取付工事の繁忙期は売れ行きが高まる夏であり、工事が空いていて日にちを指定しやすい秋と春を勧めています。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              取り付け工事そのものにかかる時間は<Link href="/guide/installation-time/" className="text-sky-700 underline">エアコンの取り付け時間</Link>で、修理の依頼が集中する時期は<Link href="/guide/busy-season/" className="text-sky-700 underline">エアコン修理の繁忙期カレンダー</Link>でご説明しています。
            </p>
          </section>

          <section id="plan" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">時期ごとの進め方の目安</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-2">
              <li><strong>1〜3月</strong>：物価指数が年間で最も低い時期です。暖房の使用中でも、買い替えを決めている場合は見積もりを取り始めると、夏前に余裕をもって工事日を選べます。</li>
              <li><strong>4〜6月</strong>：指数は上がり始めますが、7〜8月の工事集中の前です。今のエアコンの試運転を行い、不具合があれば早めに修理か買い替えを判断してください。</li>
              <li><strong>7〜8月</strong>：工事の依頼が集中する時期です。故障した場合は、工事日の目安を確認したうえで依頼先を選んでください。</li>
              <li><strong>9〜12月</strong>：指数は5〜6月の高値より下がり、工事の混雑も落ち着く時期です。冷房シーズンに不調があったエアコンの買い替えに向いています。</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              自治体によっては、省エネ性能の高いエアコンへの買い替えに補助金を出しています。受付期間や予算の上限がある制度が多いため、<Link href="/guide/subsidy/" className="text-sky-700 underline">エアコンの補助金</Link>で受付状況もご確認ください。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼する前に確認しておくこと</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>専用コンセントの有無と電圧（<Link href="/guide/dedicated-outlet/" className="text-sky-700 underline">エアコンの専用コンセント</Link>）</li>
              <li>室外機の置き場所（<Link href="/guide/outdoor-unit-location/" className="text-sky-700 underline">室外機の設置場所</Link>）</li>
              <li>配管穴の位置と径（<Link href="/guide/pipe-hole-position/" className="text-sky-700 underline">エアコンの穴の位置</Link>）</li>
              <li>マンションの場合は管理規約の申請（<Link href="/guide/condo-installation/" className="text-sky-700 underline">マンションでのエアコン取り付け</Link>）</li>
              <li>既存エアコンの取り外しと処分の方法（<Link href="/guide/free-collection/" className="text-sky-700 underline">エアコンの処分と回収</Link>）</li>
            </ul>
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
              <li>総務省統計局「2025年基準消費者物価指数 長期時系列データ 品目別価格指数 全国 月次」（e-Stat）https://www.e-stat.go.jp/stat-search/files?stat_infid=000040482945</li>
              <li>日本冷凍空調工業会・家電製品協会・全国電機商業組合連合会・大手家電流通協会「夏シーズンの前に今すぐエアコンの試運転を実施しよう！」（長浜市掲載）https://www.city.nagahama.lg.jp/cmsfiles/contents/0000011/11631/6_Arcondicionado.pdf</li>
              <li>パナソニック UP LIFE「エアコン購入に最適な時期は？ 取付けや工事の確認ポイントも紹介」（2023年9月21日）https://panasonic.jp/life/air/170033.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け工事の費用" },
                { href: "/guide/installation-time/", label: "エアコンの取り付け時間" },
                { href: "/guide/busy-season/", label: "エアコン修理の繁忙期カレンダー" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
                { href: "/guide/subsidy/", label: "エアコンの補助金" },
                { href: "/guide/2027-problem/", label: "エアコンの2027年問題" },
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
