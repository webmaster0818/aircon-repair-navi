import Link from "next/link";
import companies from "@/data/companies.json";
import AffiliateOfficialButton from "@/app/components/AffiliateOfficialButton";
import { FelmatOfficialButton } from "@/app/components/FelmatBanner";
import AreaFinder from "@/app/components/AreaFinder";
import SiteShot, { hasShot } from "@/app/components/SiteShot";

// 症状アイコンは2026-10-04に8点を同一スタイルで作り直した（512px/背景透過）。
// 色はブランド紺#0F4C81＋スカイ#38A3E0の2色のみ。カードの色は変えずに統一する。
const symptoms = [
  { icon: "/images/icons/icon-not-cooling.png", label: "冷えない", note: "ガス漏れ・フィルター詰まり", href: "/symptom/not-cooling" },
  { icon: "/images/icons/icon-water-leak.png", label: "水漏れ", note: "ドレンホース・結露", href: "/symptom/water-leak" },
  { icon: "/images/icons/icon-noise.png", label: "異音がする", note: "ガガガ・カラカラ音", href: "/symptom/noise" },
  { icon: "/images/icons/icon-bad-smell.png", label: "臭いがする", note: "カビ臭・酸っぱい臭い", href: "/symptom/bad-smell" },
  { icon: "/images/icons/icon-not-starting.png", label: "動かない", note: "電源が入らない", href: "/symptom/not-starting" },
  { icon: "/images/icons/icon-gas-leak.png", label: "ガス漏れ", note: "室外機・配管から", href: "/symptom/gas-leak" },
  { icon: "/images/icons/icon-remote-error.png", label: "リモコン不良", note: "反応しない・表示が消える", href: "/symptom/remote-error" },
  { icon: "/images/icons/icon-error-code.png", label: "エラーコード", note: "ランプ点滅・数字表示", href: "/symptom/error-code" },
];

const costTable = [
  { symptom: "ガス漏れ修理・ガス補充（ミツモア公式の相場）", range: "15,000〜19,500円" },
  { symptom: "冷媒系統部品の修理（ダイキン公式）", range: "145,000〜248,000円程度" },
  { symptom: "水漏れ・壁掛けタイプ（ダイキン公式）", range: "18,000〜68,000円程度" },
  { symptom: "運転しない・運転中に止まる（ダイキン公式）", range: "30,000〜81,000円程度" },
  { symptom: "ファンの修理・室外機／室内機（ダイキン公式）", range: "37,000〜79,000円／51,000〜98,000円程度" },
  { symptom: "圧縮機交換など溶接を伴う修理（ダイキン公式）", range: "約15万〜20万円程度" },
  { symptom: "リモコンの購入（ダイキン公式）", range: "2,000〜10,000円程度" },
];

const choosingPoints = [
  { iconType: "speed", title: "対応スピード", desc: "緊急時は、最短即日〜翌日に対応できる業者をおすすめします。受付時間もあわせてご確認ください。" },
  { iconType: "area", title: "対応エリア", desc: "全国対応か地域密着型かをご確認ください。地域によっては、対応できる業者が限られる場合があります。" },
  { iconType: "price", title: "料金の透明性", desc: "事前見積もりが無料で、追加料金の条件が明示されている業者をおすすめします。相場との比較もご検討ください。" },
  { iconType: "reviews", title: "実績・口コミ", desc: "施工実績数や口コミ評価に加え、有資格者が在籍しているかをご確認ください。" },
  { iconType: "guarantee", title: "保証・アフターケア", desc: "修理後の保証期間や、再修理への対応の有無を事前にご確認ください。" },
];

const faqs = [
  {
    q: "エアコン修理の費用相場はどのくらいですか？",
    a: "症状によって大きく異なります。ガス補充で2〜5万円、水漏れで3千〜3万円程度が目安です。コンプレッサー交換など大型修理は8〜20万円になることもあります。まずは無料見積もりの依頼をおすすめします。",
  },
  {
    q: "修理業者を選ぶ際は、どのような点を確認すればよいですか？",
    a: "対応スピード、料金の透明性、有資格者の在籍、口コミ・実績、保証内容の5点をご確認ください。複数の業者から見積もりを取ると、費用の相場を把握できます。",
  },
  {
    q: "エアコンは修理と買い替えのどちらが経済的ですか？",
    a: "修理費用が新品価格の50%以上になる場合や、使用年数が10年以上の場合は買い替えのほうが経済的な場合が多くなります。新しいエアコンは省エネ性能が向上しているため、電気代の節約も見込めます。",
  },
  {
    q: "緊急時に早く対応できる業者はどこですか？",
    a: "テイクサービスは、最短5分で現場に向かうと公称しています。エアコントラブルセンターも24時間365日受付で、即日の対応が可能です。",
  },
];

function Chevron({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

export default function HomePage() {
  // TOP3はアフィリエイト提携済みの業者のみで構成（施主方針・2026-07-16）
  const top3 = ["aircon-trouble-center", "take-service", "airhome-support"]
    .map((s) => companies.find((c) => c.slug === s))
    .filter((c): c is (typeof companies)[number] => c !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ============ ヒーロー ============
          2026-10-08 施主指示: 英字のラベルを外し、キービジュアルを最上部に全幅で置く。
          文字の上に色を被せず、写真と文字を上下に分ける。 */}
      <section className="bg-[var(--color-surface)] border-b border-[var(--color-line)]">
        <div className="relative w-full h-[220px] sm:h-[320px] lg:h-[440px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero.jpg"
            alt="エアコンの室内機を点検する修理スタッフ"
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority="high"
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-10 lg:py-14">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-14 items-start">
            <div>
              <h1 className="text-[28px] lg:text-[40px] font-bold leading-[1.45] text-[var(--color-ink)]">
                エアコン修理の
                <span className="text-[var(--color-brand)]">業者選び</span>を、
                <br className="hidden lg:block" />
                症状と費用の目安から支援します
              </h1>
              <p className="mt-6 text-sm lg:text-base text-[var(--color-ink-2)] leading-[2.1]">
                当サイトでは、エアコンの症状ごとの原因と対処法、修理費用の目安、全国25社の修理業者の情報を掲載しています。
                料金は、各社が公表している金額のみを掲載しています。
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link href="#symptom" className="ac-btn ac-btn-primary">
                  症状から探す
                  <Chevron />
                </Link>
                <Link href="#area" className="ac-btn ac-btn-outline">
                  エリアから探す
                  <Chevron />
                </Link>
              </div>
            </div>

            <dl className="grid grid-cols-3 border border-[var(--color-line)] rounded-lg overflow-hidden lg:mt-2">
              {[
                ["掲載業者", "25社"],
                ["対応エリア", "214"],
                ["症状別ガイド", "8種"],
              ].map(([k, v], i) => (
                <div key={k} className={`px-3 py-4 text-center ${i < 2 ? "border-r border-[var(--color-line)]" : ""}`}>
                  <dt className="text-[11px] text-[var(--color-ink-3)] tracking-wider">{k}</dt>
                  <dd className="text-xl font-bold text-[var(--color-brand)] leading-tight mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ============ 症状から探す ============ */}
      <section id="symptom" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <span className="ac-eyebrow">SYMPTOM SEARCH</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-3">症状から探す</h2>
          <p className="text-[var(--color-ink-2)] text-sm">該当する症状を選択すると、考えられる原因と対処法、費用の目安をご確認いただけます</p>
        </div>

        {/* カードの色は8枚すべて同一。選択肢ごとに色を変えない（施主指示④） */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {symptoms.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="ac-card group flex flex-col items-center text-center px-4 py-7 hover:border-[var(--color-brand)] hover:bg-[var(--color-brand-wash)] transition-colors"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.icon} alt="" width={112} height={112} className="w-20 h-20 lg:w-28 lg:h-28" />
              <span className="mt-4 font-bold text-[15px] lg:text-base text-[var(--color-ink)]">{s.label}</span>
              <span className="mt-1 text-[11px] lg:text-xs text-[var(--color-ink-3)] leading-relaxed">{s.note}</span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/symptom" className="ac-btn ac-btn-outline">
            すべての症状の原因と対処法を見る
            <Chevron />
          </Link>
        </div>
      </section>

      {/* ============ エリアから探す（2026-10-04 新設） ============ */}
      <AreaFinder />

      {/* ============ 注目の3社 ============ */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="ac-eyebrow">PICK UP</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-3">当サイトの提携業者3社</h2>
            <p className="text-[var(--color-ink-2)] text-sm">当サイトが提携している業者です（PR）。公式サイトの内容は、下の画像でご確認いただけます。</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {top3.map((company, index) => (
              <div key={company.slug} className="ac-card overflow-hidden flex flex-col">
                <div className="relative">
                  <SiteShot slug={company.slug} name={company.name} caption={false} className="[&>div]:rounded-none [&>div]:border-0 [&>div]:border-b [&>div]:border-[var(--color-line)]" />
                  {!hasShot(company.slug) && (
                    <div className="aspect-[16/10] bg-[var(--color-brand-wash)] border-b border-[var(--color-line)]" />
                  )}
                  <span className="absolute top-3 left-3 inline-flex items-center justify-center w-8 h-8 rounded-md bg-[var(--color-brand)] text-white text-sm font-bold shadow-sm">
                    {index + 1}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold">{company.name}</h3>
                  <p className="text-xs text-[var(--color-ink-3)] mt-1">{company.tagline}</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {company.features.slice(0, 3).map((f) => (
                      <span key={f} className="text-[11px] border border-[var(--color-line-strong)] text-[var(--color-brand)] px-2 py-0.5 rounded">
                        {f}
                      </span>
                    ))}
                  </div>

                  <dl className="mt-4 border border-[var(--color-line)] rounded-lg divide-y divide-[var(--color-line)] text-xs">
                    <div className="flex px-3 py-2">
                      <dt className="w-20 text-[var(--color-ink-3)]">費用の目安</dt>
                      <dd className="font-bold">{company.avgCost}</dd>
                    </div>
                    <div className="flex px-3 py-2">
                      <dt className="w-20 text-[var(--color-ink-3)]">対応速度</dt>
                      <dd className="font-bold">{company.responseTime}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-2 mt-auto pt-5">
                    <Link href={`/company/${company.slug}`} className="ac-btn ac-btn-outline w-full text-sm">
                      詳細を見る
                      <Chevron />
                    </Link>
                    <AffiliateOfficialButton slug={company.slug} className="ac-btn ac-btn-cta w-full text-sm" />
                    <FelmatOfficialButton slug={company.slug} className="ac-btn ac-btn-cta w-full text-sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/ranking" className="ac-btn ac-btn-outline">
              全25社の比較を見る
              <Chevron />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ 修理費用の目安 ============ */}
      <section className="bg-[var(--color-surface)] border-y border-[var(--color-line)] py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="ac-eyebrow">COST GUIDE</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-3">修理費用の目安</h2>
            <p className="text-[var(--color-ink-2)] text-sm">公式サイトに掲載されている、症状別の修理費用の目安です</p>
          </div>

          <div className="border border-[var(--color-line)] rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-brand)] text-white">
                  <th className="px-5 py-3.5 text-left font-bold">症状・修理内容</th>
                  <th className="px-5 py-3.5 text-right font-bold">費用の目安</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-line)]">
                {costTable.map((row) => (
                  <tr key={row.symptom} className="bg-[var(--color-surface)]">
                    <td className="px-5 py-3.5">{row.symptom}</td>
                    <td className="px-5 py-3.5 text-right font-bold text-[var(--color-brand)] whitespace-nowrap">{row.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[var(--color-ink-3)] mt-3">
            出典：ダイキン公式FAQの修理目安金額（税込・出張料・技術料・部品代を含む・保証期間終了後・2026年11月18日確認）、ミツモア公式のエアコン修理の相場（2026年10月23日更新・10月24日確認）。※費用は目安です。実際の費用は、症状・機種・業者によって異なります。
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/cost/repair-price/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">
              エアコン修理の費用・料金相場ガイド
            </Link>
            <Link href="/guide/noise/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">
              異音「ガガガ」の原因と対処ガイド
            </Link>
            <Link href="/guide/busy-season/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">
              年末年始の修理受付（メーカー8社）と繁忙期カレンダー
            </Link>
            <Link href="/guide/where-to-repair/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">
              エアコン修理はどこに頼む？メーカー・購入店・修理業者の比較
            </Link>
            <Link href="/guide/heating-not-working/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">
              暖房が効かない・ランプ点滅（霜取り）の見分け方
            </Link>
            <Link href="/cost/cleaning-fee/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">
              エアコンクリーニング料金と業者別の口コミ
            </Link>
          </div>

          {/* 25社の比較表に含まれないクリーニング事業者への導線（2026-12-16） */}
          <div className="mt-6 text-sm">
            <p className="font-bold mb-2">比較表の25社とは別に、料金を公式サイトで確認しているクリーニング事業者</p>
            <ul className="space-y-1 text-[var(--color-ink-2)]">
              <li>
                <Link href="/company/osouji-honpo/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">おそうじ本舗の口コミ・評判</Link>（壁掛け14,300円）
              </li>
              <li>
                <Link href="/company/house-cleaning-110/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">ハウスクリーニング110番の料金・口コミの確認状況</Link>（分解洗浄15,200円〜）
              </li>
              <li>
                <Link href="/company/osouji-nikotto/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">おそうじニコッとの料金・運営会社</Link>（壁掛け11,000円〜）
              </li>
              <li>
                <Link href="/guide/casy-cleaning/" className="text-[var(--color-brand)] font-bold hover:underline underline-offset-4">CaSy（カジー）の口コミ・評判と料金</Link>（標準タイプ13,200円・12月24日確認）
              </li>
            </ul>
            <p className="text-xs text-[var(--color-ink-3)] mt-2">※料金はお掃除機能なしの壁掛けエアコン1台・税込の公式掲載額です（2026年12月16日確認）。</p>
          </div>
        </div>
      </section>

      {/* ============ 25社一括比較 ============ */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="ac-eyebrow">COMPARISON</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-3">25社の一括比較</h2>
            <p className="text-[var(--color-ink-2)] text-sm">各社の公式サイトの画面は、当サイトで撮影したものを掲載しています</p>
          </div>

          {/* マイベストの比較表を実測して合わせた構成（2026-10-12 施主指示）:
              各社を縦に並べ、左の「順位」「社名」を固定したまま
              横スクロールで項目を比べられる表にする */}
          <div className="ac-cmp-wrap">
            <table className="ac-cmp">
              <thead>
                <tr>
                  <th className="c-rank">#</th>
                  <th className="c-name">業者名</th>
                  <th className="nowrap">費用の目安</th>
                  <th className="nowrap">対応の速さ</th>
                  <th className="nowrap">対応エリア</th>
                  <th>主な特徴</th>
                  <th className="nowrap">詳細</th>
                  <th className="nowrap">公式</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((c) => (
                  <tr key={c.slug}>
                    <th scope="row" className="c-rank">{c.rank}</th>
                    <td className="c-name">
                      <Link href={`/company/${c.slug}`} className="font-bold leading-snug no-underline hover:underline">
                        {c.name}
                      </Link>
                      <span className="block text-[11px] text-[var(--color-ink-3)] leading-snug mt-0.5">{c.tagline}</span>
                    </td>
                    <td className="nowrap font-bold">{c.avgCost}</td>
                    <td className="nowrap">{c.responseTime}</td>
                    <td className="nowrap">{c.coverage}</td>
                    <td>
                      <span className="flex flex-wrap gap-1 max-w-[22rem]">
                        {(c.features ?? []).slice(0, 3).map((ft: string) => (
                          <span key={ft} className="inline-block rounded border border-[var(--color-line)] px-1.5 py-0.5 text-[11px] text-[var(--color-ink-2)] whitespace-nowrap">
                            {ft}
                          </span>
                        ))}
                      </span>
                    </td>
                    <td className="nowrap">
                      <Link href={`/company/${c.slug}`} className="ac-btn ac-btn-outline text-xs px-3 py-2">詳細</Link>
                    </td>
                    <td className="nowrap">
                      <AffiliateOfficialButton slug={c.slug} className="ac-btn ac-btn-cta text-xs px-3 py-2" />
                      <FelmatOfficialButton slug={c.slug} className="ac-btn ac-btn-cta text-xs px-3 py-2" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ac-cmp-hint">表は横にスクロールできます。順位と業者名を固定したまま、各項目を比較いただけます。</p>
        </div>
      </section>

      {/* ============ 選び方 ============ */}
      <section className="bg-[var(--color-surface)] border-y border-[var(--color-line)] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="ac-eyebrow">GUIDE</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-4">優良業者を選ぶための5つの確認事項</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {choosingPoints.map((p, i) => (
              <div key={p.title} className="ac-card p-5 text-center">
                <div className="w-14 h-14 border border-[var(--color-line-strong)] rounded-full flex items-center justify-center mx-auto mb-3 text-[var(--color-brand)]">
                  {p.iconType === "speed" && <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15 15" /></svg>}
                  {p.iconType === "area" && <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>}
                  {p.iconType === "price" && <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" d="M9 8l3 4 3-4M12 12v5M9.5 13.5h5M9.5 15.5h5" /></svg>}
                  {p.iconType === "reviews" && <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinejoin="round" d="M12 3.5l2.7 5.47 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6L3.27 9.85l6.03-.88L12 3.5z" /></svg>}
                  {p.iconType === "guarantee" && <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>}
                </div>
                <div className="text-[11px] tracking-widest text-[var(--color-ink-3)] font-bold mb-1">POINT {i + 1}</div>
                <h3 className="font-bold mb-2 text-sm">{p.title}</h3>
                <p className="text-xs text-[var(--color-ink-2)] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="ac-eyebrow">FAQ</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-4">よくある質問</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="ac-card overflow-hidden group">
                <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none font-bold">
                  <span className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 border border-[var(--color-brand)] text-[var(--color-brand)] rounded flex items-center justify-center text-xs font-bold mt-0.5">Q</span>
                    {faq.q}
                  </span>
                  <svg className="w-5 h-5 shrink-0 text-[var(--color-ink-3)] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-5 py-4 bg-[var(--color-wash)] border-t border-[var(--color-line)]">
                  <p className="text-sm text-[var(--color-ink-2)] flex gap-3 leading-[2]">
                    <span className="shrink-0 w-6 h-6 bg-[var(--color-brand)] text-white rounded flex items-center justify-center text-xs font-bold mt-0.5">A</span>
                    <span>{faq.a}</span>
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 末尾CTA ============ */}
      <section className="bg-[var(--color-brand)] py-16">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">エアコンのトラブルに対応できる業者を掲載しています</h2>
          <p className="text-[var(--color-brand-wash)] mb-8 text-sm md:text-base">
            24時間365日受付の業者も掲載しています。まずは無料見積もりのご依頼をおすすめします。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/ranking" className="ac-btn ac-btn-cta">
              全25社の比較を見る
              <Chevron />
            </Link>
            <Link
              href="/ranking/fast"
              className="ac-btn bg-white text-[var(--color-brand)] border-white hover:bg-[var(--color-brand-wash)]"
            >
              即日対応の業者を探す
              <Chevron />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
