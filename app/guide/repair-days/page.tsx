import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコン修理は何日かかる？メーカーは最短翌日・依頼先別の訪問日の決まり方【2026年12月確認】",
  description:
    "エアコン修理の訪問日は、シャープが「最短翌日から指定可能」、即日対応の業者が「最短当日」と案内しています。メーカーの訪問時間の決まり方、部品の手配で再訪問になる場合、暖房が止まったときに早く直すための手順を、公式サイトで確認して掲載しています。",
  alternates: { canonical: "/guide/repair-days/" },
};

const UPDATED = "2026年12月31日";

const faqs = [
  {
    q: "エアコン修理は依頼から何日で来てもらえますか？",
    a: "訪問日は依頼先の空き状況によって決まり、7〜8月の繁忙期は混み合います。シャープは「サービス拠点の空き状況により、最短翌日からご指定いただけます」と案内しています（2026年12月31日確認）。ダイキンは「訪問日がお申し込み当日の場合」の連絡方法を案内しています（2026年10月26日確認）。標準的な日数を公表しているメーカーは、当サイトでは確認できていません。正確な日程は、受付時に必ずご確認ください。",
  },
  {
    q: "メーカー修理は日数がかかりますか？",
    a: "一概に日数がかかるとはいえませんが、メーカーの出張修理は受付、訪問日の調整、訪問、（部品取り寄せの場合）再訪問という流れのため、部品交換を伴う場合は2回の訪問が必要となり、日数が延びやすくなります。ダイキン・パナソニックはいずれも訪問までの日数の目安を公式に掲載していません。ダイキンはWeb受付で「お電話で受付時と同じ最短日を選択可能」としています（2026年10月26日確認）。受付時に「最短の訪問日」と「部品の在庫の有無」をご確認ください。",
  },
  {
    q: "メーカーの修理は、訪問する時間を指定できますか？",
    a: "シャープは、Web修理申し込みでは時間帯を指定できず、訪問当日の朝10時までに担当者が訪問予定時間を連絡すると案内しています。ゼネラル（富士通ゼネラル）は修理規約で、出張修理の訪問を午前9時から午後6時までとし、時間外の希望は相談に応じるとしています（いずれも2026年12月31日確認）。",
  },
  {
    q: "部品がない場合、修理は1回で終わりますか？",
    a: "1回で終わらない場合があります。シャープは、想定される部品を持参するものの、別途部品の手配が必要になった場合は、後日の再訪問や製品の預かりになることがあると案内しています。部品の保有期間が過ぎていて手配できない場合は修理ができず、その場合も出張診断料がかかります（2026年12月31日確認）。",
  },
  {
    q: "当日中に修理したい場合はどうすればよいですか？",
    a: "即日対応を掲げる修理業者に、朝の早い時間帯に連絡する方法が有効です。24時間受付の業者であれば、早朝でも予約枠を確保できる可能性があります。その際は、①症状を具体的に伝える、②出張費・見積もりの有無を確認する、③総額を書面で確認する、の3点を守ることで、高額請求のトラブルを避けやすくなります。当サイトの即日対応ランキングでは、受付時間と料金を比較できます。",
  },
  {
    q: "冬に暖房が使えなくなりました。修理を待つ間はどうすればよいですか？",
    a: "まず霜取り運転による一時停止ではないかを確認します。故障の場合は、ほかの暖房器具を使い、石油・ガスの暖房器具では換気を行ってください。暖房が効かないときの見分け方は、当サイトの「暖房が効かない原因」のページに掲載しています。焦げ臭い場合やブレーカーが落ちる場合は、エアコンの使用を中止してください。",
  },
  {
    q: "修理を待つ間の暑さ対策を教えてください。",
    a: "扇風機・サーキュレーターの使用、遮光カーテンによる日射の遮断、日中に図書館や商業施設など冷房のある場所で過ごす、保冷剤や冷感タオルを使用する、といった応急的な対策があります。特に高齢者・乳幼児・ペットのいるご家庭は熱中症のリスクが高いため、涼しい場所への一時的な移動を優先してください。",
  },
  {
    q: "訪問の予約を取りやすいのは何月ですか？",
    a: "需要が少ない春（3〜5月）と秋（10〜11月）は、予約を取りやすい時期です。冷房シーズン前の5〜6月に試運転を行い、不調を早めに把握しておくことで、混雑する前に余裕をもって修理を依頼できます。月別の混雑傾向は、繁忙期カレンダーで詳しくご説明しています。",
  },
];

export default function RepairDaysPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/repair-days/" },
          { name: "エアコン修理は何日かかる？", href: "/guide/repair-days/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">日数ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコン修理は何日かかる？
            <br className="hidden md:block" />
            依頼先別の訪問日の決まり方と、早く直すための手順
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-31">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコン修理の訪問は、<strong className="font-semibold text-slate-900">シャープが最短翌日、即日対応を掲げる業者が最短当日</strong>と案内しています。実際の日程は、依頼先の空き状況と部品の有無で決まります。
            本記事では、依頼先別の訪問日の決まり方と、待ち日数をできるだけ短くするための手順をご説明します。
            標準的な日数を公式に明記しているメーカーは確認できていないため、公式の記載と一般的な傾向を区別して掲載しています（{UPDATED}確認。確認日が異なるものは個別に記載）。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-800 mb-1">冬は暖房の故障に気づきやすい時期です</p>
            <p className="text-sm leading-7 text-slate-700">
              真夏に比べると日程は取りやすい傾向がありますが、寒波の直後は暖房の不調が増えます。年末年始のメーカー各社の受付時間と月別の混雑傾向は、<Link href="/guide/busy-season/" className="text-sky-700 underline underline-offset-4 font-semibold">年末年始の受付と繁忙期カレンダー</Link>でご確認いただけます。
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="table" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">依頼先別の日数目安</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-2 py-2 w-[22%]">依頼先</th>
                    <th className="border border-slate-300 bg-slate-100 px-2 py-2 w-[26%]">訪問までの目安</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">根拠・注意点</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-2 py-2 font-semibold align-top">メーカー出張修理</td>
                    <td className="border border-slate-300 px-2 py-2 align-top">最短翌日（シャープ）。ほかは公式の目安なし</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">
                      シャープは「最短翌日から指定可能（拠点の空き状況による）」と公式に記載しています（{UPDATED}確認）。ダイキンは申込み当日の訪問の場合の連絡方法を案内しており、Web受付でも電話受付と同じ最短日を選べます。ダイキン・パナソニックは訪問日数の目安を掲載していません（2社は2026年10月26日確認）。部品の取り寄せがある場合は、再訪問により日数が延びます
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-2 py-2 font-semibold align-top">量販店（購入店）経由</td>
                    <td className="border border-slate-300 px-2 py-2 align-top">公式の目安なし（ヤマダデンキの例。申込後に訪問日の連絡）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">
                      ヤマダデンキは、申込後にメール、電話の順で訪問日が連絡される流れです（日数の公式の目安は掲載されていません）。保証が適用される場合は、費用面での利点が大きくなります
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-2 py-2 font-semibold align-top">即日対応の修理業者</td>
                    <td className="border border-slate-300 px-2 py-2 align-top">最短当日〜翌日</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">
                      「最短5分」「1時間以内に現場へ向かう」などを掲げる業者があります（予定・距離・繁忙期により変動。{UPDATED}確認）。有償での対応となるため、作業前に総額を書面で確認してください
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※日数はその年の天候・地域・症状で大きく変動します。表の「目安」は公式記載と一般的傾向にもとづくもので、保証されるものではありません。
            </p>
          </section>

          <section id="maker-visit" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカーの訪問日と訪問時間の決まり方</h2>
            <p className="leading-8 text-slate-700 mb-4">
              申し込みから訪問までの流れを公式サイトに詳しく載せているシャープと、修理規約に訪問時間の定めがあるゼネラル（富士通ゼネラル）の例です（{UPDATED}確認）。
            </p>
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900 mb-2">シャープ</h3>
                <ul className="space-y-1 text-sm leading-7 text-slate-700">
                  <li>・訪問日：Web修理申し込みでは、空き状況を見ながら最短翌日から指定（一部地域を除く）。販売店を通した場合は、原則としてシャープから日程調整の連絡</li>
                  <li>・訪問時間：Webでは時間帯を指定できない。当日の朝10時までに担当者が予定時間を連絡</li>
                  <li>・電話：「現在、電話がつながりにくくなっております」と告知し、24時間受付のWeb修理申し込みを案内。午前9時〜11時（特に月曜日など）は電話が集中</li>
                  <li>・再訪問：想定部品は持参するが、別の部品の手配が必要な場合は後日の再訪問や預かりになることがある</li>
                </ul>
                <p className="mt-2 text-xs text-slate-500">出典：<a href="https://jp.sharp/support/repair.html" target="_blank" rel="noopener noreferrer" className="text-sky-600 underline underline-offset-2">シャープ「修理のご相談」</a>・<a href="https://jp.sharp/support/rp_4649.html" target="_blank" rel="noopener noreferrer" className="text-sky-600 underline underline-offset-2">電話相談窓口のご案内</a></p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900 mb-2">ゼネラル（富士通ゼネラル）</h3>
                <ul className="space-y-1 text-sm leading-7 text-slate-700">
                  <li>・訪問時間：午前9時〜午後6時。時間外の希望は相談に応じるが、状況により時間が変わることがある</li>
                  <li>・再訪問：申告した内容の誤りや、作業場所の準備不足で修理できない場合は再訪問となり、追加の出張費を請求されることがある</li>
                  <li>・受付：電話は年中無休（平日9〜19時、土日祝・年末年始などの休業日は9〜18時）</li>
                </ul>
                <p className="mt-2 text-xs text-slate-500">出典：<a href="https://www.generalww.com/jp/support/repair/policy.html" target="_blank" rel="noopener noreferrer" className="text-sky-600 underline underline-offset-2">ゼネラル「修理規約」第14条</a>・<a href="https://www.generalww.com/jp/support/repair/personal.html" target="_blank" rel="noopener noreferrer" className="text-sky-600 underline underline-offset-2">修理受付（個人のお客様）</a></p>
              </div>
            </div>
            <p className="mt-4 leading-8 text-slate-700">
              訪問を1回で終えるには、申し込みの際に<strong className="font-semibold">型番・エラーコード・症状</strong>を正確に伝え、室内機の下と室外機の周りを片付けておくことが有効です。エラーコードの調べ方は<Link href="/symptom/" className="text-sky-600 underline underline-offset-2 font-semibold">症状から探す</Link>をご覧ください。
            </p>
          </section>

          <section id="why" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">夏季に待ち日数が延びる理由</h2>
            <div className="space-y-4 leading-8 text-slate-700">
              <p>
                夏の待ち日数が延びるのは、<strong className="font-semibold">猛暑日の直後に依頼が集中する</strong>のに対し、
                訪問できる技術者の数は急に増やせないためです。さらにメーカー修理は
                <strong className="font-semibold">「診断→部品取り寄せ→再訪問」で2回の訪問が必要になるケース</strong>があり、
                部品の在庫がない場合は1回の訪問では完了しません。
              </p>
              <p>
                月別の混雑傾向は<Link href="/guide/busy-season/" className="text-sky-600 underline underline-offset-2 font-semibold">繁忙期カレンダー</Link>で詳しくご説明していますが、
                <strong className="font-semibold">7〜8月が混雑のピークであり、5〜6月までに点検しておくことをおすすめします</strong>。
              </p>
            </div>
          </section>

          <section id="today" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">当日中に修理したい場合の3つの手順</h2>
            <ol className="space-y-4">
              {[
                ["朝の早い時間帯に複数の窓口へ連絡する", "当日の訪問枠は、予約が埋まる前の早い時間帯ほど確保しやすくなります。24時間受付の業者であれば、早朝でも連絡できます。1社に限定せず複数の業者へ同時に相談することで、早く対応できる業者が見つかりやすくなります。"],
                ["症状・機種・設置状況を具体的に伝える", "「冷えない」「水が漏れる」「エラーコード表示」などの症状と、メーカー名・おおよその年式・室外機の設置場所（ベランダ／高所）を伝えることで、対応の可否と概算費用の回答が早くなります。"],
                ["総額の見積もりを書面で確認してから依頼する", "国民生活センターは2026年6月、ネット広告で「安い」「即日」を掲げる業者との修理トラブル（相談件数は2025年度が1,251件で、2021年度の451件の2倍以上）について注意喚起を公表しています。急ぎの場合でも、作業前に総額を書面・メールで受け取るようにしてください。"],
              ].map(([t, d], i) => (
                <li key={i} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)] text-white font-bold">{i + 1}</span>
                  <div>
                    <p className="font-bold text-slate-900">{t}</p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">当日・翌日中の修理をご希望の方へ</p>
              <p className="text-sky-100 text-sm mb-5">24時間受付・即日対応を掲げる業者を比較しています。</p>
              <Link href="/ranking/fast" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-sky-800 hover:bg-sky-50 transition-colors">
                即日対応の業者ランキングを見る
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
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">出典・注記</h2>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm leading-7 text-slate-600">
              <ul className="space-y-1">
                <li>・シャープ「修理のご相談」「修理の電話相談窓口のご案内」（{UPDATED}確認）</li>
                <li>・ゼネラル「修理規約」「修理受付（個人のお客様）」（{UPDATED}確認）</li>
                <li>・即日対応の業者：<Link href="/ranking/fast/" className="text-sky-600 underline underline-offset-2">当日・即日で頼める業者の比較</Link>に掲載した各社の公式サイト（{UPDATED}確認）</li>
                <li>・ダイキン「どんな流れで修理するの？」（申込み当日訪問の場合の連絡・Web受付で最短日を選択可能の記載・訪問日数の目安の記載なし・2026年10月26日確認）</li>
                <li>・パナソニックの出張修理ページ（訪問日数の目安の記載なし・2026年10月26日確認）</li>
                <li>・国民生活センター「エアコン修理のトラブルに注意！」（2026年6月3日公表・{UPDATED}確認）</li>
                <li>・繁忙期の傾向：<Link href="/guide/busy-season/" className="text-sky-600 underline underline-offset-2">繁忙期カレンダー</Link>に掲載した各社の公式告知</li>
              </ul>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/ranking/fast", label: "即日対応の業者ランキング" },
                { href: "/guide/busy-season/", label: "エアコン修理の繁忙期カレンダー" },
                { href: "/guide/where-to-repair/", label: "エアコン修理の依頼先の選び方" },
                { href: "/cost/maker-repair-fee/", label: "メーカー6社の出張費・診断料の比較" },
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
