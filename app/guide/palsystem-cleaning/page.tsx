import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "パルシステムのエアコンクリーニング料金｜壁掛け13,200円・お掃除機能付き23,100円と提携会社・キャンセル料を公式で確認【2026年12月確認】",
  description:
    "パルシステムのエアコンクリーニングの料金（壁掛け13,200円・お掃除機能付き23,100円・天井型30,800円）、抗菌防カビ仕上げ、複数台割引、地域ごとの提携会社、キャンセル料を公式ページで確認して整理しました。",
  alternates: { canonical: "/guide/palsystem-cleaning/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "パルシステムのエアコンクリーニングはいくらですか？",
    a: "パルシステム公式の料金（税込・2026年12月5日確認）は、壁掛けエアコン（横幅110cmまで）13,200円、お掃除機能付き壁掛けエアコン23,100円、天井型エアコン（2方向吹き出しタイプまで）30,800円です。抗菌防カビ仕上げを付けた料金は、それぞれ14,300円・24,200円・31,900円です。",
  },
  {
    q: "組合員でなくても申し込めますか？",
    a: "公式ページでは、申し込み時にパルシステムの組合員番号を伝えるよう案内されており、作業日程の連絡はパルシステムに登録した電話番号に届きます。組合員向けのサービスとして案内されているため、組合員でない場合はパルシステムへの加入が前提になります。",
  },
  {
    q: "複数台割引はありますか？",
    a: "2台なら1台あたり1,000円引き、3台以上なら1台あたり2,000円引きです。同日・同一居宅内で作業を完了する場合に限られ、エアコンの種類は問わないとされています。室外機クリーニングは複数台割引の対象外です（2026年12月5日確認）。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "申し込み後の変更・キャンセルにはキャンセル料がかかります。作業日の2日前までは無料、前日は4,500円、当日は9,000円です。また、提携会社から3週間以内に日程の確認がとれない場合は、いったんキャンセル扱いになると案内されています（2026年12月5日確認）。",
  },
  {
    q: "作業後に気になる点があった場合はどうなりますか？",
    a: "作業範囲・キズ・機器の動作・汚れは、作業前と作業後に立ち会いのもとで確認するとされています。作業終了日から1週間を経過した指摘には対応できないことがあると記載されているため、作業後はすぐに運転して確認しておくことをおすすめします。",
  },
];

const prices = [
  { type: "壁掛けエアコン（横幅110cmまで）", normal: "13,200円", coat: "14,300円" },
  { type: "お掃除機能付き壁掛けエアコン", normal: "23,100円", coat: "24,200円" },
  { type: "天井型エアコン（2方向吹き出しタイプまで）", normal: "30,800円", coat: "31,900円" },
];

const areas = [
  { area: "東京都", company: "有限会社清和商会" },
  { area: "神奈川県", company: "グリーンホームズ株式会社" },
  { area: "山梨県・静岡県・新潟県（島しょ部除く）", company: "アズマ工業株式会社" },
  { area: "その他のエリア", company: "株式会社エコロジーホームサービス" },
];

const compare = [
  { name: "パルシステム", normal: "13,200円", robot: "23,100円", note: "組合員向け。2台目以降は1台1,000〜2,000円引き" },
  { name: "ダスキン", normal: "15,400円", robot: "26,400円", note: "2台セット25,300円（お掃除機能なし）" },
  { name: "パナソニック（通常分解）", normal: "17,600円", robot: "22,000円", note: "メーカー直営のサービス。1回最大5台" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function PalsystemCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/palsystem-cleaning/" },
          { name: "パルシステムのエアコンクリーニング料金", href: "/guide/palsystem-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            パルシステムのエアコンクリーニング料金
            <br className="hidden md:block" />
            提携会社・割引・キャンセル料の確認事項
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            パルシステムは、組合員向けの「住まいとくらし」のサービスとしてエアコンクリーニングを案内しています。料金は<strong className="font-semibold text-slate-900">壁掛けエアコン13,200円、お掃除機能付き23,100円（税込）</strong>で、作業は地域ごとの提携会社が担当します。
            当サイトでは{UPDATED}にパルシステムの公式ページを確認し、料金・割引・提携会社・キャンセル料を整理しました。あわせて、同じ日に確認したダスキン・パナソニックの公式料金と比較しています。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>壁掛け13,200円・お掃除機能付き23,100円・天井型（2方向まで）30,800円</li>
              <li>抗菌防カビ仕上げ付きは各1,100円高い設定（14,300円・24,200円・31,900円）</li>
              <li>複数台割引：2台は1台1,000円引き、3台以上は1台2,000円引き（同日・同一居宅）</li>
              <li>室外機クリーニング6,600円（室内機と同時のみ・床設置が対象）</li>
              <li>キャンセル料：2日前まで無料・前日4,500円・当日9,000円</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金（家庭用エアコン1台・税込）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className={th}>タイプ</th>
                    <th className={th}>通常</th>
                    <th className={th}>抗菌防カビ仕上げ</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.type}>
                      <td className={`${td} font-semibold`}>{p.type}</td>
                      <td className={td}>{p.normal}</td>
                      <td className={td}>{p.coat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：パルシステム「エアコンクリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              富士通製のサイドファンタイプは料金が割増しになるため、事前の問い合わせが必要です。設置条件・古い機種・機種の構造によっては作業できない場合があります。
              複数台割引を当てはめると、壁掛け2台は24,400円（12,200円×2台）、3台は33,600円（11,200円×3台）です（当サイトの計算）。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              公式ページでは、環境にも人にもやさしい石けんを使用すると説明し、1年〜2年に1度の定期的なクリーニングをすすめています。作業工程は、カバーを外す→送風ファンの洗浄→熱交換器の高圧洗浄→フィルター・前面カバーの洗浄（浴室などを使用）→立ち会いでの動作確認の順です。
            </p>
          </section>

          <section id="area" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">地域ごとの提携会社</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[480px]">
                <thead>
                  <tr>
                    <th className={th}>地域</th>
                    <th className={th}>担当する提携会社</th>
                  </tr>
                </thead>
                <tbody>
                  {areas.map((a) => (
                    <tr key={a.area}>
                      <td className={`${td} font-semibold`}>{a.area}</td>
                      <td className={td}>{a.company}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：パルシステム「エアコンクリーニング」（{UPDATED}確認）</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              申し込みは公式ページのフォーム、またはパルシステム サービス事業課（0120-374-335・月〜金10:00〜17:00）で受け付けています。受付後は提携会社から日程調整の電話があり、訪問日が決まった時点で申し込みが確定します。カタログ『スクエア』掲載の割引キャンペーンは、Webからの申し込みには適用されないと記載されています。
            </p>
          </section>

          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ダスキン・パナソニックとの料金比較（壁掛け1台・税込）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr>
                    <th className={th}>依頼先</th>
                    <th className={th}>お掃除機能なし</th>
                    <th className={th}>お掃除機能付き</th>
                    <th className={th}>補足</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map((c) => (
                    <tr key={c.name}>
                      <td className={`${td} font-semibold`}>{c.name}</td>
                      <td className={td}>{c.normal}</td>
                      <td className={td}>{c.robot}</td>
                      <td className={td}>{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社公式ページ（{UPDATED}確認）。比較は当サイトが同じ日に確認した標準料金によるもので、キャンペーン価格は含みません。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              お掃除機能なしの壁掛けでは、3社のうちパルシステムが最も低い料金です。お掃除機能付きでは、パナソニックの通常分解コース（22,000円）がパルシステム（23,100円）を下回ります。組合員であれば、パルシステムは比較の候補になります。
              ほかの事業者の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>と<Link href="/guide/cheap-cleaning/" className="text-sky-700 underline">エアコンクリーニングを安く頼む方法</Link>に掲載しています。
            </p>
          </section>

          <section id="notes" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">申し込み前に確認したい注意事項</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>対象</strong>：一般家庭に限る。作業には自宅の電気・水道・お湯・洗い場を使用</li>
              <li><strong>駐車</strong>：作業中の駐車スペースが必要。有料駐車場を使った場合は実費負担</li>
              <li><strong>室外機</strong>：6,600円。室外機だけの申し込みは不可。屋根置き・壁掛け・天井吊りは対象外の場合あり</li>
              <li><strong>作業後の確認</strong>：作業終了日から1週間を経過した指摘には対応できないことがある</li>
              <li><strong>臭い</strong>：エアコン本体の臭いは完全に除去できない場合がある</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              公式ページでは、エアコンを使わない時期は1か月に1度数時間の送風運転で内部を乾燥させると、カビの発生を予防できると案内しています。予防の方法は<Link href="/guide/mold-prevention/" className="text-sky-700 underline">エアコンのカビ予防</Link>で、作業後の不具合への備えは<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐには</Link>でご説明しています。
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
              <li>パルシステム「エアコンクリーニング｜パルシステムの住まいとくらし」https://www.pal-system.co.jp/house-and-life/aircon-cleaning/</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
                { href: "/guide/panasonic-cleaning/", label: "パナソニックのエアコンクリーニング料金" },
                { href: "/guide/cleaning-estimate/", label: "エアコンクリーニングの見積もりで確認すること" },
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
