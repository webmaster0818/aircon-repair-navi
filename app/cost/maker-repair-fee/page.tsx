import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン修理の出張費・点検費｜修理を断った場合の費用と症状別の料金をメーカー6社で比較【2026年12月確認】",
  description:
    "点検だけで修理を断った場合の費用は、パナソニック4,950円・三菱5,390円・日立5,830円・シャープ9,020円〜・ダイキン8,500〜25,300円です。東芝を含む6社の出張料と、水漏れ・冷えないなど7症状の修理料金の目安を公式サイトで確認して一覧にしました。",
  alternates: { canonical: "/cost/maker-repair-fee/" },
};

const UPDATED = "2026年12月24日";

const feeTable = [
  {
    maker: "ダイキン",
    dispatch: "単体の公式掲載なし（修理目安金額に込み）",
    cancel: "出張（引取）点検費 8,500〜25,300円",
    holiday: "公式記載なし",
  },
  {
    maker: "パナソニック",
    dispatch: "出張料 4,950円",
    cancel: "見積後キャンセルでも出張料4,950円負担（宅配修理の診断料は1,100円）",
    holiday: "日曜・祝日・時間外の訪問指定は＋2,200円",
  },
  {
    maker: "三菱電機",
    dispatch: "単体の掲載なし（概算に出張料20km分込み）",
    cancel: "見積診断 5,390円",
    holiday: "公式記載なし",
  },
  {
    maker: "日立",
    dispatch: "出張料 3,850円",
    cancel: "見積後キャンセルは診断料＋出張料の合計5,830円",
    holiday: "時間外修理を希望した場合は追加料金の場合あり（金額の掲載なし・詳細は修理規約）",
  },
  {
    maker: "シャープ",
    dispatch: "出張診断料 9,020円（20km以内。10kmごとに＋550円・上限11,330円）",
    cancel: "修理しなくても出張診断料を負担",
    holiday: "公式記載なし",
  },
  {
    maker: "東芝",
    dispatch: "実額の公式掲載なし（技術料・部品代・出張料で構成と明記）",
    cancel: "見積診断後に修理しない場合は出張費を負担（金額の掲載なし）",
    holiday: "公式記載なし",
  },
];

const symptomTable = [
  {"symptom": "リモコンで操作できない", "daikin": "本体 30,000〜81,000円／リモコン購入 2,000〜10,000円＋送料330円", "mitsubishi": "14,300〜26,400円", "hitachi": "リモコン 14,000〜19,000円／受光基板 25,000〜29,000円", "sharp": "12,000〜21,000円", "toshiba": "リモコン 10,000〜15,000円／受光基板 18,000〜25,000円"},
  {"symptom": "電源が入らない・運転しない", "daikin": "30,000〜81,000円", "mitsubishi": "14,300〜30,800円", "hitachi": "14,000〜55,000円", "sharp": "18,000〜50,000円", "toshiba": "10,000〜36,000円"},
  {"symptom": "冷えない・暖まらない（基板・センサーなど）", "daikin": "20,000〜81,000円", "mitsubishi": "17,600〜52,800円", "hitachi": "28,000〜55,000円", "sharp": "18,000〜50,000円", "toshiba": "16,000〜55,000円"},
  {"symptom": "冷えない・暖まらない（圧縮機など冷媒回路）", "daikin": "145,000〜248,000円", "mitsubishi": "23,100〜136,400円", "hitachi": "圧縮機 117,000〜137,000円", "sharp": "60,000〜98,000円", "toshiba": "74,000〜126,000円"},
  {"symptom": "室内機の水漏れ", "daikin": "18,000〜68,000円（壁掛け）", "mitsubishi": "詰まりなど 8,800〜26,400円／ガス漏れなど 26,400〜78,100円", "hitachi": "詰まり除去 21,000〜26,000円／露受皿 73,000〜88,000円", "sharp": "18,000〜50,000円", "toshiba": "詰まり 11,000〜16,000円"},
  {"symptom": "風向きの羽根が動かない", "daikin": "16,000〜66,000円", "mitsubishi": "14,300〜27,500円", "hitachi": "16,000〜38,000円", "sharp": "18,000〜26,000円", "toshiba": "12,000〜21,000円"},
  {"symptom": "フィルター自動掃除が動かない", "daikin": "該当する項目なし", "mitsubishi": "14,300〜55,000円", "hitachi": "49,000〜64,000円", "sharp": "18,000〜26,000円", "toshiba": "12,000〜32,000円"},
];

const extraCosts = [
  {"maker": "ダイキン", "note": "部品の手配で訪問が複数回になっても、出張点検費は二重に発生しない。訪問先の住所・設置状況・機種により金額が変わる"},
  {"maker": "パナソニック", "note": "日曜・祝日・営業時間外の訪問指定は2,200円を加算"},
  {"maker": "三菱電機", "note": "出張料は基本料金20kmまでを含む。有料駐車場・有料道路・フェリーなどは実費。高所作業車や足場が必要な場合は別途見積もり"},
  {"maker": "日立", "note": "室内機が高所、室外機が天吊り・壁掛け・屋根置きの場合は料金が上がる（例：圧縮機は117,000〜137,000円前後が174,000〜194,000円前後に）"},
  {"maker": "シャープ", "note": "出張診断料は20kmを超えると10kmごとに550円を加算し、上限は11,330円（離島を除く）。高所などの特殊作業は別途費用"},
  {"maker": "東芝", "note": "作業人員が2名以上になる場合は、増えた人数×出張料を加算。離島などは出張の実費"},
];

const faqs = [
  {
    q: "エアコンの点検のみを依頼した場合、費用はいくらかかりますか？",
    a: "修理しなかった場合の費用は、パナソニックが出張料4,950円、三菱電機が見積診断5,390円、日立が診断料と出張料の合計5,830円、シャープが出張診断料9,020円〜11,330円、ダイキンが出張（引取）点検費8,500〜25,300円です（税込。パナソニックは2026年12月2日、ほかは12月24日に公式サイトで確認）。東芝は出張費の負担を明記していますが、金額の掲載はありません。",
  },
  {
    q: "出張費が一番安いメーカーはどこですか？",
    a: "出張料単体の実額を公式掲載しているのは日立3,850円、パナソニック4,950円、シャープ9,020円（20km以内の出張診断料）です。ダイキン・三菱・東芝は修理概算に含める形式で、単体の金額を公表していません。ただし、最終的な支払額は技術料・部品代を含む総額で決まるため、出張料のみで依頼先を選ぶことはおすすめしません。",
  },
  {
    q: "土日や夜間に来てもらうと高くなりますか？",
    a: "6社のうち休日・時間外の追加料金の金額を公式に明記しているのはパナソニックのみで、日曜・祝日・営業時間外の訪問指定に指定料金2,200円が加算されます（2026年12月2日確認）。日立は、時間外修理を希望した場合は追加料金がかかる場合があると記載しています（金額は料金ページに掲載なし）。ダイキン・三菱電機・シャープ・東芝は、該当する記載を確認できませんでした（2026年12月24日時点）。なお、休日・時間外の訪問枠は埋まりやすいため、希望日時がある場合は早めのご予約をおすすめします。",
  },
  {
    q: "見積もりを無料で依頼できる窓口はありますか？",
    a: "メーカーの点検・診断は有料ですが、修理業者の中には「出張・見積もり無料（施工しなければ費用なし）」を掲げる会社があります。保証期間が終了したエアコンで費用を比較したい場合は、先に無料見積もりの業者で相場を確認する方法が有効です。ただし、見積もり後の追加請求トラブルを避けるため、総額を書面で確認してからご依頼ください。",
  },
  {
    q: "修理費が高額になると案内されました。買い替えたほうがよいですか？",
    a: "冷媒回路や圧縮機の故障は、高額になりやすく、公式の目安は東芝74,000〜126,000円、日立の圧縮機117,000〜137,000円前後、ダイキン145,000〜248,000円程度です。製造から10年前後が経過している場合は部品保有期間（製造打切り後10年）の問題もあるため、修理費が新品購入価格の半分を超える場合は、買い替えの検討をおすすめします（当サイトの目安です）。判断基準は「修理と買い替えの判断ガイド」でご説明しています。",
  },
];

export default function MakerRepairFeePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "料金", href: "/cost/repair-price/" },
          { name: "メーカー別の出張費・診断料", href: "/cost/maker-repair-fee/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">料金ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン修理の出張費・点検費
            <br className="hidden md:block" />
            修理を断った場合の費用をメーカー6社で比較
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-24">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            メーカーに点検を依頼して修理を断った場合も、費用は発生します。金額を公表している5社では、
            <strong className="font-semibold text-slate-900">最も低いのがパナソニックの4,950円、最も高くなり得るのがダイキンの8,500〜25,300円</strong>です。
            本記事では、6社の出張料・点検費と症状別の修理料金の目安を、{UPDATED}に各社の公式サイトで確認して一覧にしました。
            パナソニックの金額は2026年12月2日に確認したものです（12月24日は公式FAQを開けず、再確認できていません）。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/60 p-5">
            <p className="font-bold text-sky-800 mb-1">比較結果の要点</p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1">
              <li>・<strong>6社とも点検は有料</strong>です（修理を断った場合も4,950円〜25,300円。東芝は金額の掲載なし）</li>
              <li>・出張料の実額を公表しているのは日立（3,850円）・パナソニック（4,950円）・シャープ（9,020円〜）の3社です</li>
              <li>・休日・夜間の追加料金の<strong>金額</strong>を明記しているのはパナソニックのみです（＋2,200円）。日立は時間外修理に追加料金がかかる場合があると記載しています</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="fee-table" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">出張費・診断料 横断比較表（{UPDATED}公式確認）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">出張料</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">点検のみ・修理キャンセル時</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">休日・夜間の追加</th>
                  </tr>
                </thead>
                <tbody>
                  {feeTable.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.dispatch}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.cancel}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.holiday}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※金額はすべて税込です。各社公式サイトの{UPDATED}時点の掲載値（パナソニックは2026年12月2日）であり、変更される場合があります。「公式記載なし」は該当ページに記載を確認できなかったことを示すもので、費用が発生しないことを保証するものではありません。
            </p>
          </section>

          <section id="symptom" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">症状別の修理概算（各社公式の目安）</h2>
            <p className="leading-8 text-slate-700 mb-4">
              修理を依頼した場合の概算です。各社が<strong className="font-semibold">技術料・部品代・出張料込み</strong>の目安として公式サイトに掲載している金額を一覧にしています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[860px]">
                <thead>
                  <tr>
                    {["症状", "ダイキン", "三菱電機", "日立", "シャープ", "東芝"].map((h) => (
                      <th key={h} className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {symptomTable.map((r) => (
                    <tr key={r.symptom}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold leading-6 align-top min-w-[8rem]">{r.symptom}</td>
                      {[r.daikin, r.mitsubishi, r.hitachi, r.sharp, r.toshiba].map((v, i) => (
                        <td key={i} className="border border-slate-300 px-3 py-2 leading-6 align-top">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※税込・{UPDATED}確認。スマートフォンでは表を横に動かしてご覧ください。パナソニックは品番ごとに調べる方式で、一覧の掲載がないため含めていません。日立は室内機が通常設置・室外機が平地置きの場合の「前後」の金額で、複数の部品がある症状は最小と最大をまとめています。東芝は2025年4月1日現在の料金表を同じ方法でまとめました。シャープの冷媒回路は購入後5年以上の場合の金額です。ダイキンは「誤って冷媒ガスを放出させた場合はメーカー保証対象外」と明記しています。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              同じ症状でも、原因の部品によって金額は大きく変わります。水漏れでは、ドレンホースの詰まりであれば東芝11,000〜16,000円、三菱電機8,800〜26,400円ですが、日立で露受皿の交換になると73,000〜88,000円前後です。
              詰まりの確認はご自身でもできるため、依頼前に<Link href="/guide/water-leak/" className="text-sky-700 underline">水漏れの確認手順</Link>をお試しください。
            </p>
            <div className="mt-5 rounded-2xl border-2 border-orange-200 bg-orange-50/60 p-5 text-sm leading-7">
              <p className="font-bold text-orange-700 mb-1">冷媒回路の故障は「5年保証」の確認をおすすめします</p>
              <p>
                「冷えない」症状で高額になる修理の原因になりやすい冷媒回路は、
                <strong>購入から5年以内であればメーカー保証により無償となる可能性</strong>があります（ダイキン・パナソニック・三菱・シャープが公式に明記。日立も料金表で圧縮機と四方弁を「5年保証」と記載）。
                詳しくは<Link href="/guide/warranty/" className="text-sky-700 underline underline-offset-2 font-semibold">保証期間まとめ</Link>をご覧ください。
              </p>
            </div>
          </section>

          <section id="extra" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">目安の金額に加わることがある費用</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              各社の料金表の注記から、距離・設置場所・訪問日時によって金額が変わる条件を抜き出しました。室内機が高い位置にある場合や、室外機が屋根の上・壁面にある場合は、申込時に伝えてください。
            </p>
            <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 text-sm leading-7">
              {extraCosts.map((r) => (
                <div key={r.maker} className="px-5 py-3 sm:flex sm:gap-4">
                  <dt className="font-bold text-slate-900 sm:w-28 shrink-0">{r.maker}</dt>
                  <dd className="text-slate-700">{r.note}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="vendor" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">「無料見積もり」の修理業者との使い分け</h2>
            <p className="leading-8 text-slate-700">
              メーカーの点検は有料ですが、修理業者の中には<strong className="font-semibold">出張・見積もり無料</strong>を掲げる会社があります。
              保証期間が終了している場合は、先に無料見積もりで相場を把握し、メーカーの費用と比較する方法をおすすめします。
              ただし、見積もり後の追加請求トラブルも報告されているため、<strong className="font-semibold">作業前に総額を書面で確認</strong>してからご依頼ください。
            </p>
            <div className="mt-6 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">見積もり無料の業者の比較</p>
              <p className="text-sky-100 text-sm mb-5">料金・口コミ・対応スピードを比較しています。掲載情報には確認日を記載しています。</p>
              <Link href="/ranking" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                修理業者ランキングを見る
              </Link>
            </div>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="rounded-2xl border border-slate-200 bg-white group">
                  <summary className="px-5 py-4 cursor-pointer font-bold text-[0.95rem] hover:bg-slate-50">Q{i + 1}. {f.q}</summary>
                  <div className="px-5 pb-4 pt-2 text-sm leading-7 text-slate-700 border-t border-slate-100">{f.a}</div>
                </details>
              ))}
            </div>
          </section>

          <section id="last" className="scroll-mt-24 pb-4">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">出典</h2>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm leading-7 text-slate-600">
              <p className="mb-2">パナソニックは2026年12月2日、ほかの5社は{UPDATED}に公式サイトで確認しました。</p>
              <ul className="space-y-1">
                <li>・ダイキン 公式FAQ「出張（引取）点検費のご案内」「冷えない・暖まらない」「運転しない・運転中に止まる」「リモコンの操作でエアコンが反応しない」「エアコンから水が漏れている」「ルーバーが動かない」（いずれも修理金額）</li>
                <li>・パナソニック公式FAQ「修理にかかる料金は」「修理申込みのキャンセル料は」</li>
                <li>・三菱電機「修理料金の目安〈ルームエアコン〉」</li>
                <li>・日立（KADENOVA）「修理料金の目安一覧 ルームエアコン」</li>
                <li>・シャープ「エアコン 出張修理概算料金」</li>
                <li>・東芝ライフスタイル「ルームエアコン 出張修理概算料金表」（2025年4月1日現在）</li>
              </ul>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/repair-price/", label: "エアコン修理の費用・料金相場【2026年】" },
                { href: "/guide/warranty/", label: "エアコンの保証期間まとめ（無料修理の条件）" },
                { href: "/guide/where-to-repair/", label: "エアコン修理の依頼先の使い分けガイド" },
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの判断基準" },
                { href: "/cost/fan-motor/", label: "ファンモーター交換費用（メーカー公式の目安）" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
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
