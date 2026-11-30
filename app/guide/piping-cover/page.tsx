import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの配管カバー（化粧カバー）は必要か｜テープ巻きとの違い・料金・再利用の費用を公式資料で確認【2026年11月確認】",
  description:
    "エアコンの配管カバー（化粧カバー）について、因幡電工・ダイキン・日立などの公式資料を確認しました。標準工事はテープ巻きで、カバーは追加工事です。室外2mで8,800円（税込）などの公式料金と、移設時の再利用料金、テープ巻きとの違いを掲載しています。",
  alternates: { canonical: "/guide/piping-cover/" },
};

const UPDATED = "2026年11月30日";

const faqs = [
  {
    q: "エアコンの配管カバーは必要ですか？",
    a: "取り付けは必須ではありません。ダイキンは、標準工事では配管類を配管テープでまとめ、外観を美しく仕上げたい場合に樹脂製の化粧カバーを取り付けられると説明しています。カバーメーカーの因幡電工は「コスト重視なら『テープ巻き施工』、エアコン能力と外観を重視するなら『配管化粧カバー』」としています（2026年11月30日確認）。",
  },
  {
    q: "配管カバーを付けないとどうなりますか？",
    a: "因幡電工は、テープ巻き施工について「紫外線の影響による経年劣化で、比較的短期間でテープおよび保温材が損傷し銅管が露出する」ことがあり、エアコン効率の低下も懸念されると説明しています。日立の据付説明書も、テープを巻かないと断熱材が早く劣化するとしています（2026年11月30日確認）。テープの傷みが目立つ場合は、巻き直しやカバーの取り付けをご検討ください。",
  },
  {
    q: "配管カバーの取り付け費用はいくらですか？",
    a: "日立の家電品公式通販の追加工事料金表（2025年8月1日付）では、室外の配管カバー2m（ダクト・端末カバー・ウオールカバー含む）が8,800円（税込）、延長1mごとに3,850円、コーナー部材の追加1個1,650円、室内は曲がり2か所までで11,000円〜（概算）です（2026年11月30日確認）。家電量販店4社の料金はエアコン取り付け費用のページに掲載しています。",
  },
  {
    q: "エアコンを移設・交換するとき、配管カバーは再利用できますか？",
    a: "再利用できる場合がありますが、料金がかかります。日立の家電品公式通販では再利用料金（概算）を室内3,300円・室外（2m以下）2,200円（税込）としています。エクスプライスは、容量を大きくして配管が太くなる場合などは既存のカバーに収まらず、新規の配管カバー工事になることがあると案内しています（2026年11月30日確認）。",
  },
  {
    q: "配管カバーの色は選べますか？",
    a: "因幡電工の室外用スリムダクトSDは、ホワイト・アイボリー・グレー・ブラウン・ブラックの5色です。室内用のスリムダクトMDはネオホワイトです。エディオンは室内化粧カバーをホワイトのみとしています（2026年11月30日確認）。取り扱う色は工事業者により異なるため、見積もり時にご確認ください。",
  },
];

const priceRows = [
  {
    src: "日立の家電品 公式通販（追加工事料金表 2025年8月1日付）",
    outdoor: "2m 8,800円（ダクト・端末カバー・ウオールカバー含む）／延長1mごと3,850円／コーナー部材1個1,650円",
    indoor: "曲がり2か所まで 11,000円〜（概算）",
    reuse: "室内3,300円・室外（2m以下）2,200円（概算）",
  },
  {
    src: "エクスプライス（設置日当日の現地払い・参考価格）",
    outdoor: "基本セット8,800円（77サイズまで2m以内・曲がりパーツ1個まで）／2m超は1mごと3,300円／追加部材1個2,200円",
    indoor: "基本セット8,800円（85サイズまで1m・曲がりパーツ1個まで）／1m超は1mごと3,300円",
    reuse: "室外2,200円・室内4,400円",
  },
  {
    src: "くらしのマーケット出店者1社（入れ替え工事専門店）のオプション",
    outdoor: "6,600円／台",
    indoor: "11,000円／台",
    reuse: "記載なし",
  },
];

export default function PipingCoverPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/piping-cover/" },
          { name: "エアコンの配管カバー（化粧カバー）", href: "/guide/piping-cover/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの配管カバー（化粧カバー）は必要か
            <br className="hidden md:block" />
            テープ巻きとの違い・料金・再利用の費用
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-11-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの配管カバー（化粧カバー）は<strong className="font-semibold text-slate-900">必須ではなく、標準工事のテープ巻きに追加して付ける工事</strong>です。
            外観を整えるほか、紫外線や雨から配管の断熱材を守る役割があると、カバーメーカーや家電量販店が説明しています。
            本記事では、当サイトが{UPDATED}に因幡電工・ダイキン・日立などの公式資料で確認した結果をもとに、テープ巻きとの違い、料金、移設時の再利用の費用をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">配管カバーについての確認結果（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>標準工事：<strong>配管テープでまとめる仕上げ</strong>。カバーは追加工事（ダイキン）</li>
              <li>カバーの役割：<strong>外観と、雨・紫外線からの配管の保護</strong>（因幡電工・エディオン）</li>
              <li>料金の例：<strong>室外2m 8,800円・室内11,000円〜（税込）</strong>（日立の家電品公式通販）</li>
              <li>移設時の再利用：<strong>室外2,200円〜・室内3,300円〜（税込）</strong>。配管が太くなると収まらない場合がある</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="need" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">配管カバーが必要かどうか：テープ巻きとの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              ダイキンは、標準工事では「配管類を配管テープでまとめます」とし、「外観を美しく仕上げたいという場合は、樹脂製の『化粧カバー』を取り付けてスッキリと見せることが可能です」と説明しています。
              配管カバーを付けないことが不具合になるわけではありません。違いは、配管の保護の持ちと外観です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">項目</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">テープ巻き（標準工事）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">配管カバー（追加工事）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">費用</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">標準工事に含まれる</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">追加料金（室外2mで6,600円〜8,800円の例）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">劣化</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">紫外線で比較的短期間にテープと保温材が損傷し、銅管が露出することがある（因幡電工）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">耐候性のある樹脂製で、雨や紫外線から配管を保護する（因幡電工）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">エアコンへの影響</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">テープが損傷して配管が露出すると、エアコン能力の低下をきたすことがある（因幡電工）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">—</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">外観</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">配管の形がそのまま見える</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">壁に沿って直線的に収まる。色を選べる製品もある</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}確認。因幡電工の記載はカバーの製造元としての説明です。断熱材の劣化が結露につながるとするエアコンメーカーの公式記載は、当サイトでは確認できていません。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              日立の据付説明書は、配管の表面に「エアコン据付用テープを巻くことをおすすめします。テープを巻かないと、断熱材が早く劣化してしまいます」と記載しています。
              因幡電工は選び方を「コスト重視なら『テープ巻き施工』、エアコン能力と外観を重視するなら『配管化粧カバー』」とまとめています。日当たりや雨の当たる壁面に配管が長く出る場合は、カバーをご検討いただく価値があります。
            </p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">配管カバーの料金：公式の料金表の比較</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              公式サイトで料金を確認できた工事の窓口を、同じ項目でそろえました（税込）。ケーズデンキ・ヨドバシカメラ・ビックカメラなど家電量販店の料金は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用</Link>に掲載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[720px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">窓口</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">室外</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">室内</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">既存カバーの再利用</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((r) => (
                    <tr key={r.src}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold leading-6 align-top text-xs">{r.src}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.outdoor}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.indoor}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.reuse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※{UPDATED}に各社の公式サイトで確認。くらしのマーケットの料金は出店者1社の料金で、出店者により異なります。現地の状況により料金が変わる場合があります。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダイキンは「直線部分は2ｍの商品が一般的で、カバーが曲がる部分には別部材が必要となり、使用部品数分の費用が発生します」と説明しています。料金表の多くが「2mまで」「曲がりパーツ1個まで」を基本としているのはこのためです。壁の角を回る・配管が長いといった場合は、部材の数と延長の長さで金額が変わるため、見積もり時に配管ルートをご確認ください。
            </p>
          </section>

          <section id="parts" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">配管カバーの種類と部材</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">配管カバーの主な製造元である因幡電工の製品は、次のように分かれています。</p>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>室外用</strong>：スリムダクトSD（SD-66・77は家庭用、SD-100は家庭・業務用、SD-140は業務用。ホワイト・アイボリー・グレー・ブラウン・ブラックの5色）と、家庭用ルームエアコンの配管サイズに特化したスリムダクトLD</li>
              <li><strong>室内用</strong>：スリムダクトMD（ネオホワイト）</li>
              <li><strong>主な部材</strong>：ダクト本体、壁の貫通部を覆うウォールコーナー（後付用もあり）、平面・立面のコーナー（90°・45°）、自在コーナー、エルボ、ジョイント、端末カバーなど</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              パナソニックも屋外・室内兼用の「スッキリダクト」と室内専用の「Rシリーズ」を製造しています。エディオンは室内化粧カバーをホワイトのみとしています。
            </p>
          </section>

          <section id="reuse" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">移設・買い替えのときの配管カバー</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>再利用の料金</strong>：日立の家電品公式通販は室内3,300円・室外（2m以下）2,200円（概算）、エクスプライスは室外2,200円・室内4,400円です。日立は「状況により再利用できない場合があります」としています</li>
              <li><strong>収まらない場合</strong>：エクスプライスは、換気・加湿ホース付きのエアコンや、4.0kWから7.1kWなどに容量を大きくして配管が太くなる場合には、既存の配管カバーに収まらず新規の配管カバー工事になることがあると案内しています</li>
              <li><strong>外壁と一緒に塗装されている場合</strong>：くらしのマーケットの出店者は、外す際にカバーが割れたり塗装が欠けたりするおそれがあると案内しています</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              買い替えの際は、既存のカバーを再利用できるかを見積もり時にご確認ください。取り付け工事の注意点は<Link href="/guide/installation-trouble/" className="text-sky-700 underline">取り付け工事のトラブルの対処</Link>に、通販で購入する場合は<Link href="/guide/online-purchase-installation/" className="text-sky-700 underline">通販で買う場合の取り付け工事</Link>に掲載しています。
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
              <li>因幡電工 INABA note vol.11 https://www.inaba-denko.com/ja/inaba_note/detail/23</li>
              <li>因幡電工 スリムダクトSD https://www.inaba-denko.com/ja/product/category/detail/600000</li>
              <li>ダイキン エアコンの取り付け工事について https://www.ac.daikin.co.jp/customercenter/useful/article/22</li>
              <li>日立 据付説明書（RAS-AJ22L）https://kadenfan.hitachi.co.jp/support/raj/item/docs/ras_aj22l_b_sue.pdf</li>
              <li>日立の家電品 公式通販 追加工事料金表 https://store.kadenfan.hitachi.co.jp/pdf/tsuikakouji.pdf</li>
              <li>エディオン エアコン取付工事 https://www.edion.com/ito/contents/special/lp/airconlp/installation.html</li>
              <li>エクスプライス エアコン追加工事料金 https://www.xprice.co.jp/c.php?id=338</li>
              <li>くらしのマーケット 出店者「入れ替え工事専門店」https://curama.jp/aircon-install/SER079646739/</li>
              <li>パナソニック エアコン配管関連部材 https://www2.panasonic.biz/ls/densetsu/haikan/aircon_acc/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用" },
                { href: "/guide/installation-trouble/", label: "取り付け工事のトラブルの対処" },
                { href: "/guide/online-purchase-installation/", label: "通販で買う場合の取り付け工事" },
                { href: "/guide/parts-names/", label: "エアコンの部品の名称と役割" },
                { href: "/symptom/water-leak/", label: "エアコンの水漏れの原因" },
                { href: "/cost/replace-vs-repair/", label: "修理と買い替えの比較" },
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
