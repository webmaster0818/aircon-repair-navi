import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンJP（株式会社Cools）の料金・保証｜業務用エアコン交換の工事費・延長保証・対応エリアを公式で確認【2026年12月】",
  description:
    "業務用エアコン交換のエアコンJP（運営：株式会社Cools）の工事費（天井カセット形85,000円〜・税込）、最長10年の延長保証の料金、対応エリア、工事の流れ、キャンセル規定を公式サイトで2026年12月2日に確認してまとめています。",
  alternates: { canonical: "/company/aircon-jp/" },
};

const UPDATED = "2026年12月2日";
const CHECKED = "2026年12月2日確認";

const toc = [
  { id: "summary", label: "エアコンJPの概要" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "diff", label: "公式の各ページで記載が異なる項目" },
  { id: "price", label: "工事費の目安" },
  { id: "warranty", label: "延長保証の内容と料金" },
  { id: "flow", label: "見積もりから引き渡しまでの流れ" },
  { id: "check", label: "依頼前にご確認いただきたい点" },
  { id: "business", label: "業務用エアコンと家庭用エアコンの違い" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "エアコンJPの運営会社はどこですか？",
    a: "エアコンJPは株式会社Cools（代表取締役 重田淳平）が運営しています。公式サイトの会社概要では、所在地を神奈川県平塚市紅谷町9-11 サイプレスビル6F、電話番号を0120-620-135（受付9:00〜21:00・大型連休を除く）、取引形態をBtoB（法人向け）と記載しています（2026年12月2日確認）。",
  },
  {
    q: "工事費はいくらですか？",
    a: "公式サイトの「工事費のご案内」では、設置標準工事費（税込）を天井カセット形85,000円〜、天井吊形75,000円〜、壁掛形45,000円〜、床置形70,000円〜と案内しています。電源工事、配管の延長、特殊な場所への室外機設置、既存機の撤去処分などは別途費用がかかる場合があります（2026年12月2日確認）。",
  },
  {
    q: "どの地域で工事を依頼できますか？",
    a: "トップページでは「1都3県で工事対応」として東京都・神奈川県・埼玉県・千葉県を、設置工事のページでは施工対応地域として関東の1都3県に加えて中部の静岡県を掲載しています（2026年12月2日確認）。静岡県で依頼を検討する場合は、見積もり依頼の際に対応可否をご確認ください。",
  },
  {
    q: "延長保証はありますか？",
    a: "最長10年（メーカー保証を含む）の延長保証制度があります。料金目安（税別・加入時一括払い）は、5馬力以下が5年22,000円〜・10年44,000円〜、10馬力以下が5年33,000円〜・10年66,000円〜です。申し込みは原則として購入時のみで、天災や消耗部品・フィルター交換は対象外です（2026年12月2日確認）。",
  },
  {
    q: "発注後にキャンセルできますか？",
    a: "公式サイトの利用規約では、見積書の有効期限を発行日より14日間とし、正式発注後のキャンセルは不可、やむを得ずキャンセルする場合は見積金額の100％のキャンセル料が発生すると定めています（2026年12月2日確認）。発注前に工事内容と日程を十分にご確認ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "エアコンJP（業務用エアコン交換）の料金・保証・対応エリア",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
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

const h2Cls = "text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5";
const linkCls = "text-sky-700 underline underline-offset-2";

function OfficialButton() {
  return (
    <div className="mt-6 text-center">
      {/* ASP: A8 s00000027639002 承認後に設置 */}
      <a
        href="https://air-con.jp/quote/"
        target="_blank"
        rel="noopener noreferrer"
        className="ac-btn ac-btn-cta inline-block px-8 py-3"
      >
        公式サイトで無料見積もりを依頼する
      </a>
      <p className="mt-2 text-xs text-slate-500">見積もりは無料と公式サイトに記載されています（{CHECKED}）。</p>
    </div>
  );
}

function Table({ rows, head }: { rows: string[][]; head?: string[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-[0.95rem]">
        {head && (
          <thead>
            <tr className="bg-slate-100">
              {head.map((h) => (
                <th key={h} className="text-left font-semibold text-slate-700 px-4 py-3 border-b border-slate-200">{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
              <th className="text-left align-top font-semibold text-slate-600 w-1/3 px-4 py-3 border-b border-slate-100">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} className="text-slate-700 align-top px-4 py-3 border-b border-slate-100 leading-7">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { name: "業者一覧", href: "/ranking" },
          { name: "エアコンJP（業務用エアコン交換）", href: "/company/aircon-jp/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">業務用エアコン交換業者の公式情報</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンJP（業務用エアコン交換）の料金・保証・対応エリア
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-2">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm leading-7 text-slate-700">
            当サイトは家庭用ルームエアコンの修理・クリーニングを中心に掲載しています。本ページは、<strong>店舗・事務所などの業務用エアコンの交換を検討している方</strong>に向けて、エアコンJPの公式情報を整理したものです。家庭用エアコンの業者比較は<Link href="/ranking/" className={linkCls}>業者ランキング</Link>をご覧ください。
          </div>

          <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">エアコンJPの要点（{CHECKED}）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>運営は株式会社Cools（神奈川県平塚市）。取引形態は会社概要でBtoB（法人向け）と記載</li>
              <li>設置標準工事費（税込）：天井カセット形85,000円〜／天井吊形75,000円〜／壁掛形45,000円〜／床置形70,000円〜</li>
              <li>取扱メーカー：ダイキン・日立・東芝日本キヤリア・三菱電機</li>
              <li>延長保証：最長10年（メーカー保証を含む）。5馬力以下の10年保証は44,000円〜（税別）</li>
              <li>工事対応エリア：東京都・神奈川県・埼玉県・千葉県（設置工事のページでは静岡県も掲載）</li>
              <li>夜間・早朝・定休日の施工に対応、支払いは一括・分割・リース・請求書対応などと案内</li>
            </ul>
          </div>
          <OfficialButton />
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
            <h2 className={h2Cls}>エアコンJPの概要</h2>
            <p className="leading-8 text-slate-700">
              エアコンJPは、業務用エアコンの販売と設置・交換工事を行うサービスです。公式サイトでは、壁掛け・床置き・天井カセット（4方向・2方向・1方向）・天井吊り・天井埋め込みダクト・ビルトインの各形状を、メーカー・馬力・設置場所（事務所・飲食店・倉庫や工場・店舗・学校・病院・理美容室・宿泊施設など）から探せるようになっています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              機器の仕入れについては「メーカーから直接仕入れているため、中間マージンが一切発生しません」と案内しており、機器と工事費を合わせた「エアコンJP特別価格」を商品ごとに掲載しています。たとえば{CHECKED}の時点で、トップページには三菱電機の天井カセット形4方向（PLZ-ERMP80SH6・3馬力）が182,798円〜（税込）、東芝日本キヤリアの天井カセット形4方向（GUSA112141MUB・4馬力）が207,746円〜（税込）と表示されていました。価格は変わる場合があるため、最新の金額は見積もりでご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              飲食店や病院など営業時間中の工事が難しい施設に向けて、夜間・早朝・定休日の施工にも対応すると案内しています。営業への影響を抑えて入れ替えたい事業者の方にとって、検討しやすい条件です。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className={h2Cls}>運営会社・基本情報</h2>
            <Table
              rows={[
                ["サービス名", "エアコンJP"],
                ["運営会社", "株式会社Cools"],
                ["代表者", "代表取締役 重田 淳平"],
                ["所在地（エアコンJPの記載）", "〒254-0043 神奈川県平塚市紅谷町9-11 サイプレスビル6F（会社概要では「湘南コンシェルジュセンター」として掲載。本社は神奈川県平塚市平塚5丁目6-3）"],
                ["電話・受付時間", "0120-620-135／9:00〜21:00（大型連休を除く）"],
                ["資本金", "100万円（エアコンJPの会社概要）"],
                ["取引形態", "BtoB（法人向け）"],
                ["許可・登録", "登録電気工事業者（神奈川県知事）／産業廃棄物収集運搬業許可（神奈川県・東京都）／ガス機器設置スペシャリストの店 登録店"],
                ["取扱メーカー", "ダイキン・日立・東芝日本キヤリア・三菱電機"],
                ["公式サイト", "air-con.jp（運営会社のサイトは cools.co.jp）"],
              ]}
            />
            <p className="mt-3 text-xs text-slate-500">
              出典：エアコンJP「会社概要」https://air-con.jp/company/ ・トップページ https://air-con.jp/ （{CHECKED}）
            </p>
          </section>

          <section id="diff" className="scroll-mt-24">
            <h2 className={h2Cls}>公式の各ページで記載が異なる項目</h2>
            <p className="leading-8 text-slate-700 mb-4">
              当サイトで公式サイトの各ページを確認したところ、次の項目はページによって記載が異なっていました。どちらか一方だけを掲載すると誤解を招くおそれがあるため、両方の記載を出典とともに掲載します。依頼の際は、該当する項目を見積もり時にご確認ください。
            </p>
            <Table
              head={["項目", "エアコンJPの記載", "別ページの記載"]}
              rows={[
                ["設立・創業", "設立日 2020/07/01（air-con.jp/company/）", "創業 2017年（運営会社サイト cools.co.jp）"],
                ["従業員数", "30名（air-con.jp/company/）", "24名（cools.co.jp）"],
                ["工事対応エリア", "東京都・神奈川県・埼玉県・千葉県の1都3県（トップページ）", "関東の1都3県と中部の静岡県（設置工事のページ air-con.jp/construction/）"],
              ]}
            />
            <p className="mt-3 text-sm leading-7 text-slate-600">
              「設立」と「創業」は意味が異なる場合があります（法人の設立日と事業の開始年など）。当サイトではどちらが正しいかを判断せず、各ページの記載をそのまま掲載しています。なお、cools.co.jp ではエコキュートなどの住宅設備を中心とする事業と、家庭用・業務用エアコンの設置・交換を含む空調設備工事を案内しています。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：https://air-con.jp/company/ ・https://air-con.jp/ ・https://air-con.jp/construction/ ・https://cools.co.jp/ （{CHECKED}）</p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className={h2Cls}>工事費の目安</h2>
            <p className="leading-8 text-slate-700 mb-4">
              エアコンJPの「工事費のご案内」では、代表的な形状ごとの設置標準工事費を次のとおり掲載しています。機器代は別で、商品ページの「エアコンJP特別価格」には工事費込みの金額が表示されます。
            </p>
            <Table
              head={["形状", "設置標準工事費（税込）"]}
              rows={[
                ["天井カセット形", "85,000円〜"],
                ["天井吊形", "75,000円〜"],
                ["床置形", "70,000円〜"],
                ["壁掛形", "45,000円〜（業務用の中で最も設置時間が短く、工事費用が安価と記載）"],
              ]}
            />
            <h3 className="text-lg font-bold text-slate-900 mt-8 mb-3">標準工事に含まれる前提</h3>
            <ul className="space-y-2 text-slate-700 leading-7 list-disc pl-5">
              <li>室外機は人力で搬出入し、既存位置の1階に設置する</li>
              <li>十分な搬出入スペースがある（追加人員・クレーン車などが必要な場合は別途）</li>
              <li>既存の配管系統・電源系統を流用できる</li>
              <li>工期は1日以下・日中の作業</li>
            </ul>
            <h3 className="text-lg font-bold text-slate-900 mt-8 mb-3">追加費用がかかる主なケース</h3>
            <ul className="space-y-2 text-slate-700 leading-7 list-disc pl-5">
              <li>電源の新設・引き込みが必要な場合（電気工事士による配線工事）</li>
              <li>室外機を高所・狭所・屋内など特殊な場所に設置する場合</li>
              <li>室内機と室外機の距離が離れている場合（配管・配線の延長）</li>
              <li>既存エアコンの入れ替えの場合（解体・撤去処分など）</li>
              <li>その他のオプション：諸経費、取り外した機器の撤去処分費用、冷媒ガスの処分および追加作業</li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              当サイトの家庭用エアコンの比較と同様に、業務用でも「機器代＋標準工事費＋追加工事費」の総額で比べることが大切です。エアコンJPは現地調査のうえで機器代・標準工事・追加工事を分けて見積もると案内しているため、見積書でこの3つの内訳をご確認ください。公式サイトには工事費の概算シミュレーション（https://air-con.jp/simulation/）も用意されています。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：エアコンJP「工事費のご案内」https://air-con.jp/cost/ ・「設置工事について」https://air-con.jp/construction/ （{CHECKED}）</p>
            <OfficialButton />
          </section>

          <section id="warranty" className="scroll-mt-24">
            <h2 className={h2Cls}>延長保証の内容と料金</h2>
            <p className="leading-8 text-slate-700 mb-4">
              エアコンJPは、メーカー保証（通常1年間と記載）に加えて最長10年間の延長保証制度を用意しています。保証期間内の対象となる自然故障は、出張料・作業料・交換部品代をカバーするとしています（上限あり）。
            </p>
            <Table
              head={["機器の区分", "5年保証", "10年保証"]}
              rows={[
                ["業務用エアコン（5馬力以下）", "22,000円〜", "44,000円〜"],
                ["業務用エアコン（10馬力以下）", "33,000円〜", "66,000円〜"],
                ["大型業務用パッケージ（10馬力超）", "お問い合わせ", "お問い合わせ"],
              ]}
            />
            <p className="mt-2 text-xs text-slate-500">※料金は税別・加入時の一括払い。製品構成・設置条件・台数により変動します。保証内容は第三者保証会社の規定に基づくと記載されています。</p>
            <ul className="mt-4 space-y-2 text-slate-700 leading-7 list-disc pl-5">
              <li>保証期間：最長10年間（メーカー保証を含む）。設置日から開始</li>
              <li>対象：業務用エアコン本体・室外機・制御機器など。製造上の不具合・経年劣化による自然故障</li>
              <li>対象外：地震・火災・落雷などの天災、故意・過失による故障、不適切な施工・使用による不具合、定期清掃・消耗部品の交換・フィルター交換</li>
              <li>申し込み：原則として購入時のみ。途中からの加入はできません</li>
            </ul>
            <p className="mt-4 leading-8 text-slate-700">
              家庭用エアコンの延長保証の考え方は<Link href="/guide/warranty/" className={linkCls}>エアコンの保証期間</Link>でご説明しています。業務用は保証料金が馬力によって変わる点が異なります。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：エアコンJP「延長保証制度案内」https://air-con.jp/guarantee/ （{CHECKED}）</p>
          </section>

          <section id="flow" className="scroll-mt-24">
            <h2 className={h2Cls}>見積もりから引き渡しまでの流れ</h2>
            <p className="leading-8 text-slate-700 mb-4">
              見積もりは公式サイトのフォームまたは電話で依頼できます。現地調査では、室内機・室外機の設置場所、冷媒配管とドレン配管、電源・ブレーカー、建物の用途と使い方、既設機器の撤去方法、工事日時と養生範囲を確認すると案内しています。交換工事は次の7段階で進みます。
            </p>
            <ol className="space-y-4">
              {[
                ["打ち合わせ", "工事日程・作業時間・搬入経路などを事前に打ち合わせます。"],
                ["施工当日・養生", "搬出入ルートと作業場所を確認し、建物や什器を養生します。"],
                ["既設機器の取り外し・冷媒回収", "既設の業務用エアコンを取り外し、法令に沿って冷媒を回収・処理します。"],
                ["機器の設置工事", "室内機・室外機を設置し、冷媒配管・ドレン配管・電源などを接続します。"],
                ["試験運転", "冷暖房運転・風量・排水・異音などを確認します。"],
                ["引き渡し・操作説明", "確認項目を一緒に確認し、リモコン操作や日常のお手入れを案内します。"],
                ["片付け・清掃", "養生を撤去し、作業場所と搬出入経路を清掃して撤収します。"],
              ].map(([t, d], i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-[var(--color-brand)] text-white font-bold text-sm">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-slate-900">{t}</p>
                    <p className="text-slate-600 text-[0.95rem] leading-7">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 leading-8 text-slate-700">
              公式のよくある質問では、小規模な入れ替えは通常1〜2日程度、新設や大規模工事は数日かかることがあるとしています。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：https://air-con.jp/construction/ ・https://air-con.jp/faq/ （{CHECKED}）</p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className={h2Cls}>依頼前にご確認いただきたい点</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong>キャンセル規定</strong>：利用規約では、見積書の有効期限を発行日より14日間とし、正式発注後のキャンセルは不可、やむを得ない場合は見積金額の100％のキャンセル料が発生すると定めています。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong>支払い方法</strong>：利用規約では現金・銀行振込・クレジットカード・ローン・リース契約、トップページでは分割払いや法人向けの請求書対応も可能と案内しています。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong>現地調査の費用</strong>：見積もりは無料と記載されていますが、現地調査の費用の扱いは当サイトでは公式ページから確認できませんでした。見積もり依頼の際にご確認ください。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong>家庭用エアコンの扱い</strong>：公式サイトのページタイトルには「業務用・家庭用設置工事」とありますが、会社概要の取引形態はBtoB（法人向け）です。ご家庭のルームエアコンの交換を依頼したい場合は、対応可否を事前にお問い合わせください。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span><strong>補助金</strong>：省エネ更新などで国や自治体の補助金が出る場合があり、申請サポートに対応すると案内しています。当サイトの<Link href="/guide/subsidy/" className={linkCls}>エアコンの補助金</Link>は家庭用の制度が中心で、業務用は別の制度となる点にご注意ください。</span></li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">出典：エアコンJP「ご利用にあたって（利用規約）」https://air-con.jp/terms/ ・「無料お見積もり」https://air-con.jp/quote/ ・https://air-con.jp/ （{CHECKED}）</p>
          </section>

          <section id="business" className="scroll-mt-24">
            <h2 className={h2Cls}>業務用エアコンと家庭用エアコンの違い</h2>
            <p className="leading-8 text-slate-700">
              業務用エアコン（第一種特定製品）は、フロン排出抑制法により、使用者に定期的な点検や廃棄時のフロン類の回収などが義務付けられています。家庭用エアコンのフロン類の回収は家電リサイクル法の対象で、制度が異なります。詳しくは<Link href="/guide/gas-overcharge/" className={linkCls}>エアコンのガス補充と冷媒の取り扱い</Link>をご覧ください。エアコンJPの交換工事の流れにも、既設機器の冷媒回収・処理の工程が含まれています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              修理と交換のどちらを選ぶかは、使用年数や修理費用から判断します。エアコンJPのよくある質問では業務用エアコンの寿命を一般的に10〜15年としています。判断の考え方は<Link href="/cost/replace-vs-repair/" className={linkCls}>エアコン修理と買い替えの判断基準</Link>と<Link href="/guide/lifespan/" className={linkCls}>エアコンの寿命</Link>に掲載しています。また、交換の前にクリーニングで改善する症状もあるため、天井埋め込みタイプのクリーニング料金は<Link href="/cost/cleaning-fee/" className={linkCls}>エアコンクリーニング料金の比較</Link>もあわせてご確認ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              東芝ブランドの業務用エアコンの修理受付は、東芝ライフスタイルの案内で日本キヤリア株式会社の窓口が担当するとされています。メーカー窓口は<Link href="/guide/error-code-toshiba/" className={linkCls}>東芝エアコンのエラーコード</Link>に掲載しています。故障時の修理窓口と、交換工事を行う業者は役割が異なります。
            </p>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className={h2Cls}>よくある質問</h2>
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

          <section id="last" className="scroll-mt-24">
            <h2 className={h2Cls}>まとめ</h2>
            <p className="leading-8 text-slate-700">
              エアコンJPは、株式会社Coolsが運営する業務用エアコンの交換・設置工事のサービスです。形状別の標準工事費と工事費込みの機器価格を公式サイトで公開しており、最長10年の延長保証、夜間・早朝・定休日の施工、リースや分割払いにも対応しています。店舗・事務所の業務用エアコンを、費用の内訳を確認しながら入れ替えたい事業者の方に適したサービスです。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              一方で、正式発注後のキャンセルには見積金額の100％のキャンセル料がかかる規定があり、工事対応エリアは公式の各ページで記載が異なります。見積もりの段階で、対応エリア・追加工事の有無・延長保証の要否をご確認のうえ、発注をご検討ください。
            </p>
            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">業務用エアコンの交換をご検討の方へ</p>
              <p className="text-sky-100 text-sm mb-5">ご依頼前に、公式サイトにて最新の工事費・対応エリアをご確認ください。</p>
              {/* ASP: A8 s00000027639002 承認後に設置 */}
              <a href="https://air-con.jp/quote/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                公式サイトで無料見積もりを依頼する
              </a>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/replace-vs-repair/", label: "エアコン修理と買い替えの判断基準" },
                { href: "/guide/lifespan/", label: "エアコンの寿命" },
                { href: "/cost/installation/", label: "エアコンの取り付け工事費用" },
                { href: "/guide/gas-overcharge/", label: "エアコンのガス補充と冷媒の取り扱い" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニング料金の比較" },
                { href: "/ranking/", label: "エアコン修理・クリーニング業者の比較" },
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
