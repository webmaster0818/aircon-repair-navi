import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの配管は再利用できるか｜日立・三菱電機・ダイキンの公式条件（肉厚0.8mm・配管径・洗浄が要る場合）と工事費【2026年12月確認】",
  description:
    "エアコン買い替え時に既設の冷媒配管を再利用できる条件を、日立・三菱電機・ダイキンの公式FAQで確認しました。日立は肉厚0.8mm（JIS規格）と配管径の一致を条件に、R22・R410A・R32いずれも再利用できるとしています。洗浄や新しい配管が必要な場合も掲載しています。",
  alternates: { canonical: "/guide/pipe-reuse/" },
};

const UPDATED = "2026年12月3日";

const faqs = [
  {
    q: "エアコンを買い替えるとき、配管は再利用できますか？",
    a: "条件を満たせば再利用できます。日立は「エアコンの既設配管（隠蔽配管含む）は、そのまま再利用できます」とし、条件として配管厚が0.8mm（JIS規格の配管）であること、配管径が新しいエアコンと一致していることを挙げています（2026年12月3日確認）。実際に使えるかは、販売店・施工業者の現地確認で判断されます。",
  },
  {
    q: "古いR22のエアコンの配管も使えますか？",
    a: "日立は、使われていた冷媒が「R22」「R410A」「R32」いずれの場合も再利用できるとしています。ただし、条件と注意事項をすべて守ることが前提です。三菱電機は、R32はR22より動作圧力が高いため、配管の肉厚が薄いと亀裂が入り冷媒漏れの原因になるとしています。",
  },
  {
    q: "配管の洗浄は必要ですか？",
    a: "日立は「基本的に配管の洗浄は必要ありません」としたうえで、故障などでポンプダウンができない場合や配管内が極端に汚れている場合は、配管洗浄か新しい配管への交換が必要としています。三菱電機は、圧縮機モーターの焼き付きによる故障のときは鉄粉が配管内に混入しているため、洗浄か取り替えが必要としています。",
  },
  {
    q: "配管を再利用すると工事費は安くなりますか？",
    a: "家電量販店の標準工事は新しい配管4mを含む料金設定が一般的で、再利用による割引を公式に掲載している販売店は、当サイトの確認では見つかりませんでした。隠ぺい配管の再利用は、日立の家電品公式通販の料金表（施工会社 株式会社八進）で「隠ぺい配管接続作業 5,500～」（税込）と追加工事になっています。",
  },
  {
    q: "加湿機能付きのエアコンに買い替える場合はどうなりますか？",
    a: "ダイキンは、加湿付きのエアコンに買い替える場合は配管の入れ替えや新設が必要になる場合があるとしています。ハウジングエアコンの交換ガイドでは、加湿機能搭載機種は埋設の既設配管には対応できないと記載しています。",
  },
];

const cases = [
  {
    item: "配管の肉厚",
    ok: "0.8mm（JIS規格の配管）（日立）",
    ng: "0.8mm未満は洗浄・取り替えが必要。φ15.88は1.0mm未満で取り替え（三菱電機）",
  },
  {
    item: "配管の太さ（径）",
    ok: "新しいエアコンと一致している（日立）",
    ng: "一部機種は接続配管径の仕様が異なり、新しい配管が必要（日立）。より能力の高い機種で太い配管が必要な場合（ダイキン）",
  },
  {
    item: "前の冷媒",
    ok: "R22・R410A・R32いずれも可（日立、条件をすべて守る前提）",
    ng: "R22機種の冷凍機油（鉱油）が混じると一般的な冷凍機油は劣化するため、洗浄が必要になることもある（三菱電機）",
  },
  {
    item: "前のエアコンの故障",
    ok: "ポンプダウンで冷媒・冷凍機油を回収できる（日立・三菱電機）",
    ng: "ポンプダウンができない（日立）。圧縮機モーターの焼き付き＝配管内に鉄粉（三菱電機）",
  },
  {
    item: "配管の汚れ・劣化",
    ok: "極端な汚れがない",
    ng: "極端に汚れている（日立・ダイキン）。劣化がひどい（ダイキン）",
  },
  {
    item: "買い替え先の機能",
    ok: "通常の壁掛け形",
    ng: "加湿機能付きへの買い替え（ダイキン）",
  },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function PipeReusePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/pipe-reuse/" },
          { name: "エアコンの配管は再利用できるか", href: "/guide/pipe-reuse/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの配管は再利用できるか
            <br className="hidden md:block" />
            メーカー3社の公式条件と追加工事
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-03">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンを買い替えるときの冷媒配管は、<strong className="font-semibold text-slate-900">肉厚と太さが条件を満たせば再利用できます</strong>。
            当サイトでは{UPDATED}に、日立・三菱電機・ダイキンの公式FAQと、販売店の工事料金ページを確認し、再利用できる条件と新しい配管が必要になる場合を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>条件：<strong>肉厚0.8mm（JIS規格）</strong>と<strong>配管径の一致</strong>（日立）。隠ぺい配管も対象</li>
              <li>前の冷媒：<strong>R22・R410A・R32いずれも可</strong>（日立）。フレアは新冷媒用に加工し直す</li>
              <li>洗浄・交換が必要：<strong>圧縮機の焼き付き</strong>・ポンプダウン不可・極端な汚れ・肉厚不足</li>
              <li>加湿機能付きへの買い替えは配管の入れ替え・新設が必要な場合がある（ダイキン）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="conditions" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">再利用できる場合・できない場合</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              3社の公式の記載を、確認項目ごとに当サイトで整理しました。最終的な判断は、販売店・施工業者が現地で配管の状態を確認して行います。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className={th}>確認項目</th>
                    <th className={th}>再利用できる条件</th>
                    <th className={th}>洗浄・新しい配管が必要な場合</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((c) => (
                    <tr key={c.item}>
                      <td className={`${td} font-semibold whitespace-nowrap`}>{c.item}</td>
                      <td className={td}>{c.ok}</td>
                      <td className={td}>{c.ng}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立・三菱電機・ダイキン公式（{UPDATED}確認・出典欄に記載）</p>
          </section>

          <section id="hitachi" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">日立の公式FAQの条件</h2>
            <blockquote className="rounded-xl border-l-4 border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-700">
              エアコンの既設配管（隠蔽配管含む）は、そのまま再利用できますが、以下の条件や注意事項をご確認ください。
              <br />条件：配管厚は0.8mmであること（JIS規格の配管）／配管径が新しいエアコンと一致していること
            </blockquote>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：日立「エアコンの配管は再利用できますか？」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              注意事項として、日立は次の点を挙げています。古いエアコンを取り外す際は必ずポンプダウンを行い、冷媒・冷凍機油を回収すること。
              フレアは新冷媒対応に再加工し、φ12.7mmの既設配管の場合はフレアナットを変更すること。配管工具は「R32」または「R410A」用を使うこと。
              配管径はカタログや寸法図で確認できるとしています。
            </p>
          </section>

          <section id="mitsubishi" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">三菱電機が挙げる洗浄・取り替えが必要な場合</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機は、霧ヶ峰は全機種で配管の洗浄なく既設配管を再利用できるとしたうえで、次の2つの場合は配管洗浄・配管取り替え工事が必要としています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>圧縮機モーターの焼き付きによる故障</strong>：鉄粉が配管内に混入しているため、そのまま使うと新しいエアコンの冷媒回路中に詰まるおそれがあります。配管に残った油を白い布で受けて灰色系なら焼き付きのおそれがあり、単なる油の劣化は黄色や茶色系になると説明しています</li>
              <li><strong>配管の肉厚が0.8mm未満</strong>：R32はR22より動作圧力が高いため、亀裂が入り冷媒漏れの原因になります。φ15.88の配管は1.0mm未満で取り替えが必要です</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              また、一般的な冷凍機油（エステル油・エーテル油）は水分やR22機種の鉱油が混じると劣化するため、洗浄が必要になることもあるとしています。他社製の機種へ買い替える場合は、その機種の据付説明書の条件を販売店に確認してもらうことをおすすめします。
            </p>
          </section>

          <section id="cost" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">工事費の扱い</h2>
            <p className="text-sm leading-7 text-slate-700">
              エディオンの標準工事は配管長4m以内で室外機が庭置きまたはベランダ置きの工事で、日立の家電品公式通販の工事料金表（施工会社 株式会社八進・2025年8月1日版）も標準工事内容に「４ｍ配管パイプ」を含めています。
              当サイトが確認した範囲では、露出配管を再利用した場合の値引きを公式に掲載している販売店はありませんでした。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>隠ぺい配管の接続：日立の家電品公式通販の料金表で「隠ぺい配管接続作業 5,500～」（税込）</li>
              <li>エディオン：隠ぺい配管の工事は追加費用が発生し、記載の工事費は既存の隠ぺい配管を使用する場合の費用と案内</li>
              <li>配管洗浄：くらしのマーケットの記事では、同サービスでの相場（2023年5月時点）を「配管再利用時の洗浄 33,000円〜」と掲載</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              配管カバー（化粧カバー）の再利用料金は<Link href="/guide/piping-cover/" className="text-sky-700 underline">エアコンの配管カバーは必要か</Link>、標準工事費と追加工事費の一覧は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に掲載しています。
              配管をつないだ後の真空引きは<Link href="/guide/vacuum-pumping/" className="text-sky-700 underline">エアコンの真空引きとは</Link>でご説明しています。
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
              <li>日立「エアコンの配管は再利用できますか？」https://kadenfan.hitachi.co.jp/support/ra/q_a/post-1.html</li>
              <li>三菱電機「霧ヶ峰の施工性」https://www.mitsubishielectric.co.jp/home/kirigamine/special/kirigamine-quality/workability/</li>
              <li>三菱電機「エアコン買替え時のポイント」https://www.mitsubishielectric.co.jp/home/kirigamine_user/replacement/</li>
              <li>ダイキン「隠ぺい配管のエアコン交換工事は可能？どこに頼めばいいの？」https://www.ac.daikin.co.jp/customercenter/useful/article/5</li>
              <li>ダイキン「マルチエアコン・ハウジングエアコン交換ガイド」https://www.ac.daikin.co.jp/customercenter/useful/article/10</li>
              <li>エディオン「工事料金ご案内ページ」https://www.edion.com/ito/contents/special/lp/airconlp/installation.html</li>
              <li>日立の家電品 公式通販「エアコン工事 税込料金表」（2025年8月1日・株式会社八進）https://store.kadenfan.hitachi.co.jp/pdf/tsuikakouji.pdf</li>
              <li>くらしのマーケット「エアコンの隠蔽配管とは？工事費用やメリット・デメリットを解説」https://curama.jp/aircon-install/magazine/390/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
                { href: "/guide/vacuum-pumping/", label: "エアコンの真空引きとは" },
                { href: "/guide/moving-cost/", label: "エアコンの引っ越し（移設）費用" },
                { href: "/guide/installation-license/", label: "エアコン取り付けに資格は必要か" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの判断" },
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
