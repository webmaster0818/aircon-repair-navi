import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "窓用エアコンのクリーニングはどこに頼む？｜対応業者の公式料金・大手の対象外の記載・コロナ公式のお手入れ方法【2026年12月確認】",
  description:
    "窓用（ウインドウ）エアコンのクリーニングを頼める先を公式記載で確認しました。料金を掲載している業者は16,500円〜19,800円（税込）で、おそうじ本舗・カジタクは対象外です。コロナ公式の自分でできるお手入れも掲載しています。",
  alternates: { canonical: "/guide/window-aircon-cleaning/" },
};

const UPDATED = "2027年1月2日";

const faqs = [
  {
    q: "窓用エアコンのクリーニングはいくらですか？",
    a: "公式サイトに窓用エアコンの料金を掲載している業者では、エーシーサーブ（福岡市）が1台16,500円、アースクリーン（埼玉県草加市）が1台19,800円です（いずれも税込・2027年1月2日確認）。作業時間はどちらも2時間前後としています。",
  },
  {
    q: "大手のクリーニング会社に頼めますか？",
    a: "おそうじ本舗は「床置きタイプ、ウィンドウタイプは対応できません」、カジタクは対象外として「ウィンドウエアコン」を明記しています（おそうじ本舗は2026年12月4日、カジタクは2027年1月2日確認）。パナソニックのエアコンクリーニングも「家庭用エアコン壁掛けタイプのみ対応」です。窓用は、対応を明記している専門業者に依頼するのが確実です。",
  },
  {
    q: "市販の洗浄スプレーで自分で掃除してもよいですか？",
    a: "窓用エアコンのメーカーであるコロナは、エアコン内部の洗浄はお客様ご自身でなさらないよう案内しています。誤った洗浄剤の選定・使用方法で樹脂部分が破損したり水もれの原因になるほか、洗浄剤が電気部品やモーターにかかると故障や発煙・発火の原因になるためです（2027年1月2日確認）。",
  },
  {
    q: "シーズンオフにはどのようなお手入れをすればよいですか？",
    a: "コロナの公式FAQでは、冷房シーズン終了後など長期間使わないときは、内部乾燥運転で内部をよく乾燥させ、終了後に電源プラグを抜き、エアフィルタを掃除してもとどおりに取り付け、リモコンの電池を外して保管するよう案内しています（2027年1月2日確認）。",
  },
  {
    q: "古い窓用エアコンでもクリーニングしてもらえますか？",
    a: "アースクリーンは、機種・年式・設置状況により作業できない場合があるとし、型番や本体写真を送ると対応できる機種か確認するとしています（2027年1月2日確認）。依頼前に本体の型番シールを確認しておくと、やり取りが早くなります。",
  },
];

const prices = [
  {
    shop: "エーシーサーブ（福岡市）",
    price: "16,500円",
    time: "2時間程度",
    note: "福岡市の7区と近郊の市町（大野城市・春日市・糸島市など）は出張費無料。北九州市・飯塚市・大牟田市・久留米市などは出張費5,000円",
  },
  {
    shop: "アースクリーン（埼玉県草加市）",
    price: "19,800円",
    time: "2時間前後",
    note: "東京23区中心に埼玉・千葉の一部。コロナ・コイズミ・トヨトミ・ハイアールなどに対応。機種・年式・設置状況により作業できない場合あり",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function WindowAirconCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/window-aircon-cleaning/" },
          { name: "窓用エアコンのクリーニング", href: "/guide/window-aircon-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            窓用エアコンのクリーニングはどこに頼む？
            <br className="hidden md:block" />
            対応業者の料金と自分でできるお手入れ
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2027-01-02">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            窓用（ウインドウ）エアコンのクリーニングは、対応を明記している専門業者に依頼します。公式サイトに料金を掲載している業者では<strong className="font-semibold text-slate-900">1台16,500円〜19,800円（税込）</strong>です。
            大手のハウスクリーニング会社には窓用を対象外としているところがあり、メーカーのコロナは内部を自分で洗浄しないよう案内しています。
            当サイトでは{UPDATED}に、クリーニング各社とコロナの公式ページを確認し（おそうじ本舗とくらしのマーケットの記載は2026年12月4日時点）、依頼先と料金、自分でできるお手入れの範囲を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>料金の掲載あり：エーシーサーブ 16,500円（福岡）、アースクリーン 19,800円（首都圏の一部）。作業は約2時間</li>
              <li>対象外と明記：おそうじ本舗・カジタク・パナソニックのエアコンクリーニング</li>
              <li>コロナ公式：内部の洗浄は自分でしない（樹脂の破損・水もれ・発煙・発火の原因）</li>
              <li>自分でできるのはエアフィルタの掃除と、シーズンオフの内部乾燥運転</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="prices" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">窓用エアコンの料金を掲載している業者</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className={th}>業者</th>
                    <th className={th}>窓用 1台（税込）</th>
                    <th className={th}>作業時間</th>
                    <th className={th}>エリア・条件</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.shop}>
                      <td className={`${td} font-semibold`}>{p.shop}</td>
                      <td className={td}>{p.price}</td>
                      <td className={td}>{p.time}</td>
                      <td className={td}>{p.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：エーシーサーブ「窓用エアコンクリーニング」「エアコンクリーニング料金」・アースクリーン「窓用エアコンの分解クリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              アースクリーンは、窓用エアコンは構造や取り外し方が異なるため、一般的なエアコンクリーニング業者では対応していない場合があると説明しています。
              同社の壁掛け（ノーマル）は11,000円で、窓用はそれより8,800円高い設定です。エーシーサーブは壁掛けと窓用を同じ16,500円としています（当サイトで同じ業者の料金どうしを比較）。
              壁掛けエアコンの料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>に掲載しています。
            </p>
          </section>

          <section id="not-supported" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">窓用を対象外としている主なサービス</h2>
            <ul className="space-y-3 text-sm leading-7 text-slate-700">
              <li className="rounded-xl border border-slate-200 p-4"><span className="font-bold text-slate-900">おそうじ本舗</span>：「床置きタイプ、ウィンドウタイプは対応できません。」（注文時の注意事項・2026年12月4日確認）</li>
              <li className="rounded-xl border border-slate-200 p-4"><span className="font-bold text-slate-900">カジタク</span>：対象外として「ウィンドウエアコン」を明記</li>
              <li className="rounded-xl border border-slate-200 p-4"><span className="font-bold text-slate-900">パナソニック（会員向けエアコンクリーニング）</span>：「家庭用エアコン壁掛けタイプのみ対応」</li>
              <li className="rounded-xl border border-slate-200 p-4"><span className="font-bold text-slate-900">くらしのマーケット</span>：エアコンクリーニングのカテゴリは壁掛けと天井埋込のみで、窓用の相場表示はありません（2026年12月4日確認。窓用に対応する店舗は、店舗ごとの説明で確認が必要です）</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              床置きエアコンも同じように対象外とする大手が多く、料金は<Link href="/guide/floor-standing-cleaning/" className="text-sky-700 underline">床置きエアコンのクリーニング料金</Link>で比較しています。
            </p>
          </section>

          <section id="self-care" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">コロナ公式：自分でできるお手入れと、してはいけないこと</h2>
            <p className="text-sm leading-7 text-slate-700">
              窓用エアコン（ウインドエアコン）を販売しているコロナの公式FAQでは、次のとおり案内しています（{UPDATED}確認）。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>内部の洗浄はしない</strong>：誤った洗浄剤の選定・使用方法で洗浄すると、樹脂部分の破損や水もれの原因になり、洗浄剤が電気部品やモーターにかかると故障や発煙・発火の原因になる</li>
              <li><strong>長期間使わないとき</strong>：内部乾燥運転で内部をよく乾燥させる → 電源プラグを抜く → エアフィルタを掃除してもとどおりに取り付ける → リモコンの電池を外して保管する</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              においやカビが気になる場合は、内部を自分で洗わずに、窓用に対応している業者の分解クリーニングをご検討ください。
              洗浄スプレーの注意点は<Link href="/guide/fire-risk/" className="text-sky-700 underline">エアコンの発火・火災の原因と予防</Link>でご説明しています。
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
              <li>エーシーサーブ「窓用エアコンクリーニング」https://acsave.biz/plan/windowac/</li>
              <li>エーシーサーブ「エアコンクリーニング料金」https://acsave.biz/plan/ac-price/</li>
              <li>アースクリーン「窓用エアコンの分解クリーニング」https://housecleaning-earthclean.com/window-airconditioner/</li>
              <li>アースクリーン「料金表」https://housecleaning-earthclean.com/price/</li>
              <li>おそうじ本舗「エアコンクリーニング（壁掛け）」https://www.osoujihonpo.com/house-cleaning/aircon/wall/（2026年12月4日確認）</li>
              <li>カジタク「エアコンクリーニング」https://www.kajitaku.com/house-cleaning/airconditioner/</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>くらしのマーケット「エアコンクリーニング」https://curama.jp/aircon/（2026年12月4日確認）</li>
              <li>コロナ「市販の洗浄剤でエアコン内部のお手入れはできますか？」https://www.corona.co.jp/support/faq/2486.html</li>
              <li>コロナ「冷房シーズン終了後など長期間使わないときはどのようにすればよいですか」https://www.corona.co.jp/support/faq/2487.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/floor-standing-cleaning/", label: "床置きエアコンのクリーニング料金" },
                { href: "/guide/fire-risk/", label: "エアコンの発火・火災の原因と予防" },
                { href: "/guide/mold-prevention/", label: "エアコンのカビ予防" },
                { href: "/guide/smell/", label: "エアコンから変な臭いがする原因" },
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
