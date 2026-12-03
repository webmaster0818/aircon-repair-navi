import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "パナソニックのエアコンクリーニング料金｜通常分解17,600円・完全分解27,280円の違いと対象外・キャンセル・補償を公式で確認【2026年12月確認】",
  description:
    "パナソニック公式のエアコンクリーニングについて、通常分解コース（17,600円〜）と完全分解コース（27,280円〜）の料金・作業時間・対象機種、キャンセル料、作業後の保証を公式ページと利用規約で確認して整理しました。",
  alternates: { canonical: "/guide/panasonic-cleaning/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "パナソニックのエアコンクリーニングはいくらですか？",
    a: "パナソニック公式の料金（税込・2026年12月4日確認）は、通常分解コースがお掃除機能なし17,600円・あり22,000円、完全分解コース（パナソニック製のみ）がお掃除機能なし27,280円・あり32,780円です。2台目以降は割引価格が適用され、1回の申し込みは最大5台までです。",
  },
  {
    q: "パナソニック製以外のエアコンも頼めますか？",
    a: "通常分解コースは国内主要メーカーに対応しており、日本国内で販売された家庭用エアコンであればメーカーを問わず対応するとしています。ただし、ゼネラルのノクリアX・シャープのAirestは対象外で、山形県・鳥取県・島根県・沖縄県ではパナソニック製のみの対応です（2026年12月4日確認）。完全分解コースはパナソニック製のみです。",
  },
  {
    q: "古いエアコンでも頼めますか？",
    a: "公式ページでは、お買い上げから10年以上経過しているエアコンや一部機種は対応できない場合があるとしています。経年劣化によって分解が困難な場合は作業を断ることがあるとも記載されています（2026年12月4日確認）。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "担当員が訪問するまでに電話で連絡すれば無料です。訪問後のキャンセルは出張料4,950円がかかり、訪問後に設置状況などで追加費用が必要と判明してキャンセルした場合も同様です（2026年12月4日確認）。",
  },
  {
    q: "作業後に不具合が出た場合はどうなりますか？",
    a: "サービス実施後7日以内に作業が原因と推測される不具合が発生した場合、作業が原因であれば無償で点検・対応するとしています。利用規約では、損害賠償を行う場合も故意または重過失による場合を除き、対象製品の価値に相当する額（減価償却後の残存価値、または同等機器の実売価格）を上限としています（2026年12月4日確認）。",
  },
];

const courses = [
  {
    course: "通常分解コース",
    target: "国内主要メーカー（家庭用壁掛けのみ）",
    normal: "17,600円",
    robot: "22,000円",
    time: "60〜100分",
  },
  {
    course: "完全分解コース",
    target: "パナソニック製のみ（家庭用壁掛けのみ）",
    normal: "27,280円",
    robot: "32,780円",
    time: "120〜180分",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function PanasonicCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/panasonic-cleaning/" },
          { name: "パナソニックのエアコンクリーニング料金", href: "/guide/panasonic-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            パナソニックのエアコンクリーニング料金
            <br className="hidden md:block" />
            2つのコースの違いと申し込み前の確認事項
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            パナソニックは、メーカーとして家庭用壁掛けエアコンのクリーニングを受け付けています。料金は<strong className="font-semibold text-slate-900">通常分解コース17,600円〜、完全分解コース27,280円〜（税込）</strong>です。
            通常分解コースは他社製にも対応し、完全分解コースはパナソニック製のみが対象です。
            当サイトでは{UPDATED}に、パナソニック公式のサービスページと利用規約を確認し、料金・対象・キャンセル・補償を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>通常分解：お掃除機能なし17,600円・あり22,000円（60〜100分・国内主要メーカー対応）</li>
              <li>完全分解：お掃除機能なし27,280円・あり32,780円（120〜180分・パナソニック製のみ）</li>
              <li>オプション：防カビ・抗菌コート1,650円、室外機ドライクリーニング3,850円</li>
              <li>対象外：床置き・天井埋込など壁掛け以外、ノクリアX・Airest、購入から10年以上の機種（対応できない場合あり）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="courses" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">2つのコースの料金と違い</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className={th}>コース</th>
                    <th className={th}>対象</th>
                    <th className={th}>お掃除機能なし（税込）</th>
                    <th className={th}>お掃除機能あり（税込）</th>
                    <th className={th}>作業時間の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.course}>
                      <td className={`${td} font-semibold`}>{c.course}</td>
                      <td className={td}>{c.target}</td>
                      <td className={td}>{c.normal}</td>
                      <td className={td}>{c.robot}</td>
                      <td className={td}>{c.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：パナソニック「エアコンクリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              通常分解コースでは、お掃除機能ありの機種はお掃除機構も分解洗浄します。完全分解コースは室内機のすべての部品を分解して洗浄するコースで、料金は通常分解より9,680円〜10,780円高い設定です（当サイトで同じ機能区分どうしを比較）。
              2台目以降は割引価格が適用され、1回の申し込みは最大5台までです。6台以上は電話で相談窓口に相談するよう案内されています。
              分解の範囲による違いは<Link href="/guide/disassembly-cleaning/" className="text-sky-700 underline">エアコンクリーニングの完全分解洗浄とは</Link>に、他社の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>に掲載しています。
            </p>
          </section>

          <section id="target" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">対象外・対応できない場合</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>家庭用エアコンの壁掛けタイプのみ対応（床置き・窓用などは対象外）</li>
              <li>ゼネラル社のノクリアX、シャープのAirestは対象外</li>
              <li>お買い上げから10年以上経過しているエアコンや一部機種は、対応できない場合がある</li>
              <li>特殊構造機種や経年劣化で分解が困難な場合は、作業を断ることがある</li>
              <li>山形県・鳥取県・島根県・沖縄県はパナソニック製のみ対応</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              壁掛け以外のエアコンの依頼先は<Link href="/guide/floor-standing-cleaning/" className="text-sky-700 underline">床置きエアコンのクリーニング料金</Link>・<Link href="/guide/window-aircon-cleaning/" className="text-sky-700 underline">窓用エアコンのクリーニング</Link>で比較しています。
            </p>
          </section>

          <section id="terms" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み・キャンセル・作業後の保証</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>問い合わせ</strong>：パナソニック修理相談窓口 0120-878-554（9:00〜18:00・年中無休）</li>
              <li><strong>キャンセル</strong>：訪問前に電話で連絡すれば無料。訪問後は出張料4,950円</li>
              <li><strong>作業後の不具合</strong>：実施後7日以内に作業が原因と推測される不具合が出た場合、作業が原因であれば無償で点検・対応</li>
              <li><strong>損害賠償</strong>：利用規約第13条で、故意または重過失による場合を除き、対象製品の価値に相当する額が上限</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              パナソニックは公式ページで、発煙・発火にいたるおそれがあるため、市販の洗浄剤で内部を洗浄したり工具で分解掃除をしたりしないよう案内しています。
              クリーニングの補償の考え方は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐには</Link>でご説明しています。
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
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>パナソニック「エアコンクリーニングサービス ご利用規約」https://panasonic.jp/membership/cleaning/aircon/policy.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/disassembly-cleaning/", label: "エアコンクリーニングの完全分解洗浄とは" },
                { href: "/guide/internal-clean/", label: "エアコンの内部クリーンとは" },
                { href: "/guide/cleaning-failure/", label: "エアコンクリーニングの失敗を防ぐには" },
                { href: "/company/panasonic-repair/", label: "パナソニック修理ご相談窓口" },
                { href: "/guide/error-code-panasonic/", label: "パナソニックのエラーコード" },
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
