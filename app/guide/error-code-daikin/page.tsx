import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "ダイキンエアコンのエラーコード一覧【家庭用】表示方法・U4やA3など39コードの意味と修理費用",
  description:
    "ダイキン家庭用ルームエアコンのエラーコード39種類を、公式データベースにもとづいてご説明します。リモコンでの表示方法、U4・A3・C7・U0などの意味と対処、修理費用の目安、表示されても運転できるコードを掲載しています。",
  alternates: { canonical: "/guide/error-code-daikin/" },
};

const UPDATED = "2026年12月23日";

const codes = [
  { code: "U4", fee: "30,000〜105,000円", mean: "室内機と室外機間の通信不具合による停止", cause: "室内/室外プリント基板・室外ファンモータ・内外連絡線の接続部・ノイズ等の外的要因", self: "電源プラグ(ブレーカー)を入れ直し、再発するかを確認します" },
  { code: "E7", fee: "37,000〜79,000円", mean: "ファンモータの不具合による停止", cause: "ファンモータ・プリント基板・ファンへの異物のからまり", self: "室外機ファンに枯れ葉・ビニールなどがからんでいないかを外から目視で確認します" },
  { code: "A3", fee: "30,000〜80,000円", mean: "ドレン水位の上昇(フロートスイッチ作動)による停止", cause: "ドレンパン内の汚れ・ドレンポンプ・ドレン排水管の詰まり等", self: "ドレンホース先端の詰まり・つぶれを確認します(水漏れガイドをご参照ください)" },
  { code: "A5", fee: "30,000〜105,000円", mean: "熱交換器の凍結防止・高圧過上昇防止による停止", cause: "室内機: フィルタ目詰まり・熱交換器の汚れ等/室外機: 熱交換器の汚れ・ファンモータ等", self: "エアフィルタを清掃し、室外機まわりの吹き出し口を塞ぐ物を撤去します" },
  { code: "A1", fee: "30,000〜55,000円", mean: "室内機プリント基板のマイコンが正常動作していない", cause: "プリント基板・コネクタ接続部・接続端子盤の不具合", self: "電源を入れ直しても再発する場合は点検をご依頼ください" },
  { code: "A6", fee: "30,000〜98,000円", mean: "(室内機)ファンモータの不具合による停止", cause: "ファンモータ配線・コネクタ接続部・ファンモータ・プリント基板", self: "ご自身での分解確認はできません。点検をご依頼ください" },
  { code: "AH", fee: "30,000〜79,000円", mean: "空気清浄ユニット等の付加機能の不具合(冷暖房運転は可能)", cause: "ストリーマ/マイナスイオン発生器のホコリ・水分付着・ユニット不具合等", self: "ユニット部を清掃(取扱説明書に記載の範囲)したうえで再確認します" },
  { code: "C4", fee: "30,000〜56,000円", mean: "室内熱交換器の温度を検知するサーミスタの不具合による停止", cause: "サーミスタ・コネクタ接続部・プリント基板の不具合", self: "電源を入れ直しても再発する場合は点検をご依頼ください" },
  { code: "C7", fee: "30,000〜76,000円", mean: "壁掛けタイプは前面パネルの開閉機構の不具合による停止(床置きタイプは下吹出口シャッター)", cause: "リミットスイッチ・プリント基板・ギアずれ・パネル駆動部", self: "電源を入れ直しても再発する場合は点検をご依頼ください" },
  { code: "C9", fee: "30,000〜56,000円", mean: "吸込空気サーミスタ(温度センサー)の不具合", cause: "サーミスタ・コネクタ接続部・プリント基板の不具合", self: "電源を入れ直しても再発する場合は点検をご依頼ください" },
  { code: "E5", fee: "30,000〜98,000円", mean: "圧縮機の吐出管温度の上がり過ぎによる停止", cause: "冷媒系統の不具合(冷媒不足・詰まり)・サーミスタ・電子膨張弁等", self: "冷媒系統はご自身で確認できません。点検をご依頼ください" },
  { code: "E6", fee: "30,000〜98,000円", mean: "圧縮機の過電流による停止", cause: "圧縮機・電子膨張弁・室外機基板等(冷房時は室外機まわりの環境も)", self: "室外機の吹き出し口を塞ぐ物がないかを確認します" },
  { code: "F3", fee: "30,000〜55,000円", mean: "圧縮機の吐出管温度の上昇し過ぎによる停止", cause: "冷媒系統の不具合(冷媒不足・詰まり)・吐出管サーミスタ等", self: "冷媒系統はご自身で確認できません。点検をご依頼ください" },
  { code: "H0", fee: "公式の目安の掲載なし", mean: "機内配線接続部の不具合による停止", cause: "ハーネス断線・接続部・プリント基板の不具合", self: "点検をご依頼ください" },
  { code: "H6", fee: "30,000〜55,000円", mean: "圧縮機の運転を検出するセンサの不具合", cause: "圧縮機・プリント基板・閉鎖弁閉による不具合", self: "点検をご依頼ください" },
  { code: "H8", fee: "30,000〜55,000円", mean: "圧縮機の起動電流が上昇しないことによる停止", cause: "プリント基板・パワートランジスタ・リアクタ・圧縮機の不具合", self: "点検をご依頼ください" },
  { code: "J3", fee: "30,000〜55,000円", mean: "圧縮機の吐出管温度を検知するサーミスタの不具合による停止", cause: "サーミスタ・コネクタ接続部・プリント基板の不具合", self: "点検をご依頼ください" },
  { code: "L5", fee: "30,000〜55,000円", mean: "インバータ圧縮機の過電流による停止", cause: "圧縮機・プリント基板・パワーユニット等", self: "点検をご依頼ください" },
  { code: "U0", fee: "30,000〜111,000円", mean: "冷媒循環量の不足による停止", cause: "冷媒不足・詰まり・電子膨張弁・圧縮機等", self: "ガス漏れの可能性があります。ガス補充/修理の費用ガイドをご参照ください" },
  { code: "U2", fee: "公式の目安の掲載なし", mean: "インバーター回路の不足電圧・過電圧による停止", cause: "電源電圧の異常(±10%外)・欠相・瞬時停電・パワーユニット等", self: "他の家電との同時使用による電圧低下や、停電の直後でないかを確認します" },
  { code: "UA", fee: "30,000〜81,000円", mean: "室内機と室外機の組合せ・設定の不具合(加湿ホース長の未設定の場合は運転可能)", cause: "室内外機の組合せ・加湿ホース長の未設定(うるるとさらら)・プリント基板・ノイズ等", self: "運転できるかどうかを確認し、設置した販売店またはメーカーへご相談ください" },
];

const runnableCodes = [
  { code: "AH", part: "マイナスイオン発生器・ストリーマ・フィルタ自動おそうじ機構", note: "冷暖房運転は可能" },
  { code: "CC", part: "湿度センサ", note: "運転は可能" },
  { code: "CA", part: "加湿吹出口の湿度センサ", note: "運転は可能" },
  { code: "CH", part: "ガス（ニオイ）センサ", note: "運転は可能" },
  { code: "P9", part: "加湿ユニットの加湿ファンモータ", note: "運転は可能" },
  { code: "PA", part: "加湿ユニットのヒーター", note: "運転は可能" },
  { code: "PH", part: "加湿ユニットの出口温度サーミスタ", note: "運転は可能" },
  { code: "UA", part: "加湿ホース長の未設定", note: "ホース長の未設定が原因の場合のみ運転可能。室内機と室外機の組合せが異なる場合は停止" },
];

const otherCodes = [
  { code: "E1", mean: "プリント基板のマイコンの動作不良" },
  { code: "E8", mean: "圧縮機の過電流による停止" },
  { code: "EA", mean: "四路切換弁の不具合による停止" },
  { code: "F6", mean: "冷房時は高圧の上昇、暖房時は室外熱交換器の温度上昇による停止" },
  { code: "H9", mean: "外気温度のサーミスタの不具合による停止" },
  { code: "J6", mean: "室外熱交換器の温度を検知するサーミスタの不具合による停止" },
  { code: "L3", mean: "圧縮機の停止時に、放熱フィンの温度が高すぎることを検知" },
  { code: "L4", mean: "圧縮機の運転中に、放熱フィンの温度が高すぎることを検知して停止" },
  { code: "P4", mean: "放熱フィンの温度を検知するサーミスタの不具合による停止" },
  { code: "U3", mean: "チェック運転の未完了、または室内機と室外機の組合せ間違い" },
  { code: "U5", mean: "室内機とワイヤードリモコンの通信不具合による停止" },
  { code: "UH", mean: "室内機と室外機の組合せの相違、または連絡電線の不一致による停止" },
];

const faqs = [
  {
    q: "ダイキンエアコンのエラーコードはどのように確認できますか？",
    a: "運転ランプが点滅しているときに、リモコンをエアコンに向けて［取消］または［終了/取消］ボタンを5秒長押しすると表示されるタイプがあります（ダイキン公式FAQ・2026年12月23日確認）。リモコンによって手順が異なるため、本ページの「エラーコードの表示方法」または取扱説明書をご確認ください。確認したコードは、ダイキン公式の「エラーコード検索」(daikincc.com/errorcode/)に入力すると、公式の内容説明と想定要因を調べられます。本記事の早見表は、この公式データベースにおける家庭用ルームエアコンの公表内容にもとづいています。",
  },
  {
    q: "U4エラーは自分で直すことができますか？",
    a: "U4は室内機と室外機の間の通信不具合です(ダイキン公式データ・2026年10月25日確認)。想定要因は、室内外のプリント基板・室外ファンモータ・内外連絡線の接続部の不具合やノイズなどの外的要因であり、いずれも利用者が安全に修理できる箇所ではありません。電源（ブレーカー）を入れ直して一度リセットし、再発する場合は点検・修理をご依頼ください。",
  },
  {
    q: "エラーが表示された場合、まず電源を入れ直してもよいですか？",
    a: "通常の運転停止エラーは、電源の入れ直しによる復帰を試すことができますが、重要な例外があります。ダイキン公式では「ブレーカーや漏電遮断機が作動する場合は、すぐにブレーカーの再投入はせず、機器の絶縁点検を行い、問題がないことを確認してください。絶縁点検をせずにブレーカーを再投入されると、機器が損傷する恐れがあります」と注意を促しています（2026年10月25日確認）。ブレーカーが落ちる症状を伴う場合は、再投入せずに点検をご依頼ください。",
  },
  {
    q: "エラーコードが表示された場合の修理費用はどのくらいですか？",
    a: "修理内容により大きく異なります。当サイトが確認したダイキン公式の目安では、エラーコード別の修理目安は、A1が30,000〜55,000円、A3が30,000〜80,000円、U4が30,000〜105,000円、U0が30,000〜111,000円です（税込・出張料等を含む・保証期間終了後）。点検後に修理しなかった場合も、出張点検費8,500〜25,300円がかかります（いずれも2026年11月18日確認）。早見表に各コードの目安を載せています。詳しくは、メーカー修理費用の比較ページをご覧ください。",
  },
  {
    q: "暖房中に温風が止まり、エラーコードが表示されない場合は故障ですか？",
    a: "エラーコードが表示されず、しばらくすると暖房が再開する場合は、霜取り運転の可能性があります。ダイキン公式FAQ「霜取り運転とは」（2026年12月3日確認）では、暖房運転中に室外機の熱交換器に付いた霜を溶かすため、暖房運転を一時的に止めて霜取り運転を行うこと、その間は暖かい風が出ないものの、しばらくすると暖房運転が再開することが説明されています。霜取り運転が頻繁な場合は、暖房の設定温度を1〜2℃下げる、室外機の前の障害物や積もった雪を取り除く、という対処が案内されています。なお、このFAQは公式サイトでは店舗・オフィスエアコンの分類に掲載されているため、ルームエアコンの細かな動作（ランプ表示など）はお使いの機種の取扱説明書もあわせてご確認ください。暖房が再開しない場合やエラーコードが表示される場合は、早見表のコードをご確認のうえ点検をご依頼ください。",
  },
  {
    q: "他のメーカーのエラーコードも確認できますか？",
    a: "各社が公式のエラーコード検索・FAQを用意しています（パナソニック・三菱・日立・シャープなど）。当サイトでは、症状別ページ（エラーコードが出る）で一般的な切り分けの手順をご説明しています。メーカーごとの窓口は、修理の依頼先のガイドに掲載しています。",
  },
];

export default function ErrorCodeDaikinPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/error-code-daikin/" },
          { name: "ダイキンのエラーコード一覧", href: "/guide/error-code-daikin/" },
        ]}
      />

      <article className="bg-white break-words">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">症状別ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            ダイキンエアコンのエラーコード一覧【家庭用】
            <br className="hidden md:block" />
            主要コードの意味とご自身でできる確認
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-23">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            ダイキンのルームエアコンは、不具合時にリモコン表示や運転ランプの点滅で<strong className="font-semibold text-slate-900">エラーコード</strong>を知らせます。
            インターネット上の解説には業務用エアコン向けの情報が含まれる場合があるため、本記事では<strong className="font-semibold text-slate-900">ダイキン公式のエラーコード検索（家庭用ルームエアコン・2000年モデル以降対応）の公表データ</strong>にもとづき、
            主要21コードの意味・想定要因・ご自身で安全に確認できる範囲と、そのほかの18コードの意味をご説明します（2026年12月23日確認）。
            コードを表示する手順は<a href="#how" className="text-sky-600 underline underline-offset-2">リモコンのタイプ別の表示方法</a>をご覧ください。
          </p>
          <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
            <p className="font-bold text-rose-800 mb-1">ブレーカーが落ちる場合の公式の注意事項</p>
            <p className="text-sm leading-7 text-slate-700">
              ダイキン公式は「ブレーカーや漏電遮断機が作動する場合は、すぐにブレーカーの再投入はせず、機器の絶縁点検を行い、問題がないことを確認してください」と明記しています。
              <strong>ブレーカーが落ちる症状を伴う場合は、電源の入れ直しを行わず、点検をご依頼ください</strong>。
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="table" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">主要エラーコードの早見表(公式データベースにもとづく)</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[820px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">コード</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">意味(公式の内容説明)</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">公式が挙げる想定要因</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">ご自身で安全にできる確認</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">修理目安（公式・税込）</th>
                  </tr>
                </thead>
                <tbody>
                  {codes.map((c) => (
                    <tr key={c.code}>
                      <td className="border border-slate-300 px-3 py-2 font-bold text-sky-700 whitespace-nowrap">{c.code}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6">{c.mean}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 text-slate-600">{c.cause}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6">{c.self}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6 whitespace-nowrap">{c.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: ダイキン公式「エラーコード検索」(daikincc.com/errorcode/・2026年12月23日確認)。対応機種は2000年モデル以降のルームエアコン(マルチタイプを除く)で、機種により内容が若干異なる場合があると公式に注記されています。
              修理目安は、ダイキン公式FAQ「運転ランプが点滅する・エラーコードが表示される（修理金額）」の金額です（出張料・技術料（点検費含む）・部品代を含む、保証期間終了後の目安。2026年12月23日確認）。E5・E6・F3・H6・H8・L5・U0で冷媒系統の部品交換が必要になる場合は、約15万〜20万円程度の高額な修理となることもあると公式に記載されています。H0・U2は公式FAQに目安の掲載がありません。分解を伴う確認・修理は公式が注意を促しているため、当サイトでも推奨しておりません。
            </p>
          </section>

          <section id="how" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エラーコードの表示方法（リモコンのタイプ別）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              操作の前に、<strong className="font-semibold text-slate-900">運転ランプが「点滅」していること</strong>を確認します。ダイキン公式は、点灯中はエラーが確定していないため正しく診断できないと案内しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[620px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">リモコンのタイプ</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">操作</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">読み取るコード</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">［取消］または［終了/取消］の長押しで表示されるタイプ</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">リモコンをエアコンに向け、ボタンを5秒長押し</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">「ピー」と連続音がして表示されたコード</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">［取消］の長押しで「00」と表示されるタイプ</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">［取消］を5秒長押しした後、短く繰り返し押す</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">「ピー」と連続音がしたときのコード（「ピッ」「ピピッ」は未確定）</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">背面に［送信］ボタンがあるタイプ</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">背面カバーを外し、［送信］を5秒長押しした後、短く繰り返し押す</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">同上</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">買い替え用リモコン（BRC937A6で始まる型式）</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">［メニュー］を5秒長押しし、「故障診断」の表示で［決定］を押す</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">「ピー」と連続音がして表示されたコード</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: ダイキン公式FAQ「エラーコードの確認方法（ルームエアコン）」(2026年12月23日確認)をもとに当サイトが整理しました。ボタンの位置や表示はリモコンにより異なります。
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              運転ランプが点滅しているのに「00」と表示される場合について、公式は「エアコンが検知できない不具合で停止しています」と説明し、運転を停止して電源プラグを抜き、約1分後に電源を入れて再運転する方法を案内しています。改善しない場合は、点検をご依頼ください。
            </p>
          </section>

          <section id="runnable" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">表示されても運転できるコード</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              公式データベースの家庭用47コード（正常を示す「00」を除く）を当サイトが確認したところ、「運転は可能」と記載されているのは次の8コードでした。加湿・センサーなどの付加機能に関するもので、冷暖房が使える場合も、症状が続くときは点検をご検討ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">コード</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">不具合の箇所</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">公式の記載</th>
                  </tr>
                </thead>
                <tbody>
                  {runnableCodes.map((c) => (
                    <tr key={c.code}>
                      <td className="border border-slate-300 px-3 py-2 font-bold text-sky-700 whitespace-nowrap">{c.code}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6">{c.part}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-6">{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="other" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">そのほかのエラーコードの意味</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              次の12コードは、公式FAQに修理金額の目安の掲載がありません。公式は、原因が多岐にわたるため目安金額を案内できず、点検が必要と説明しています。
            </p>
            <ul className="space-y-2 text-sm leading-7 text-slate-700">
              {otherCodes.map((c) => (
                <li key={c.code}><strong className="font-bold text-sky-700">{c.code}</strong>：{c.mean}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs leading-6 text-slate-400">※出典: ダイキン公式「エラーコード検索」(2026年12月23日確認)。内容は当サイトが要約しました。</p>
          </section>

          <section id="often" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">表示されることが多い3つのコードの対処手順</h2>
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900 mb-2">U4(室内外の通信不具合)</h3>
                <p className="text-sm leading-7 text-slate-700">
                  ①ブレーカーが落ちていない場合は、電源を入れ直して復帰するかを確認します → ②再発する場合は基板・連絡線の不具合の可能性が高く、利用者が修理できる箇所はありません。点検・修理をご依頼ください。
                  雷の後に表示された場合は、ノイズなどの外的要因による可能性があります（公式の想定要因に記載）。
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900 mb-2">A3(ドレン水位上昇)</h3>
                <p className="text-sm leading-7 text-slate-700">
                  排水経路の詰まりが関係している場合があります。<Link href="/guide/water-leak/" className="text-sky-600 underline underline-offset-2">水漏れガイド</Link>の手順で屋外のドレンホースの先端の詰まりを確認し、
                  解消しない場合はドレンポンプなどの点検をご依頼ください。
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900 mb-2">U0(冷媒循環量不足)</h3>
                <p className="text-sm leading-7 text-slate-700">
                  冷媒（ガス）の不足・詰まりが、公式の想定要因の第一に挙げられています。ガスは自然には減らないため、<strong>不足している場合はどこかで漏れている可能性</strong>があります。
                  補充のみで対応できる場合と、冷媒系統の修理（当サイトが確認したダイキン公式の目安145,000〜248,000円程度）が必要な場合の違いは、<Link href="/cost/gas-refill/" className="text-sky-600 underline underline-offset-2">ガス補充の費用ガイド</Link>でご説明しています。
                </p>
              </div>
            </div>
          </section>

          <section id="defrost" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">暖房中に温風が止まる場合：エラーか霜取り運転かの見分け方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              冬の暖房中に温風が止まっても、エラーコードが表示されない場合は、故障ではなく<strong className="font-semibold text-slate-900">霜取り運転</strong>の可能性があります。
              ダイキン公式FAQ「霜取り運転とは」（2026年12月3日確認）の説明をもとに、見分け方を整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[620px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">状態</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">考えられること</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">対応</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">温風が止まるが、エラーコードは表示されず、しばらくすると暖房が再開する</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">霜取り運転（室外機に付いた霜を自動で溶かす機能）。公式は、故障と勘違いされることもあると説明しています</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">そのままお待ちください。室内機から「プシュー」「シャー」「ポコポコ」という冷媒の流れる音がしても、公式では故障ではないとされています</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">霜取り運転が頻繁に起こる</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">室外機に霜が付きやすい状態</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">公式の案内どおり、暖房の設定温度を1〜2℃下げる／室外機の前の障害物を取り除く／雪が積もっていれば取り除く</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-3 py-2 leading-6">暖房が再開しない、または運転ランプの点滅・エラーコードが表示される</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6">霜取り運転以外の不具合の可能性</td>
                    <td className="border border-slate-300 px-3 py-2 leading-6"><a href="#table" className="text-sky-600 underline underline-offset-2">早見表</a>でコードを確認し、再発する場合は点検をご依頼ください</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: ダイキン公式FAQ「霜取り運転とは」(daikincc.com/faq/customer/web/knowledge2841.html・2026年12月3日確認)。このFAQは公式サイトで「店舗・オフィスエアコン」の分類に掲載されています。霜取り運転の仕組み（暖房中は室外機の熱交換器が冷たくなり霜が付く）はヒートポンプ式の暖房に共通するものですが、ルームエアコンでのランプ表示や所要時間は機種によって異なるため、お使いの機種の取扱説明書をご確認ください。所要時間は公式FAQに記載がないため、当サイトでは記載していません。
              暖房が効かない場合のほかの原因は<Link href="/guide/heating-not-working/" className="text-sky-600 underline underline-offset-2">暖房が効かない・暖まらない原因</Link>でご説明しています。
            </p>
          </section>

          <section id="cost" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">エラーコード別の修理費用の目安</h2>
            <p className="text-sm leading-7 text-slate-700">
              点検のみでもダイキン公式の目安で8,500〜25,300円程度（2026年11月18日確認）がかかるため、依頼前に費用の目安を確認しておくことをおすすめします。
              <Link href="/cost/maker-repair-fee/" className="text-sky-600 underline underline-offset-2">メーカー修理費用の比較</Link>・
              <Link href="/cost/repair-price/" className="text-sky-600 underline underline-offset-2">修理費用の相場</Link>・
              <Link href="/cost/price-index/" className="text-sky-600 underline underline-offset-2">料金インデックス</Link>をご覧ください。
              製造から10年前後の機種は<Link href="/guide/lifespan/" className="text-sky-600 underline underline-offset-2">寿命と買い替えの判断</Link>もあわせてご覧ください。
            </p>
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
                <li>・ダイキン公式「エラーコード検索」(daikincc.com/errorcode/)の家庭用ルームエアコン公表データ(2026年12月23日確認)</li>
                <li>・ダイキン公式FAQ「運転ランプが点滅する・エラーコードが表示される（修理金額）」(daikincc.com/faq/customer/web/knowledge2732.html・2026年12月23日確認)</li>
                <li>・ダイキン公式FAQ「エラーコードの確認方法（ルームエアコン）」(daikincc.com/faq/customer/web/knowledge2837.html・2026年12月23日確認)</li>
                <li>・ダイキン公式FAQ「出張(引取)点検費のご案内」(2026年11月18日確認)</li>
                <li>・ダイキン公式FAQ「霜取り運転とは」(daikincc.com/faq/customer/web/knowledge2841.html・2026年12月3日確認)</li>
                <li>・修理費用の目安額：当サイトの各費用ガイドの調査値（確認日は各ページに明記）</li>
                
              </ul>
              <p className="mt-2">本記事は、エラーコードの意味の理解と依頼の判断にお役立ていただくためのものです。ダイキン公式の注意喚起のとおり、分解・修理は必ず専門業者・メーカーへご依頼ください。</p>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/error-code-mitsubishi/", label: "三菱(霧ヶ峰)のランプ点滅・エラー表示" },
                { href: "/symptom/error-code/", label: "エラーコードが出る(症状別の切り分け)" },
                { href: "/guide/heating-not-working/", label: "暖房が効かない・暖まらない原因" },
                { href: "/cost/maker-repair-fee/", label: "メーカー修理費用の比較" },
                { href: "/guide/where-to-repair/", label: "エアコン修理の依頼先の選び方" },
                { href: "/ranking", label: "エアコン修理業者ランキング" },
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
