import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンのポコポコ音の原因と止め方｜メーカー7社の公式説明と逆流防止弁【2026年12月確認】",
  description:
    "エアコンのポコポコ音の原因と止め方を、ダイキン・日立・三菱電機・シャープ・東芝・ゼネラルなど7社の公式情報で確認しました。換気扇を止める・窓を開ける・ホースの向きを変える対処と、逆流防止弁（三菱電機 MAC-852GB 1,320円ほか）を掲載しています。",
  alternates: { canonical: "/guide/pokopoko-noise/" },
};

const UPDATED = "2026年12月30日";

const faqs = [
  {
    q: "エアコンのポコポコ音は故障ですか？",
    a: "メーカー各社は故障ではないと説明しています。三菱電機・シャープ・東芝・ゼネラルは、いずれもポコポコ音について「故障ではありません」と記載しています（2026年12月30日確認）。ダイキンは「お手入れや使い方で改善できる音」に分類しています。ドレンホース（結露水の排水ホース）から外の空気が入り込み、ホース内の水を通るときに出る音とされています。",
  },
  {
    q: "ポコポコ音を今すぐ止める方法はありますか？",
    a: "換気扇を止める、窓を少し開ける、給気口を開けるといった方法があります。日立は、換気扇を止めると室内と室外の気圧差が解消されて音が止まる場合があり、窓を開けて空気の通り道を確保することでも音が止まる場合があると説明しています（2026年12月30日確認）。",
  },
  {
    q: "エアコンを使っていないときにもポコポコ音がするのはなぜですか？",
    a: "日立は、エアコンを運転していないときでも、排水ホースの経路に逆勾配があってホース内に結露水が残っていると音が出やすくなると説明しています。また、風が強い日や台風のときなど、排水ホースから空気が入り込みやすいときにも音がすることがあるとしています（2026年12月30日確認）。",
  },
  {
    q: "逆流防止弁はどこで購入できますか？",
    a: "三菱電機は別売部品「ドレンエア逆流防止部品」（MAC-852GB・希望小売価格1,320円・税込）を用意しており、取付けは購入した販売店へ相談するよう案内しています。シャープはホームセンターなどで販売されているとしています。日立は他社製品として因幡電機産業の「音止ちゃん（DHB-1416）」を推奨しています（いずれも2026年12月30日確認）。",
  },
];

const makers = [
  { maker: "ダイキン", cause: "気密性の高い部屋で換気扇を使用すると、ドレンホースから屋外の空気が入り、結露水がスムーズに流れなくなる。強い風がホースの先から逆流したときにも発生", fix: "換気口や窓を開ける／換気扇を止める／ホースの先端の向きを変える／別売品「ドレンホース用逆止弁」。取付けは販売店へ。改善しない場合は点検を依頼", src: "公式FAQ「室内機から変わった音がする」" },
  { maker: "日立", cause: "気密性の高い集合住宅などで冷房・除湿運転をすると、排水ホースの結露水がスムーズに流れなくなる。風が強い日・台風のとき、ホースに逆勾配があって水が残っているときにも出やすい", fix: "換気扇を止める／窓を少し開ける／逆止弁（逆流防止弁）を付ける。推奨品は因幡電機産業「音止ちゃん」DHB-1416（他社製品）。購入・取付けは販売店や施工業者に相談", src: "公式FAQ「エアコンの室内機から『ポコポコ』という音が出ます。」" },
  { maker: "三菱電機", cause: "換気扇の使用時に、ドレンホースから室外の空気を吸い込み、ホース内の水を通過して出てくる音。ホースに当たる風が強いときにも発生", fix: "給気口を開ける／ホースの先端を風が当たらない方向へ向ける／別売部品 MAC-852GB（1,320円・税込・全シリーズ）。取付けは購入した販売店へ", src: "公式FAQ No.723・霧ヶ峰 別売部品ページ" },
  { maker: "シャープ", cause: "気密性の高い部屋などで換気扇を使うときや、屋外で強い風が吹いているときに、ドレンホースから外気が吸引される音", fix: "エアコン用逆流防止弁を取り付けると改善することがある（ホームセンターなどで販売）", src: "取扱説明書（AC-N22ATC ほか）" },
  { maker: "東芝", cause: "換気扇の使用や屋外の強風などで室内外の気圧のバランスがくずれ、室外の空気がドレンホースに入って鳴る音", fix: "給気口を開ける・給気口のフィルターを手入れする／換気扇を止める／窓を開ける／別売品のルームエアコン用逆止弁", src: "公式FAQ ID 642・2672" },
  { maker: "ゼネラル", cause: "高層住宅や高気密住宅などで換気扇を使用したときや、外に強い風が吹いているときに、ドレンホース内に空気が流れる音", fix: "対応部品（別売品）を用意。同社コールセンターに相談", src: "取扱説明書（AS-ZN253N ほか）" },
  { maker: "アイリスオーヤマ", cause: "室内機の排水が逆流することで発生", fix: "逆止弁（消音バルブ）で改善できる。購入は施工会社へ問い合わせ", src: "公式FAQ「エアコンに関するよくあるお問い合わせ」（2026年12月7日確認）" },
];

export default function PokopokoNoisePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/pokopoko-noise/" },
          { name: "エアコンのポコポコ音の原因と止め方", href: "/guide/pokopoko-noise/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンのポコポコ音の原因と止め方：
            <br className="hidden md:block" />
            メーカー7社の公式説明で確認
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-30">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンの室内機から聞こえる「ポコポコ」「ボコボコ」という音は、
            <strong className="font-semibold text-slate-900">ドレンホース（結露水の排水ホース）から外の空気が入り込み、ホース内の水を通るときに出る音</strong>です。
            当サイトが確認したメーカー7社の公式情報では、故障ではない音、またはお手入れや使い方で改善できる音とされています。
            本記事では、各社の説明を一覧にし、その場でできる止め方と、逆流防止弁による対策をご説明します。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">ポコポコ音についての公式情報の要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>原因：<strong>ドレンホースからの外気の流入</strong>（6社とも同じ趣旨。アイリスオーヤマは室内機の排水の逆流と説明）</li>
              <li>起こりやすい条件：<strong>換気扇の使用中・気密性の高い住宅・風が強い日</strong></li>
              <li>その場でできる対処：<strong>換気扇を止める・窓や給気口を開ける・ホースの先端を風の当たらない向きにする</strong></li>
              <li>根本的な対策：<strong>ドレンホースに逆流防止弁を付ける</strong>（三菱電機の純正部品は1,320円・税込）</li>
              <li>依頼した場合の費用：三菱電機の公式の目安は、<strong>ポコポコ異音の出張修理で8,800〜13,200円</strong>（税込・清掃、調整、部品追加）</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="makers" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー7社のポコポコ音の説明と対処</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              各社の公式FAQ・取扱説明書の記載を、原因と対処に分けて当サイトで整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">原因・起こりやすい条件</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">対処・部品</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">資料</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((r) => (
                    <tr key={r.maker}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.maker}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.cause}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.fix}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 align-top text-xs">{r.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">※{UPDATED}確認。アイリスオーヤマのみ2026年12月7日の確認です。パナソニックは公式の記載を確認できなかったため、掲載していません。</p>
          </section>

          <section id="howto" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ポコポコ音を止める手順</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              メーカーの説明をもとに、費用のかからない順に並べました。
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>換気扇を止める</strong>：日立は、換気扇を止めると室内と室外の気圧差が解消され、空気が排水ホース内を通らなくなるため、音が止まる場合があると説明しています</li>
              <li><strong>窓を少し開ける・給気口を開ける</strong>：空気の通り道を別に確保すると、排水ホースに空気が入り込みにくくなります（日立・三菱電機）</li>
              <li><strong>ドレンホースの先端の向きを変える</strong>：三菱電機は、ホースの先端を風が当たらない方向へ向けるよう案内しています。向きを変えるときは、先端を水たまりに浸けたり、持ち上げたりしないようご注意ください</li>
              <li><strong>逆流防止弁を付ける</strong>：上の方法で改善しない場合や、換気扇を止められない場合の対策です。メーカーは購入・取付けを販売店や施工業者に相談するよう案内しています</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              逆流防止弁はホースの先端の排水をさまたげない形で取り付ける必要があります。ドレンホースの先端の詰まりや虫の侵入への対策は<Link href="/guide/insect-cap/" className="text-sky-700 underline">エアコンの防虫キャップは必要か</Link>に掲載しています。
            </p>
          </section>

          <section id="other" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">ポコポコ音と間違えやすい音</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              日立は、水が流れるように聞こえる別の音として「シュルシュル」「シャー」「ボコボコ」「プシュー」を挙げ、パイプの中を冷媒が流れるときや、冷媒の流れを切り換える弁が動くときの音と説明しています。
              こちらも故障ではないとされています。
            </p>
            <p className="text-sm leading-7 text-slate-700">
              一方、「ガガガ」「カラカラ」のように物が当たるような音や、運転不良・水漏れをともなう音は点検が必要な場合があります。音の種類別の原因は<Link href="/guide/noise/" className="text-sky-700 underline">エアコンの異音の原因と対処</Link>に掲載しています。
              水漏れをともなう場合は<Link href="/guide/water-leak/" className="text-sky-700 underline">エアコンの水漏れ</Link>もご確認ください。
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
              <li>ダイキン よくあるご質問「室内機から変わった音がする（ルームエアコン）」https://www.daikincc.com/faq/customer/web/knowledge3009.html</li>
              <li>東芝 よくあるご質問 ID 642・2672 https://faq-toshiba-lifestyle.dga.jp/answer.html?id=642</li>
              <li>日立 よくあるご質問「エアコンの室内機から『ポコポコ』という音が出ます。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/a08.html</li>
              <li>日立 よくあるご質問「室内機の音の原因を知りたいです。」https://www.kadenova.global/ja-jp/hitachi/support/ra/q_a/post-65.html</li>
              <li>三菱電機 よくあるご質問 No.723 https://faq01.mitsubishielectric.co.jp/faq/show/723?site_domain=default</li>
              <li>三菱電機 霧ヶ峰 別売部品 https://www.mitsubishielectric.co.jp/home/kirigamine/product/parts/index.html</li>
              <li>シャープ ルームエアコン 取扱説明書（AC-N22ATC ほか）https://jp.sharp/support/air_con/doc/acn22_63atc_mn.pdf</li>
              <li>ゼネラル（旧 富士通ゼネラル）ルームエアコン 取扱説明書（AS-ZN253N ほか）https://fujitsu-general.com/datafiles/W9322864420-0301_OM_Ja_AS-ZN253N-W.pdf</li>
              <li>アイリスオーヤマ エアコンに関するよくあるお問い合わせ（2026年12月7日確認）https://www.irisohyama.co.jp/support/faq/detail.php?ID=6790</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/noise/", label: "エアコンの異音の原因と対処" },
                { href: "/guide/insect-cap/", label: "エアコンの防虫キャップは必要か" },
                { href: "/guide/water-leak/", label: "エアコンの水漏れ" },
                { href: "/guide/outdoor-unit-water/", label: "エアコンの室外機から水が出る原因" },
                { href: "/guide/test-run/", label: "エアコンの試運転のやり方" },
                { href: "/guide/parts-names/", label: "エアコンの部品の名称と役割" },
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
