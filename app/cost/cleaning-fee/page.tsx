import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import companies from "@/data/companies.json";

const CLEANING_SLUGS = ["duskin-servicemaster", "r-cleaning", "seifu-ac", "osoji-labo", "osouji-kakumei", "kajitaku", "happy-bears"];

export const metadata: Metadata = {
  title:
    "エアコンクリーニングの料金相場【2026年】大手2社の公式価格と修理との見分け方",
  description:
    "エアコンクリーニングの料金を、おそうじ本舗・ダスキンの公式掲載価格で比較しています（壁掛けお掃除機能なし14,300円〜/お掃除機能付き24,200円〜・税込）。クリーニングで改善が見込める症状と修理が必要な症状の見分け方、天井埋め込みタイプやオプションの料金についても、公式の一次情報にもとづいてご説明します。",
  alternates: { canonical: "/cost/cleaning-fee/" },
};

const UPDATED = "2026年12月16日";

const faqs = [
  {
    q: "エアコンクリーニングの料金はいくらですか？",
    a: "大手2社の公式掲載価格（税込・2026年10月25日確認）では、壁掛けタイプ・お掃除機能なしで、おそうじ本舗が14,300円（2台以上は1台12,100円）、ダスキン15,400円（2台セット25,300円）です。フィルター自動お掃除機能付きは分解に手間がかかるため、おそうじ本舗24,200円・ダスキン26,400円と、1万円前後高くなります。",
  },
  {
    q: "お掃除機能付きはなぜ高いのですか？",
    a: "フィルター自動お掃除ユニットの分解・組み立てに時間がかかるためです。ダスキンは、本体両側にファンがあるタイプや特殊構造のタイプも、お掃除機能付きの料金になると公式に注記しています。ご自宅のエアコンがお掃除機能付きかどうかは、リモコンの「フィルター掃除」ボタンや本体前面のユニットの有無で確認できます。",
  },
  {
    q: "クリーニングで水漏れや臭いは直りますか？",
    a: "原因が汚れであれば、改善が見込めます。カビ・ホコリによる臭い、フィルターや熱交換器の目詰まりによる風量低下・冷えの悪化、汚れの詰まりが関係する水漏れの一部は、クリーニングの対象となります。一方、冷媒ガス漏れ・エラーコードの表示・電源が入らないといった症状は機器の故障であり、クリーニングでは改善しません。修理業者やメーカーへの依頼が必要です。",
  },
  {
    q: "クリーニングと修理のどちらを依頼すべきか判断できません。",
    a: "症状により判断します。「臭い・風量低下・目に見える範囲のカビ」はクリーニングを、「冷えない（フィルター清掃でも改善しない）・エラー表示・動かない・異音」は修理を優先してください。判断に迷う場合は、症状別ページに掲載している公式FAQにもとづく確認手順をお試しいただくと、原因の見当をつけやすくなります。",
  },
  {
    q: "賃貸のエアコンのクリーニング代は誰が払いますか？",
    a: "日常的な清掃（フィルター掃除など）は借主の善管注意義務の範囲とされる一方、故障の修理は原則として貸主の負担です（民法606条）。業者による分解洗浄を借主の判断で行う場合は、備え付けの設備であるため、事前に管理会社・大家の許可を得ることをおすすめします。故障が疑われる場合の手順は、賃貸エアコン修理ガイドをご覧ください。",
  },
];

export default function CleaningFeePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "費用", href: "/cost/cleaning-fee/" },
          { name: "エアコンクリーニングの料金相場", href: "/cost/cleaning-fee/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">費用ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンクリーニングの料金相場
            <br className="hidden md:block" />
            大手2社の公式価格と修理との見分け方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-16">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            臭い・風量低下・カビ汚れなど、故障には至らない不調は、分解洗浄（エアコンクリーニング）で改善が見込める場合があります。
            本記事では、<strong className="font-semibold text-slate-900">全国展開する大手2社（おそうじ本舗・ダスキン）の公式掲載価格</strong>を比較し、
            <strong className="font-semibold text-slate-900">クリーニングで改善する症状と修理が必要な症状の見分け方</strong>についてご説明します（2026年10月25日確認・いずれも税込）。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-800 mb-1">相場の一覧（壁掛けタイプ・税込）</p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1">
              <li>・<strong>お掃除機能なし: 14,300〜15,400円</strong>（2台以上の同時依頼で1台あたり約2,000〜3,000円安くなります）</li>
              <li>・<strong>フィルター自動お掃除機能付き: 24,200〜26,400円</strong>（分解に手間がかかるため約1万円高くなります）</li>
              <li>・<strong>天井埋め込みタイプ: 27,500〜34,100円〜</strong></li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">大手2社の公式料金表（2026年10月25日確認・税込）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メニュー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">おそうじ本舗</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">ダスキン</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">壁掛け・お掃除機能なし（1台）</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap font-semibold text-slate-900">14,300円</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap font-semibold text-slate-900">15,400円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">壁掛け・お掃除機能なし（複数台）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">2台以上で1台 12,100円</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">2台セット25,300円・3台目以降 1台12,650円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">壁掛け・お掃除機能付き（1台）</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">24,200円</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">26,400円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">天井埋め込みタイプ</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">27,500円（お掃除機能付きは+8,800円）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">34,100円〜（1・2方向タイプ）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">室外機（オプション）</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">+5,500円</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap">+6,600円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">防カビ・抗菌（オプション）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">防カビチタンコーティング +3,300円</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">抗菌コート +2,750円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※おそうじ本舗はエアコンクリーニング料金一覧、ダスキンは壁掛けタイプ（幅120cm未満）の公式ページの掲載価格です（いずれも2026年10月25日確認）。
              ダスキンは、幅120cm以上のお掃除機能なしが18,700円であり、複数台料金は同一世帯に限ること、土日祝や夜間は追加費用が発生する場合があることを公式に注記しています。
              おそうじ本舗の金額は2026年12月15日にも公式サイトで確認し、変更はありませんでした。10月に掲載されていた壁掛けタイプのキャンペーン価格（お掃除機能なし13,200円など）は、12月15日時点では掲載を確認できませんでした。完全分解洗浄+8,800円などのオプションもあります。最新の価格・キャンペーンは、各社の公式サイトにてご確認ください。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              天井埋め込みタイプは、大手2社以外の事業者でも料金を公開している場合があります。たとえばおそうじニコッとは、天井カセット形1〜2方向27,500円・4方向33,000円、天吊り形27,500円（いずれも税込・2026年12月2日確認）と案内しています。詳しくは<Link href="/company/osouji-nikotto/" className="text-sky-700 underline underline-offset-2">おそうじニコッとの料金・運営会社</Link>をご覧ください。
            </p>
          </section>

          <section id="which" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニングで改善する症状・修理が必要な症状</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              当サイトは修理に関する情報サイトですが、<strong>汚れが原因の不調は、修理を依頼しても改善しない場合があります</strong>。
              依頼先を誤ると出張費や点検費が無駄になるため、症状により依頼先を判断することをおすすめします。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">症状</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">優先する依頼先</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">理由</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">カビ臭・酸っぱい臭い</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap text-emerald-700 font-semibold">クリーニング</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">内部のカビ・ホコリが主な原因である場合が多くあります。切り分けの手順は<Link href="/symptom/bad-smell/" className="text-sky-600 underline underline-offset-2">臭いの症状ページ</Link>に掲載しています（原因別の対処は<Link href="/guide/smell/" className="text-sky-600 underline underline-offset-2">臭いの対処ガイド</Link>）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">風量低下・効きが鈍い</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap text-emerald-700 font-semibold">フィルター清掃の後にクリーニング</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">フィルターや熱交換器の目詰まりが原因である場合です。清掃しても改善しない場合は、<Link href="/symptom/not-cooling/" className="text-sky-600 underline underline-offset-2">冷えない症状の切り分け</Link>をご覧ください</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">水漏れ</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap text-amber-700 font-semibold">切り分けが必要</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">ドレン詰まり・汚れが原因であれば清掃、排水経路の不具合であれば修理が必要です。<Link href="/guide/water-leak/" className="text-sky-600 underline underline-offset-2">水漏れの確認手順</Link>をご覧ください</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">冷えない（ガス漏れ疑い）</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap text-rose-700 font-semibold">修理</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">冷媒ガスの不足はクリーニングでは改善しません。<Link href="/cost/gas-refill/" className="text-sky-600 underline underline-offset-2">ガス補充の費用相場</Link>をご覧ください</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">エラーコード・動かない・異音</td>
                    <td className="border border-slate-300 px-3 py-2 whitespace-nowrap text-rose-700 font-semibold">修理</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">機器が故障している可能性が高いと考えられます。<Link href="/symptom/error-code/" className="text-sky-600 underline underline-offset-2">エラーコード</Link>・<Link href="/symptom/not-starting/" className="text-sky-600 underline underline-offset-2">動かない</Link>・<Link href="/symptom/noise/" className="text-sky-600 underline underline-offset-2">異音</Link>の各ページをご覧ください</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">修理費用との比較</h2>
            <p className="text-sm leading-7 text-slate-700">
              クリーニング（約1.4万〜2.6万円）に対し、修理は症状によって数千円〜6万円超まで幅があります
              （例: ダイキン公式の水漏れ修理目安は壁掛け18,000〜68,000円）。
              汚れと故障のどちらが原因かを先に見極めることが、費用の節約につながります。
              修理側の実額は<Link href="/cost/repair-price/" className="text-sky-600 underline underline-offset-2">修理費用の相場</Link>・
              <Link href="/cost/price-index/" className="text-sky-600 underline underline-offset-2">料金インデックス</Link>にまとめています。
              また、製造から10年を超えている機種は<Link href="/guide/lifespan/" className="text-sky-600 underline underline-offset-2">寿命と買い替えの判断</Link>もあわせてご検討ください。
            </p>
          </section>

          <section id="companies" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">クリーニング業者別の口コミ・評判</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              大手2社のほかにも、地域密着型・専門店型のエアコンクリーニング業者があります。対応エリアは業者ごとに大きく異なるため、お住まいの地域が対象かどうかを事前にご確認ください。
              各ページでは、公式サイトの料金・受付時間と、口コミサイトで確認できた評判の傾向を、出典とともに掲載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">業者</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">対応エリア</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">特徴（公式掲載）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">
                      <Link href="/company/osouji-honpo/" className="text-sky-600 underline underline-offset-2">おそうじ本舗の口コミ・評判</Link>
                    </td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">全国の加盟店（地域・店舗により異なる）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">完全分解洗浄（追加8,800円）に対応。補償期間は作業後30日間</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">
                      <Link href="/company/house-cleaning-110/" className="text-sky-600 underline underline-offset-2">ハウスクリーニング110番の料金・口コミ</Link>
                    </td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">日本全国で受付（加盟店を紹介・地域により異なる）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">エアコン分解洗浄は税込15,200円〜（2026年12月16日確認）</td>
                  </tr>
                  {CLEANING_SLUGS.map((slug) => {
                    const c = companies.find((x) => x.slug === slug);
                    if (!c) return null;
                    return (
                      <tr key={slug}>
                        <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap">
                          <Link href={`/company/${slug}/`} className="text-sky-600 underline underline-offset-2">{c.name}の口コミ・評判</Link>
                        </td>
                        <td className="border border-slate-300 px-3 py-2 leading-7">{c.coverage}</td>
                        <td className="border border-slate-300 px-3 py-2 leading-7">{c.tagline}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">出典・注記</h2>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm leading-7 text-slate-600">
              <ul className="space-y-1">
                <li>・おそうじ本舗公式「エアコンクリーニング料金一覧」（2026年10月25日確認・税込）</li>
                <li>・ダスキン公式「エアコンクリーニング（壁掛けタイプ）」価格・料金一覧（2026年10月25日確認・税込・幅120cm未満）</li>
                <li>・ダイキン公式FAQの修理目安金額（水漏れ・壁掛け18,000〜68,000円）は当サイト2026年11月18日確認値</li>
                
              </ul>
              <p className="mt-2">料金は改定される場合があります。お申し込みの前に、各社の公式サイトにて最新の価格をご確認ください。本ページは特定業者のあっせんを目的としたものではありません。</p>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/repair-price/", label: "エアコン修理費用の相場" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの目安" },
                { href: "/guide/where-to-repair/", label: "エアコン修理の依頼先の選び方" },
                { href: "/ranking", label: "エアコン修理業者ランキング" },
                { href: "/guide/cleaning-frequency/", label: "エアコンクリーニングの頻度の目安" },
                { href: "/guide/disassembly-cleaning/", label: "完全分解洗浄と通常洗浄の違い" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/guide/auto-clean-function/", label: "お掃除機能付きエアコンは必要か" },
                { href: "/guide/cleaning-effect/", label: "エアコンクリーニングの効果と依頼の判断" },
                { href: "/guide/ten-years-no-cleaning/", label: "エアコンを10年掃除していない場合" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐ方法" },
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
                { href: "/guide/outdoor-unit-cleaning/", label: "エアコンの室外機の掃除方法" },
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/guide/eolia-kabi-mihari/", label: "エオリアのカビみはりとは" },
                { href: "/guide/rental-cleaning/", label: "賃貸のエアコンクリーニングは誰が負担するか" },
                { href: "/guide/cockroach/", label: "エアコンからゴキブリが入る経路と対策" },
                { href: "/guide/kurashi-market-cleaning/", label: "くらしのマーケットのエアコンクリーニング料金" },
                { href: "/guide/cleaning-detergent/", label: "エアコン掃除に使える洗剤" },
                { href: "/guide/mold-prevention/", label: "エアコンのカビ予防" },
                { href: "/guide/hitachi-freeze-wash/", label: "日立の凍結洗浄とは" },
                { href: "/guide/floor-standing-cleaning/", label: "床置きエアコンのクリーニング料金" },
                { href: "/guide/window-aircon-cleaning/", label: "窓用エアコンのクリーニング" },
                { href: "/guide/panasonic-cleaning/", label: "パナソニックのエアコンクリーニング料金" },
                { href: "/guide/cainz-cleaning/", label: "カインズのエアコンクリーニング料金" },
                { href: "/guide/palsystem-cleaning/", label: "パルシステムのエアコンクリーニング料金" },
                { href: "/guide/cleaning-estimate/", label: "エアコンクリーニングの見積もりで確認すること" },
                { href: "/guide/leak-after-cleaning/", label: "エアコンクリーニング後の水漏れ" },
                { href: "/guide/smell-after-cleaning/", label: "エアコンクリーニング後も臭いが残る場合" },
                { href: "/guide/mold-health/", label: "エアコンのカビによる健康被害" },
                { href: "/guide/casy-cleaning/", label: "CaSy（カジー）のエアコンクリーニング料金" },
                { href: "/guide/auto-clean-identify/", label: "お掃除機能付きエアコンの見分け方" },
                { href: "/guide/moving-cleaning/", label: "引っ越しに合わせたエアコンクリーニング" },
                { href: "/guide/female-staff-cleaning/", label: "エアコンクリーニングで女性スタッフを希望する方法" },
                { href: "/guide/kirigamine-removable-body/", label: "霧ヶ峰の「はずせるボディ」" },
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
