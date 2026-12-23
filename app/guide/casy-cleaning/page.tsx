import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "CaSy（カジー）のエアコンクリーニング料金｜標準13,200円・お掃除ロボ付き21,780円と2台目割引・キャンセル料を公式で確認【2026年12月確認】",
  description:
    "CaSy（カジー）のエアコンクリーニング料金（標準13,200円・お掃除ロボ付き21,780円・天井埋め込み29,700円）、2台目以降の割引、オプション、対象外の機種、キャンセル料、補償の条件を公式ページで確認して整理しました。",
  alternates: { canonical: "/guide/casy-cleaning/" },
};

const UPDATED = "2026年12月5日";

const faqs = [
  {
    q: "CaSyのエアコンクリーニングはいくらですか？",
    a: "CaSy公式の料金（税込・2026年12月5日確認）は、標準タイプ13,200円、お掃除ロボ付きタイプ21,780円、天井埋め込みタイプ29,700円です。いずれも2台目以降は1台あたり2,200円引きと案内されています。",
  },
  {
    q: "汚れがひどいと料金が上がりますか？",
    a: "CaSyのよくある質問では「汚れ具合によって料金が変わることはございません」と回答しています。ただし、室外機・防カビスプレーなどのオプションや、駐車場がない場合の駐車料金は別途かかります。",
  },
  {
    q: "キャンセル料はいつからかかりますか？",
    a: "サービス前々日の18時までのキャンセルは無料です。前々日の18時以降のキャンセルおよび日程変更は、利用金額の全額負担になります。開始予定時刻から30分連絡が取れない場合も全額負担のキャンセル扱いと記載されています（2026年12月5日確認）。",
  },
  {
    q: "依頼できないエアコンはありますか？",
    a: "店舗用・業務用・床置きタイプ・コーナーエアコン・ウィンドウタイプは対象外です。シャープのAirest（エアレスト）シリーズも対象外とされています。本体と天井・壁の間に10cm程度の隙間がない場合も作業できません。",
  },
  {
    q: "作業後に不具合が出た場合はどうなりますか？",
    a: "よくある質問では、作業日より7日以内に施工業者へ報告するよう案内しています。製造から9年以上経過しているエアコンは、サービスにおける不具合の補償対象外です。賠償はCaSyが加入する賠償責任保険の保険金額を限度とすると記載されています。",
  },
];

const prices = [
  { type: "標準タイプ", price: "13,200円", second: "11,000円", time: "約90分" },
  { type: "お掃除ロボ付きタイプ", price: "21,780円", second: "19,580円", time: "約120分" },
  { type: "天井埋め込みタイプ", price: "29,700円", second: "27,500円", time: "約150分" },
];

const options = [
  { name: "室外機", price: "5,500円" },
  { name: "富士通Xシリーズ・三菱FZシリーズ", price: "8,800円" },
  { name: "防カビスプレー", price: "2,200円" },
  { name: "防虫キャップ", price: "1,100円" },
];

const compare = [
  { name: "CaSy", normal: "13,200円", robot: "21,780円", note: "2台目以降は1台2,200円引き" },
  { name: "パルシステム", normal: "13,200円", robot: "23,100円", note: "組合員向け。2台は1台1,000円引き・3台以上は2,000円引き" },
  { name: "パナソニック（通常分解）", normal: "17,600円", robot: "22,000円", note: "メーカー直営のサービス" },
  { name: "ダスキン", normal: "15,400円", robot: "26,400円", note: "2台セット25,300円（お掃除機能なし）" },
];

// もしもアフィリエイト CaSy p_id=934（2026-12-23設置・MediaXAI 依頼）。ASP支給コードをそのまま描画する（改変禁止。https: の付与・<a>内の文言・計測画像への alt="" 追加（site-precheck の alt 検査対応・12/07 おそうじニコッとと同じ扱い）のみ変更）
const MOSHIMO_CASY_HTML =
  '<a href="https://af.moshimo.com/af/c/click?a_id=5984671&p_id=934&pc_id=1193&pl_id=12461" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>CaSy（カジー）の公式サイトで無料会員登録する</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984671&p_id=934&pc_id=1193&pl_id=12461" width="1" height="1" style="border:none;" loading="lazy" alt="">';

const moshimoBtnCls =
  "[&>a]:inline-flex [&>a]:items-center [&>a]:justify-center [&>a]:font-bold [&>a]:leading-[1.4] [&>a]:rounded-lg [&>a]:border [&>a]:border-[var(--color-cta)] [&>a]:bg-[var(--color-cta)] [&>a]:text-white [&>a]:px-8 [&>a]:py-3 [&>a:hover]:bg-[var(--color-cta-dark)] [&>a:hover]:border-[var(--color-cta-dark)] [&>img]:inline";

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function CasyCleaningPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/casy-cleaning/" },
          { name: "CaSy（カジー）のエアコンクリーニング料金", href: "/guide/casy-cleaning/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">クリーニングガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            CaSy（カジー）のエアコンクリーニング料金
            <br className="hidden md:block" />
            2台目割引・対象外の機種・キャンセル料の確認事項
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-05">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            CaSy（カジー）は家事代行サービスの事業者で、ハウスクリーニングのメニューとしてエアコンクリーニングを案内しています。料金は<strong className="font-semibold text-slate-900">標準タイプ13,200円、お掃除ロボ付きタイプ21,780円（税込）</strong>で、2台目以降は1台あたり2,200円引きです。
            当サイトでは{UPDATED}にCaSyの公式ページ（サービス案内・よくある質問・利用規約）を確認し、料金・オプション・対象外の機種・キャンセル料・補償の条件を整理しました。あわせて、同じ日に確認したパルシステム・パナソニック・ダスキンの公式料金と比較しています。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>標準13,200円・お掃除ロボ付き21,780円・天井埋め込み29,700円</li>
              <li>2台目以降は1台あたり2,200円引き</li>
              <li>汚れ具合による料金の変動はなし（公式FAQ）</li>
              <li>床置き・窓用・業務用・シャープAirestシリーズは対象外</li>
              <li>前々日18時以降のキャンセル・日程変更は全額負担</li>
              <li>支払いはクレジットカードのみ。提供エリアは離島・一部地域を除く全国</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">料金と作業時間の目安（1台・税込）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[600px]">
                <thead>
                  <tr>
                    <th className={th}>タイプ</th>
                    <th className={th}>通常料金</th>
                    <th className={th}>2台目以降（1台）</th>
                    <th className={th}>作業時間の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.type}>
                      <td className={`${td} font-semibold`}>{p.type}</td>
                      <td className={td}>{p.price}</td>
                      <td className={td}>{p.second}</td>
                      <td className={td}>{p.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：CaSy「エアコンクリーニング」・よくある質問（{UPDATED}確認）。2台目以降の金額は、公式の「2台目以降、2,200円引き」を当てはめた当サイトの計算です。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              標準タイプを2台依頼すると24,200円（13,200円＋11,000円）、3台では35,200円です（当サイトの計算）。公式の料金一覧ページでは「13,200円〜」のように「〜」付きで掲載されているため、オプションや駐車料金を含めた総額は予約時にご確認ください。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              お掃除ロボ付きタイプは、フィルターをロボットが掃除機がけする機能のあるエアコンを指し、公式ページでは「内部クリーン機能とは違います」と説明されています。前面パネルを開けてロボットやダストボックスが付いているかどうかで見分けられる、とも案内されています。お掃除機能の範囲は<Link href="/guide/auto-clean-function/" className="text-sky-700 underline">お掃除機能付きエアコンにクリーニングは必要か</Link>でご説明しています。
            </p>
          </section>

          <section id="option" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">オプション料金と追加でかかる費用</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[420px]">
                <thead>
                  <tr>
                    <th className={th}>オプション</th>
                    <th className={th}>料金（税込）</th>
                  </tr>
                </thead>
                <tbody>
                  {options.map((o) => (
                    <tr key={o.name}>
                      <td className={`${td} font-semibold`}>{o.name}</td>
                      <td className={td}>{o.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：CaSy「エアコンクリーニング」オプション料金（{UPDATED}確認）</p>
            <ul className="mt-4 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>オプションだけの依頼は受け付けていません</li>
              <li>「富士通Xシリーズ・三菱FZシリーズ」はオプション料金の欄に8,800円と記載されています。どの作業に対する料金かは公式ページに明記がないため、該当機種をお使いの場合は予約時にご確認ください</li>
              <li>埼玉県の一部地域では、防虫キャップの新規依頼が停止中と記載されています</li>
              <li>駐車場がない場合の駐車料金：東京23区内1,980円、その他の地域990円（税込）</li>
            </ul>
          </section>

          <section id="compare" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">パルシステム・パナソニック・ダスキンとの料金比較（壁掛け1台・税込）</h2>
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
              お掃除機能付きの壁掛けでは、4社のうちCaSyの21,780円が最も低い料金です。お掃除機能なしでは、CaSyとパルシステムが同じ13,200円です。2台以上を同じ日に依頼する場合は、2台目から1台2,200円引きになるCaSyの割引額が比較的大きくなります。
              ほかの事業者の料金は<Link href="/cost/cleaning-fee/" className="text-sky-700 underline">エアコンクリーニングの料金相場</Link>と<Link href="/guide/palsystem-cleaning/" className="text-sky-700 underline">パルシステムのエアコンクリーニング料金</Link>に掲載しています。
            </p>
          </section>

          <section id="notes" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼できないエアコンと申し込み前の確認事項</h2>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li><strong>対象外のタイプ</strong>：店舗用・業務用・床置きタイプ・コーナーエアコン・ウィンドウタイプ</li>
              <li><strong>対象外の機種</strong>：シャープのAirest（エアレスト）シリーズ</li>
              <li><strong>設置の条件</strong>：本体と天井・壁の間に10cm程度の隙間がない場合は作業不可。設置位置が3m以上の場合は、当日に作業員の判断で中止することがある</li>
              <li><strong>古い機種</strong>：製造から9年以上経過しているエアコンは、サービスにおける不具合の補償対象外</li>
              <li><strong>作業場所</strong>：ベランダまたは浴室を使用。エアコンの下には物を置かない</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              床置き・窓用のエアコンをお使いの場合は、<Link href="/guide/floor-standing-cleaning/" className="text-sky-700 underline">床置きエアコンのクリーニング</Link>・<Link href="/guide/window-aircon-cleaning/" className="text-sky-700 underline">窓用エアコンのクリーニング</Link>で対応している事業者をご確認いただけます。
            </p>
          </section>

          <section id="booking" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">予約の流れ・キャンセル料・補償</h2>
            <ol className="text-sm leading-7 text-slate-700 list-decimal pl-5 space-y-1">
              <li>無料の会員登録（メールアドレスと郵便番号）</li>
              <li>マイページから「ハウスクリーニングを依頼」を選んで申し込み</li>
              <li>日程調整の電話のあと、確定メールが届いた時点でサービス確定</li>
              <li>訪問の2日前に最終確認の電話</li>
            </ol>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              支払いはクレジットカードのみです。よくある質問では、ハウスクリーニングのスタッフ（キャスト）は選べないと回答しています。女性スタッフを希望する場合の事業者ごとの対応は<Link href="/guide/female-staff-cleaning/" className="text-sky-700 underline">エアコンクリーニングで女性スタッフを希望する方法</Link>にまとめています。土日・祝日の作業にも対応しており、空きがあれば翌日の案内も可能と記載されています。
              キャンセルは前々日の18時までなら無料で、それ以降のキャンセル・日程変更は利用金額の全額負担です。
            </p>
            <div className="mt-6 text-center">
              <div className={moshimoBtnCls} dangerouslySetInnerHTML={{ __html: MOSHIMO_CASY_HTML }} />
              <p className="mt-2 text-xs text-slate-500">申し込みは無料の会員登録から始まります。料金・提供エリアは公式サイトでご確認ください。</p>
              <p className="mt-1 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              作業後の不具合は、作業日より7日以内に施工業者へ報告するよう案内されています。経年劣化による洗浄中の破損や洗浄後の作動不良は補償できない場合があるとされ、賠償はCaSyが加入する賠償責任保険の保険金額が限度です。保険会社名と補償の上限額は公式ページでは確認できませんでした。
              作業後の確認の進め方は<Link href="/guide/cleaning-failure/" className="text-sky-700 underline">エアコンクリーニングの失敗を防ぐには</Link>で、見積もり時の確認事項は<Link href="/guide/cleaning-estimate/" className="text-sky-700 underline">エアコンクリーニングの見積もりで確認すること</Link>でご説明しています。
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
              <li>CaSy「エアコンクリーニング」https://casy.co.jp/service/housecleaning/air-conditioner</li>
              <li>CaSy「料金」https://casy.co.jp/price</li>
              <li>CaSy「よくある質問」https://casy.co.jp/faq</li>
              <li>CaSy「ハウスクリーニング 提供エリア」https://casy.co.jp/area/housecleaning</li>
              <li>CaSy「安心・安全への取り組み」https://casy.co.jp/for_safety</li>
              <li>CaSy「利用規約・特定商取引法に基づく表記」https://casy.co.jp/terms（販売事業者：株式会社CaSy）</li>
              <li>パルシステム「エアコンクリーニング」https://www.pal-system.co.jp/house-and-life/aircon-cleaning/</li>
              <li>パナソニック「エアコンクリーニング」https://panasonic.jp/membership/cleaning/aircon.html</li>
              <li>ダスキン「エアコンクリーニング（壁掛けタイプ）」https://www.duskin.jp/servicemaster/spot/sm000010/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニングの料金相場" },
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/guide/palsystem-cleaning/", label: "パルシステムのエアコンクリーニング料金" },
                { href: "/guide/panasonic-cleaning/", label: "パナソニックのエアコンクリーニング料金" },
                { href: "/guide/duskin-vs-osoujihonpo/", label: "ダスキンとおそうじ本舗の比較" },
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
