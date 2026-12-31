import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの暖房がつかない・効かない原因と修理費用の目安｜故障かどうかの確かめ方【メーカー公式】",
  description:
    "エアコンの暖房がつかない・効かないときの確かめ方を、メーカー公式の案内をもとにご説明します。霜取り運転の時間、設定温度を31〜32℃に上げて行う故障の確認、日立・三菱電機・シャープ・東芝の修理料金の目安と、修理を断った場合の費用を掲載しています。",
  alternates: { canonical: "/guide/heating-not-working/" },
};

const UPDATED = "2026年12月31日";

const faqs = [
  {
    q: "暖房中に急に暖かい風が出なくなった場合は故障ですか？",
    a: "多くの場合は霜取り運転です。運転ランプが点滅している場合は霜取り中であることが多いと、パナソニック・日立の公式FAQでも案内されています（2026年10月27日確認）。ダイキン公式FAQによると、屋外の温度が低いと室外機に霜がつくため、暖房能力の低下を防ぐ霜取り運転（約3〜10分）が自動で行われます。この間は室内機から暖かい風が出なくなりますが、しばらく待って暖かい風が出れば正常です（2026年10月27日確認）。部屋が設定温度に達して風が止まっている場合もあるため、設定温度を上げて風が出るかを確認することも公式の手順に含まれています。",
  },
  {
    q: "霜取り運転が頻繁で部屋が暖まらない場合は、どうすればよいですか？",
    a: "ダイキン公式FAQでは「暖房の設定温度を1〜2℃下げた運転」が案内されています（2026年10月27日確認）。エアコンの能力を抑えることで霜の付く量が減り、霜取り運転の頻度や時間を軽減できる可能性があるためです。あわせて、風向を下向きにする、サーキュレータで空気を循環させるといった方法により、暖気が天井付近に溜まるのを防ぎ、体感温度の改善が期待できます（いずれも公式FAQの案内です）。",
  },
  {
    q: "ランプの点滅が続き、暖房が再開しない場合はどのくらい待てばよいですか？",
    a: "霜取りにかかる時間は、メーカーや霜の付き方により異なります。ダイキンは約3〜10分、パナソニックは最長12分程度（別の公式コラムでは「およそ5分から15分ほど」）、日立は5〜22分と公式に記載があります（2026年10月27日確認）。日立は「25分以上点滅が続く場合」は正常に動作していない可能性があるとして、販売店または修理相談窓口への相談を案内しています。目安を大きく超えても復帰しない場合は、点滅の状態を記録したうえで点検をご依頼ください。",
  },
  {
    q: "室外機が霜や雪で覆われている場合、お湯をかけて溶かしてもよいですか？",
    a: "お控えください。パナソニック公式コラムでは、霜取りを早めるために水やお湯をかけると再凍結のおそれがあるほか、熱交換器の劣化や電子部品の故障につながると注意を促しています（2026年10月27日確認）。霜はエアコンの霜取り運転に任せ、雪は室外機の吹出口・吸込口まわりの除雪にとどめてください。また、室外機が雪に埋もれると外気を吸い込めず、運転できなくなる可能性があることも、パナソニック公式で案内されています。",
  },
  {
    q: "自分でできる対処はありますか？",
    a: "ダイキン公式FAQでは、次の3つの対処が案内されています。①エアフィルターのお手入れ（ホコリにより風量が弱くなり、部屋全体が暖まりにくくなるため）、②室外機の吹出口・吸込口まわりの障害物の除去（空気の通り道をふさぐと暖房効果が低下するため）、③本体のリセット（電源プラグまたはエアコン専用ブレーカーを1分OFFにしてから戻す）の順にお試しください（2026年10月27日確認）。",
  },
  {
    q: "暖房がつかない（暖かい風が出ない）場合、修理が必要なのはどのような症状ですか？",
    a: "日立の公式FAQでは、予熱運転（2〜3分）が終わったあとに次のいずれかに当てはまる場合は、本体の点検・修理が必要として、販売店または修理相談窓口への相談を案内しています（2026年11月29日確認）。①設置直後から暖かい風が出ない、②暖房32℃・風速自動に設定しても暖かい風が出ず、室外機のファンが回らない、③タイマーランプ・みはりランプ・除湿ランプのいずれかが点滅している。③のランプの名称は日立の機種のものです。他社の機種では、取扱説明書の「修理を依頼する症状」をご確認ください。",
  },
  {
    q: "暖房が勝手に止まるのは、霜取り運転以外にどのような原因がありますか？",
    a: "メーカー公式では、霜取り運転のほかに次の原因が案内されています（2026年11月29日確認）。お掃除機能のある機種は、一定時間を超えて連続運転すると運転を中断してフィルターのおそうじ運転を行います（パナソニック）。日立の「自動クリーン運転」搭載機種は、つけっぱなしの場合24時間ごとにフィルター掃除を行い、クリーンランプが点灯して約11分間送風運転になります。また、外気温が暖房の使用可能な範囲を超えている場合は、製品保護のため運転しないことがあります（日立。範囲は製品により異なるため取扱説明書でご確認ください）。",
  },
  {
    q: "暖房をつけてもしばらく風が出ないのは故障ですか？",
    a: "仕様によるものです。ダイキン公式FAQによると、暖房運転時は冷風が出ないよう室内機を暖めてから風を出すため、運転開始直後は風が出ません（2026年10月27日確認）。3〜10分ほど待って風が出れば正常です。",
  },
  {
    q: "対処しても暖まらない場合、修理費用はどのくらいかかりますか？",
    a: "メーカー公式の目安（税込）は、日立の「暖まらない/暖まりが悪い」が28,000円〜137,000円前後（室外機が平地置きなどの通常設置の場合）、三菱電機の「冷えが弱い、暖まりが弱い」が17,600円〜136,400円、シャープの「冷えない／暖まらない」が18,000円〜98,000円です（2026年12月31日確認）。室温センサーや基板の交換で済む場合は低く、圧縮機など冷媒回路の交換になると高くなります。使用年数が10年前後の場合は、買い替えの費用とも比べてください。賃貸の備え付けエアコンの場合は、修理を依頼する前に管理会社または貸主へご連絡ください。",
  },
  {
    q: "故障かどうかを自分で確かめる方法はありますか？",
    a: "設定温度を上げて、暖かい風が出るかを確認する方法があります。三菱電機は、設定温度を31℃にして暖かい風が出ればエアコンは正常で、出てこない場合は故障が考えられると案内しています（2026年12月31日確認）。日立は、暖房32℃・風速自動に設定しても暖かい風が出ず、室外機のファンが回らない場合は点検・修理が必要としています（2026年11月29日確認）。運転開始直後と霜取り運転中は正常でも風が出ないため、10分以上待ってから確認してください。",
  },
  {
    q: "修理を断った場合も費用はかかりますか？",
    a: "メーカーの出張修理では、訪問後に修理を断っても費用がかかります。日立は診断料と出張料の合計5,830円、三菱電機は見積診断5,390円、シャープは出張診断料9,020円（出張距離20km以内。超える場合は加算され上限11,330円）を目安として公表しています（いずれも税込・2026年12月31日確認）。東芝は出張費の負担があると案内しています。",
  },
  {
    q: "暖房中に室外機から白い煙や水が出るのは故障ですか？",
    a: "霜取り運転によるもので、故障ではないと三菱電機が案内しています（2026年12月31日確認）。霜が融けるときの湯気が白い煙のように見えたり、融けた水が室外機から流れ出たりします。排水で困る場合は、お買い上げの販売店へ排水工事をご相談ください。",
  },
];

export default function HeatingNotWorkingPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/heating-not-working/" },
          { name: "暖房が効かない", href: "/guide/heating-not-working/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状別ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            暖房がつかない・効かない原因と
            <br className="hidden md:block" />
            故障と正常動作の見分け方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-31">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            暖房を使用する際の「風がぬるい」「途中で止まる」「なかなか暖まらない」といった症状は、冬に多いトラブルです。
            暖房には、<strong className="font-semibold text-slate-900">冷房にはない、故障と誤解されやすい正常動作が2つ</strong>あります（霜取り運転と予熱）。
            本記事ではメーカー公式の案内にもとづき、故障かどうかの確かめ方、正常動作の見分け方、公式が案内する対処、修理料金の目安の順にご説明します（{UPDATED}更新）。
          </p>
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <p className="font-bold text-amber-800 mb-2">故障かどうかの確かめ方</p>
            <ol className="list-decimal pl-5 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>10分以上待つ</strong>：途中で暖かい風が止まる場合は、霜取り運転（約3〜10分。日立は5〜22分）の可能性があります。運転を始めた直後も、しばらく風が出ません</li>
              <li><strong>設定温度を31〜32℃に上げる</strong>：暖かい風が出れば正常です。出てこない場合は故障が考えられます（三菱電機は31℃、日立は32℃・風速自動での確認を案内）</li>
              <li><strong>室外機のファンを見る</strong>：設定を上げてもファンが回らない場合は、点検・修理の対象です（日立）</li>
            </ol>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              修理料金の目安は、日立の「暖まらない/暖まりが悪い」で28,000円〜137,000円前後です。<a href="#cost" className="text-sky-700 underline">4社の修理料金の目安</a>をご覧ください。
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="normal" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">故障ではない「暖房の正常動作」</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 w-1/4">症状</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">エアコンの動作（公式FAQ）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">対処</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">途中で風が止まる</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">霜取り運転（約3〜10分）です。屋外が低温の場合は室外機に霜がつくため、暖房能力の低下を防ぐ目的で自動的に霜を溶かします</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">しばらく待つと復帰します。頻繁な場合は、設定温度を1〜2℃下げることで霜の量を抑えられる可能性があります（公式）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">運転開始直後に風が出ない</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">冷風防止のための予熱です。室内機を暖めてから風を出す仕様です</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">3〜10分待って風が出れば正常です</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">暖まった後に風が弱まる</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">設定温度に到達した状態です。暖めすぎを防ぐため、暖かい風が出なくなります</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">設定温度を上げて風が出れば正常です</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: ダイキン公式FAQ「暖まらない、暖かい風がでない(ルームエアコン)」「すぐに運転しない」（2026年10月27日確認）。
            </p>
          </section>

          <section id="maker" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー別：霜取り運転の時間とランプ表示（公式FAQ）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              暖房中に運転が止まり、ランプが点滅している場合は、まず霜取り運転の可能性をご確認ください。待つ時間の目安はメーカーにより異なるため、お使いのメーカーの公式の記載をもとにご判断ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 w-1/4">メーカー</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">霜取りの時間（公式）</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">ランプ表示・見分け方</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">ダイキン</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">約3〜10分</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">室内機から暖かい風が出なくなります。しばらく待って暖かい風が出れば正常です</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">パナソニック</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">最長12分程度（別の公式コラムでは「およそ5分から15分ほど」）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">ルーバーが開いたまま運転ランプが点滅し、暖房が止まります。点灯に変わると暖房が再開します。設定温度に達すると約5分止まり、風が出たり止まったりするのも正常です</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">日立</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">5〜22分（予熱は2〜3分）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">運転ランプが点灯と減光をくり返します。暖房開始直後であれば予熱、暖房中・停止後であれば霜取りです。<strong>25分以上点滅が続く場合は点検をご相談ください</strong></td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">三菱電機(霧ヶ峰)</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">最大10分間（約30〜90分に1回程度。終了後さらに数分かかる場合あり）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">上下風向フラップが水平になり、風が止まります。取扱説明書には霜取り中のランプ点滅の記載がなく、<strong>「運転ランプが点滅する」は「修理を依頼する」症状に挙げられています</strong>。詳しくは三菱のランプ点滅ガイドをご覧ください</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: ダイキン公式FAQ「暖まらない、暖かい風がでない(ルームエアコン)」（2026年10月27日確認）、パナソニック公式「霜取り運転」解説ページ（最長12分程度）・公式コラム「暖房中に温風が急に止まる理由」（およそ5分から15分）、日立 kadenfan「暖房運転時、運転ランプが点滅します。」（2026年10月27日確認）、三菱ルームエアコン取扱説明書 MSZ-GV2224ほか（2024年1月版・2026年11月16日確認）。三菱電機(霧ヶ峰)のランプ表示の詳細は<Link href="/guide/error-code-mitsubishi/" className="underline">三菱のランプ点滅ガイド</Link>をご覧ください。
            </p>
            <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/60 p-5">
              <p className="font-bold text-sky-800 mb-1">霜がつきやすい気象条件</p>
              <p className="text-sm leading-7 text-slate-700">
                パナソニック公式によると、霜が最もつきやすいのは<strong>気温5.5℃〜−7℃で湿度が高いとき</strong>です（−15℃以下は空気が乾燥して霜がつきにくい）。
                雨や雪の寒い日に霜取りが増えるのはこのためであり、故障ではありません。霜取りを早める目的で<strong>室外機に水やお湯をかけることはお控えください</strong>（再凍結や熱交換器・電子部品の故障につながると、公式が注意を促しています）。
              </p>
            </div>
          </section>

          <section id="other" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">霜取り以外で暖房が止まる・つかない原因（公式FAQ）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 w-1/4">原因</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">公式の説明</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">対処</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">フィルターのお掃除運転</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">お掃除機能のある機種は、一定時間を超えて連続運転すると運転を中断し、フィルターのおそうじ運転を行います（パナソニック）。日立の「自動クリーン運転」搭載機種は、つけっぱなしの場合24時間ごとにフィルター掃除を行い、クリーンランプが点灯して約11分間送風運転になります</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">終了後に元の運転に戻ります。日立機はリモコンの「停止」または「暖房」ボタンで掃除を中断できます</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">eco機能（省エネ運転）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">省エネを優先するため、暖まりにくいと感じることがあります（日立）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">リモコンに「eco」と表示されている場合は、eco機能を解除します</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">外気温が使用範囲外</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">外気温が暖房の使用可能な範囲を超えていると、製品保護のため運転しないことがあります（日立）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7">使用可能な外気温の範囲は製品により異なります。取扱説明書でご確認ください</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
              <p className="font-bold text-rose-800 mb-1">点検・修理の相談が必要な症状（日立公式FAQ）</p>
              <p className="text-sm leading-7 text-slate-700 mb-2">予熱運転（2〜3分）が終わったあとに次のいずれかに当てはまる場合は、本体の点検・修理が必要と案内されています。</p>
              <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
                <li>設置直後から暖かい風が出ない（本体または据付状態の問題の可能性）</li>
                <li>暖房32℃・風速自動に設定しても暖かい風が出ず、<strong>室外機のファンが回らない</strong></li>
                <li>タイマーランプ・みはりランプ・除湿ランプのいずれかが点滅している（日立の機種のランプ名です）</li>
              </ul>
              <p className="mt-2 text-sm leading-7 text-slate-700">室外機の状態の見分け方は<Link href="/guide/outdoor-unit-not-working/" className="text-sky-700 underline">室外機が動かない場合のガイド</Link>をご覧ください。他社の機種では、取扱説明書の「修理を依頼する症状」をご確認ください。</p>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              三菱電機は、このほかに暖まりが弱くなる設定として、ピークカットを「入」にした場合や電流切替を「小」にした場合を挙げています。最大電流値を約25%抑えて運転するため、部屋の暖まりが弱くなることがあります。AI自動や節電モードで送風（サーキュレーター運転）に切り替わっている間も、温風は出ません。
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: 三菱電機「<a href="https://www.mitsubishielectric.co.jp/home/kirigamine_setsubi/special/pdf/faq_in_the_winter_2021.pdf" target="_blank" rel="noopener noreferrer" className="underline">冬の時期に多いお問い合わせ</a>」（{UPDATED}確認）、日立 kadenfan よくあるご質問「暖房運転しても、部屋が暖まりません。」、パナソニック公式「冬の暖房時、エアコンが勝手に止まる原因は？ 霜取り運転について解説」（いずれも2026年11月29日確認）。
            </p>
          </section>

          <section id="tips" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">体感温度を改善する公式の方法</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              暖かい空気は部屋の上部に溜まります。ダイキン公式FAQでは、<strong>風向を下向きにする</strong>・<strong>サーキュレータや扇風機で空気を循環させる</strong>ことで効率的に部屋を暖められると案内しています（2026年10月27日確認）。
              足元が寒い場合や、温度計の表示より寒く感じる場合は、故障を疑う前に、まず風向と空気の循環をご確認ください。
            </p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">改善しない場合の3つの対処（公式FAQ）</h2>
            <ol className="list-decimal pl-6 space-y-3 text-sm leading-7 text-slate-700">
              <li><strong>エアフィルターのお手入れ</strong>：ホコリが付くと空気を取り込みにくくなって風量が低下し、部屋全体が暖まりにくくなります。</li>
              <li><strong>室外機まわりの障害物の除去</strong>：吹出口・吸込口をふさぐと、暖房効果が弱くなります。積もった雪が吹出口・吸込口をふさいだ場合も暖かい風が出ないため、室外機周辺の雪を取り除いてください（ダイキン公式FAQ「大雪、積雪、寒波のときの症状」）。</li>
              <li><strong>本体のリセット</strong>：運転を停止し、電源プラグ（またはエアコン専用ブレーカー）を1分OFFにしてから戻し、再運転します。</li>
            </ol>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              ダイキン公式FAQでは、上記で改善しない場合の確認項目として、次の点も挙げられています。
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
              <li>運転モードが「冷房」「ドライ」「自動」「送風」になっていないか（「暖房」に変更する）</li>
              <li>風量が「微」「弱」になっていないか（「自動」か「強」にする）、風向が上向きになっていないか（「自動」か「下向き」にする）</li>
              <li>パワーセレクト（電流制限）機能がONになっていないか（設定中は暖房の効果が弱くなる場合があります）</li>
              <li>ドアや窓が開いていないか、換気扇が回っていないか、室内機の吹出口や部屋の中央が家具・カーテンでふさがれていないか</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              大雪のあとに運転ランプが点滅する場合は、雪や氷が室外機に入り込んでファンが回らなくなっていることがあり、ダイキン機ではエラーコード「E7」が表示されます。
              公式FAQでは、運転を停止したまま日中の気温上昇で自然に溶けるのを待ち、エアコン専用ブレーカーを約1分切ってから再度運転する手順が案内されています（2026年10月27日確認）。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              これらで改善しない場合は、冷媒ガスの不足・漏れや部品の不具合が考えられます。
              暖房に関係する修理料金は<a href="#cost" className="text-sky-700 underline">メーカー4社の目安</a>に掲載しています。ガス関連は<Link href="/cost/gas-refill/" className="text-sky-700 underline">ガス補充の費用ガイド</Link>を、修理費用全般は<Link href="/cost/repair-price/" className="text-sky-700 underline">修理費用の相場ガイド</Link>をご覧ください。
              エラーコードが表示されている場合は、<Link href="/guide/error-code-daikin/" className="text-sky-700 underline">エラーコード一覧</Link>で意味をご確認いただけます。
            </p>
          </section>

          <section id="cost" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">暖房が効かない場合の修理料金の目安（メーカー公式）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              4社が公表している目安のうち、暖房に関係する症状を抜き出しました。金額は技術料・部品代・出張料を含む目安（税込）です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 text-left">メーカー・症状</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 text-left">交換する部品など</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 text-left">料金の目安</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">日立<br />暖まらない/暖まりが悪い</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">室温センサー</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">28,000円〜33,000円前後</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">日立<br />同上</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">室外ファンモーター・室外基板</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">39,000円〜55,000円前後</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">日立<br />同上</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">コンプレッサー（5年保証）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">117,000円〜137,000円前後</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">日立<br />暖房で冷たい風が出る（常時）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">四方弁コイル</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">29,000円〜34,000円前後</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">日立<br />同上</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">四方弁（5年保証）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">92,000円〜112,000円前後</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">三菱電機<br />暖まりが弱い・室外機が動作しない など</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">調整、電気部品・基板など</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">17,600円〜52,800円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">三菱電機<br />同上</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">冷媒回路（冷媒部品・圧縮機など）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">23,100円〜136,400円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">シャープ<br />冷えない／暖まらない</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">電気回路部品・基板など</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">18,000円〜50,000円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">シャープ<br />同上</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">冷媒回路（圧縮機など・購入後5年以上）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">60,000円〜98,000円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">東芝<br />風が出ない（暖房運転）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">室内熱交センサー・四方弁コイル</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">16,000円〜24,000円</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 font-semibold align-top">東芝<br />同上</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">冷凍サイクル修理（溶接・冷媒充填など）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-7 align-top">75,000円〜126,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              ※出典（{UPDATED}確認）：<a href="https://www.kadenova.global/ja-jp/hitachi/support/repair/raj.html" target="_blank" rel="noopener noreferrer" className="underline">日立 修理料金の目安</a>、<a href="https://www.mitsubishielectric.co.jp/ldg/repair/charge/kirigamine.html" target="_blank" rel="noopener noreferrer" className="underline">三菱電機 修理料金の目安</a>、<a href="https://jp.sharp/support/repair_cost_air_con.html" target="_blank" rel="noopener noreferrer" className="underline">シャープ 出張修理概算料金</a>、<a href="https://www.toshiba-lifestyle.com/jp/support/ryokin/room_airconditioner/" target="_blank" rel="noopener noreferrer" className="underline">東芝 出張修理概算料金表</a>。日立は室内機が通常設置・室外機が平地置きの金額で、天吊りや屋根置きなどは高くなります。いずれもメーカーへ直接依頼した場合の目安で、販売店へ依頼した場合の料金は異なります。
            </p>
            <h3 className="mt-6 text-lg font-bold text-slate-900 mb-3">見積もりのあとに修理を断った場合の費用</h3>
            <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
              <li>日立：5,830円（診断料と出張料の合計）</li>
              <li>三菱電機：5,390円（見積診断）</li>
              <li>シャープ：9,020円（出張距離20km以内。上限11,330円）</li>
              <li>東芝：出張費の負担あり（金額は料金表に記載なし）</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              保証期間内の場合や、販売店の長期保証に加入している場合は、購入店が窓口になります。年末年始に故障した場合は、<Link href="/guide/busy-season/" className="text-sky-700 underline">年末年始の修理受付（メーカー8社）</Link>をご確認ください。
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

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/error-code-mitsubishi/", label: "三菱(霧ヶ峰)のランプ点滅の意味" },
                { href: "/guide/error-code-daikin/", label: "ダイキンのエラーコード一覧" },
                { href: "/symptom/not-cooling", label: "冷房が冷えない場合の原因と対処" },
                { href: "/guide/outdoor-unit-not-working/", label: "室外機が動かない場合の見分け方" },
                { href: "/cost/gas-refill/", label: "エアコンのガス補充費用" },
                { href: "/cost/repair-price/", label: "エアコン修理費用の相場" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの目安" },
                { href: "/guide/busy-season/", label: "年末年始の修理受付（メーカー8社）" },
                { href: "/guide/where-to-repair/", label: "エアコン修理はどこに頼む？依頼先の比較" },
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
