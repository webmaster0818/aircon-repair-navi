import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの部品の名称と役割【図解】｜室内機・室外機の各部とメーカー6社の呼び方の違い",
  description:
    "エアコンの部品の名称を、室内機・室外機の図に番号を付けて示しました。三菱電機・パナソニック・日立・ダイキン・東芝・シャープの取扱説明書を照合し、「ルーバー」が指す部品がメーカーにより違う点、冷媒回路の部品の役割、補修用部品の保有期間も掲載しています。",
  alternates: { canonical: "/guide/parts-names/" },
};

const UPDATED = "2026年12月17日";
const CHECKED = "2026年11月19日"; // 三菱電機・パナソニック・日立の取扱説明書と公式解説ページの確認日

const faqs = [
  {
    q: "エアコンの風向きを変える板の名前は何ですか？",
    a: "メーカーにより呼び方が異なります。取扱説明書では、三菱電機が「上下風向フラップ」、パナソニック・シャープ・東芝が「上下風向ルーバー」、日立が「上下風向板」、ダイキンが「フラップ（上下風向調節羽根）」と記載しています（確認した機種の取扱説明書による。2026年12月17日時点）。修理を依頼する際は、お使いのメーカーの取扱説明書の名称で伝えると話が通じやすくなります。",
  },
  {
    q: "エアコンで最も重要な部品は何ですか？",
    a: "室外機の中にある圧縮機（コンプレッサー）です。ダイキンは圧縮機を「エアコンの心臓」と説明し、「エアコンの消費電力の約80%は、この圧縮機を動かすために使われています」としています（2026年11月19日確認）。圧縮機の故障は修理費が高額になりやすい部位です。",
  },
  {
    q: "リモコンがなくても本体で運転できるボタンはどこにありますか？",
    a: "三菱電機・日立では「応急運転スイッチ」、パナソニックでは「自動運転 切／入ボタン」という名称で、室内機に設けられています。日立の取扱説明書（RAS-V22B等）では、フロントパネルを開けた内側に記載があります。操作方法は機種ごとに異なるため、取扱説明書をご確認ください。",
  },
  {
    q: "エアコンの部品はいつまで修理用に保管されていますか？",
    a: "パナソニック・三菱電機・日立の取扱説明書や公式ページでは、エアコンの補修用性能部品の保有期間を「製造打ち切り後10年」としています（2026年11月19日確認）。期間は購入日ではなく、その機種の製造を打ち切った時点から数えます。期間を過ぎると部品がなく修理できない場合があります。",
  },
  {
    q: "室外機から水が出ていますが、どの部品から出ていますか？",
    a: "日立の取扱説明書には「室外機から水が出る、湯気が立つのは故障ではありません」と記載されています。暖房時の霜取り運転などで生じた水は、室外機の底面の排水口から出ます。室内機の除湿水は、室内機の排水トレー（ドレンパン）からドレンホースを通って屋外へ排水されます。",
  },
];

const nameDiff = [
  { part: "上下の風向きを変える板", mit: "上下風向フラップ", pana: "上下風向ルーバー", hit: "上下風向板", dai: "フラップ（上下風向調節羽根）", tos: "上下風向ルーバー", sha: "上下風向ルーバー" },
  { part: "左右の風向きを変える板", mit: "左右風向フラップ", pana: "左右風向ルーバー（吹出口奥）", hit: "左右風向板", dai: "ルーバー（左右風向調節羽根）", tos: "左右風向ルーバー", sha: "左右風向ルーバー" },
  { part: "前面のカバー", mit: "丸洗いパネル", pana: "前面パネル", hit: "フロントパネル", dai: "前面パネル", tos: "前面パネル", sha: "オープンパネル" },
  { part: "本体での運転ボタン", mit: "応急運転スイッチ", pana: "自動運転 切／入ボタン", hit: "応急運転スイッチ", dai: "運転／停止ボタン", tos: "自動運転・リセットボタン", sha: "応急運転ボタン" },
  { part: "リモコンの信号を受ける部分", mit: "リモコン受信部", pana: "受信部", hit: "受信部", dai: "送受信部", tos: "室内ユニット受信部", sha: "受信部" },
  { part: "室内機と室外機をつなぐ管", mit: "配管", pana: "配管パイプ", hit: "冷媒配管パイプ", dai: "冷媒配管", tos: "配管・配線", sha: "配管と電気配線" },
  { part: "除湿水を流すホース", mit: "ドレンホース", pana: "ドレンホース", hit: "室内機排水ホース", dai: "ドレンホース", tos: "ドレンホース", sha: "ドレンホース" },
];

const cycle = [
  { name: "圧縮機（コンプレッサー）", where: "室外機", role: "冷媒を吸い込んで圧力をかけ、送り出します。ダイキンは「エアコンの心臓」とし、消費電力の約80%がこの圧縮機を動かすために使われると説明しています" },
  { name: "熱交換器", where: "室内機・室外機の両方", role: "空気から熱を集めたり、空気中に熱を逃がしたりします（ダイキン）。室内機の熱交換器はアルミフィンとも呼ばれ、日立の取扱説明書では室外機の部品名としても「アルミフィン」が記載されています" },
  { name: "膨張弁（減圧機）", where: "室外機", role: "冷媒の減圧を行います（パナソニック）。日立は「減圧機」と表記しています" },
  { name: "四方弁（四方切換弁）", where: "室外機", role: "冷房と暖房、除霜と暖房の切り換えに使う弁です（部品メーカー鷺宮製作所のカタログ）。暖房運転では冷媒が冷房と逆の向きに流れます（パナソニック）" },
  { name: "冷媒配管", where: "室内機と室外機の間", role: "室内機と室外機は2本の配管でつながっており、中を冷媒が循環しています（パナソニック）" },
  { name: "送風ファン", where: "室内機・室外機", role: "室内機はクロスフローファン、室外機はプロペラファンです（シャープ）。室外機ではファンで熱を外へ放出します（日立）" },
  { name: "排水トレー（ドレンパン）", where: "室内機", role: "冷房・除湿で発生した結露を受け止め、ドレンホースを通して屋外へ排水します（日立）" },
];

const indoorParts = [
  "吸込口（天面）：部屋の空気を吸い込みます",
  "前面パネル：前面のカバーです",
  "エアフィルター：ほこりを取り除きます",
  "本体の運転ボタン：リモコンが使えないときに押します",
  "受信部：リモコンの信号を受けます",
  "左右の風向板：吹出口の奥にあります",
  "上下の風向板：吹出口の手前にあります",
  "吹出口：温度を調整した空気が出ます",
];

const outdoorParts = [
  "吸込口（背面・側面）：外気を吸い込みます",
  "吹出口：ファンで空気を吹き出します",
  "配管と電気配線：室内機とつながっています",
  "ドレンホース：冷房・除湿時に室内機の水を流します",
  "アースネジ（アース端子）：アース線をつなぎます",
  "排水口（底面）：暖房時に水が流れ出ることがあります",
];

function Mark({ n, x, y, tx, ty }: { n: number; x: number; y: number; tx: number; ty: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke="#0369a1" strokeWidth="1.5" />
      <circle cx={tx} cy={ty} r="2.5" fill="#0369a1" />
      <circle cx={x} cy={y} r="12" fill="#0369a1" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">{n}</text>
    </g>
  );
}

function IndoorFigure() {
  return (
    <svg viewBox="0 0 360 240" role="img" aria-label="室内機の模式図。吸込口、前面パネル、エアフィルター、本体の運転ボタン、受信部、左右の風向板、上下の風向板、吹出口の位置を番号で示しています" className="w-full h-auto">
      <rect x="40" y="78" width="280" height="100" rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
      {[60, 92, 124, 156, 188, 220, 252, 284].map((x) => (
        <line key={x} x1={x} y1="84" x2={x + 18} y2="84" stroke="#64748b" strokeWidth="3" />
      ))}
      <path d="M40 78 L22 46 L302 46 L320 78 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      {[54, 156].map((x) => (
        <g key={x}>
          <rect x={x} y="94" width="96" height="42" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1.5" />
          {[24, 48, 72].map((d) => (
            <line key={d} x1={x + d} y1="94" x2={x + d} y2="136" stroke="#7dd3fc" strokeWidth="1" />
          ))}
          <line x1={x} y1="115" x2={x + 96} y2="115" stroke="#7dd3fc" strokeWidth="1" />
        </g>
      ))}
      <rect x="276" y="102" width="20" height="10" rx="2" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
      <rect x="272" y="126" width="30" height="12" rx="3" fill="#334155" />
      <rect x="54" y="146" width="250" height="24" rx="3" fill="#334155" />
      {[70, 92, 114, 136, 158, 180, 202, 224, 246, 268].map((x) => (
        <line key={x} x1={x} y1="150" x2={x + 8} y2="165" stroke="#cbd5e1" strokeWidth="2.5" />
      ))}
      <path d="M50 172 L308 172 L300 186 L58 186 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
      <Mark n={1} x={100} y={18} tx={101} ty={84} />
      <Mark n={2} x={210} y={18} tx={210} ty={60} />
      <Mark n={3} x={16} y={115} tx={66} ty={105} />
      <Mark n={4} x={344} y={90} tx={290} ty={107} />
      <Mark n={5} x={344} y={132} tx={296} ty={132} />
      <Mark n={6} x={120} y={222} tx={118} ty={158} />
      <Mark n={7} x={200} y={222} tx={200} ty={180} />
      <Mark n={8} x={16} y={180} tx={62} ty={158} />
    </svg>
  );
}

function OutdoorFigure() {
  return (
    <svg viewBox="0 0 360 240" role="img" aria-label="室外機の模式図。吸込口、吹出口、配管と電気配線、ドレンホース、アースネジ、排水口の位置を番号で示しています" className="w-full h-auto">
      <path d="M70 62 L96 40 L276 40 L250 62 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <path d="M250 62 L276 40 L276 172 L250 194 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      <rect x="70" y="62" width="180" height="132" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
      <circle cx="140" cy="128" r="54" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
      {[14, 27, 40].map((r) => (
        <circle key={r} cx="140" cy="128" r={r} fill="none" stroke="#94a3b8" strokeWidth="1.2" />
      ))}
      <line x1="86" y1="128" x2="194" y2="128" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="140" y1="74" x2="140" y2="182" stroke="#94a3b8" strokeWidth="1.2" />
      {[84, 94, 104].map((y) => (
        <line key={y} x1="256" y1={y} x2="270" y2={y - 12} stroke="#64748b" strokeWidth="2" />
      ))}
      <path d="M264 150 L292 150 L292 14" fill="none" stroke="#64748b" strokeWidth="7" />
      <path d="M308 14 L308 190 L322 206" fill="none" stroke="#0ea5e9" strokeWidth="5" />
      <circle cx="263" cy="168" r="4" fill="#ffffff" stroke="#334155" strokeWidth="2" />
      <rect x="86" y="194" width="26" height="8" fill="#475569" />
      <rect x="208" y="194" width="26" height="8" fill="#475569" />
      <rect x="150" y="194" width="18" height="7" fill="#0ea5e9" />
      <Mark n={1} x={226} y={18} tx={263} ty={88} />
      <Mark n={2} x={36} y={128} tx={110} ty={128} />
      <Mark n={3} x={260} y={18} tx={292} ty={30} />
      <Mark n={4} x={344} y={80} tx={308} ty={80} />
      <Mark n={5} x={262} y={222} tx={263} ty={170} />
      <Mark n={6} x={159} y={222} tx={159} ty={200} />
    </svg>
  );
}

export default function PartsNamesPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/parts-names/" },
          { name: "エアコンの部品の名称と役割", href: "/guide/parts-names/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">基礎知識ガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの部品の名称と役割
            <br />
            室内機・室外機・冷媒回路とメーカー別の呼び方
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-17">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            エアコンは、<strong className="font-semibold text-slate-900">室内機・室外機・2つをつなぐ冷媒配管</strong>で構成されています。
            同じ部品でも、メーカーにより名称が異なります（例：上下の風向きを変える板は、三菱電機・ダイキンが「フラップ」、パナソニック・東芝・シャープが「ルーバー」、日立が「風向板」）。
            当サイトでは、メーカー6社の取扱説明書の「各部のなまえ」とメーカーの解説ページを確認し、部品名と役割を整理しました。
            修理の相談や見積もりの際に、症状の場所を正確に伝えるための参考としてご利用ください。
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="figure" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">図で見る各部の名称</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <figure className="rounded-2xl border border-slate-200 p-4">
                <p className="font-bold text-slate-800 mb-2">室内機（前面のパネルを開けた状態）</p>
                <IndoorFigure />
                <ol className="mt-3 space-y-1 text-sm leading-6 text-slate-700">
                  {indoorParts.map((p, i) => (
                    <li key={p} className="flex gap-2"><span className="font-bold text-sky-700 tabular-nums w-5 shrink-0">{i + 1}</span><span>{p}</span></li>
                  ))}
                </ol>
              </figure>
              <figure className="rounded-2xl border border-slate-200 p-4">
                <p className="font-bold text-slate-800 mb-2">室外機</p>
                <OutdoorFigure />
                <ol className="mt-3 space-y-1 text-sm leading-6 text-slate-700">
                  {outdoorParts.map((p, i) => (
                    <li key={p} className="flex gap-2"><span className="font-bold text-sky-700 tabular-nums w-5 shrink-0">{i + 1}</span><span>{p}</span></li>
                  ))}
                </ol>
              </figure>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              ※東芝 RAS-E225E6R等・シャープ AY-L22TD等の取扱説明書の「各部のなまえ」を参考に、当サイトが作成した模式図です（{UPDATED}確認）。部品の位置・形・有無は機種により異なります。
            </p>
          </section>

          <section id="indoor" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室内機の主な部品</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 w-1/3">部品</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">役割・取扱説明書の記載</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">吸込口・吹出口</td><td className="border border-slate-300 px-3 py-2 leading-7">部屋の空気を吸い込み、温度を調整した空気を吹き出す部分です</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">前面パネル</td><td className="border border-slate-300 px-3 py-2 leading-7">室内機の前面のカバーです。パナソニックの機種では「運転中は前に開きます」と記載されています</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">エアフィルター</td><td className="border border-slate-300 px-3 py-2 leading-7">「ちりや綿ぼこりをキャッチします」（パナソニック）。ご自身でお手入れする部品です</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">上下・左右の風向板</td><td className="border border-slate-300 px-3 py-2 leading-7">風向きを変える板です。メーカーにより「フラップ」「ルーバー」「風向板」と呼びます</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">受信部・表示部</td><td className="border border-slate-300 px-3 py-2 leading-7">リモコンの信号を受け、運転ランプなどを表示します。三菱電機は運転ランプを「運転中や入タイマーが設定されているときに点灯します」と説明しています</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">応急運転スイッチ</td><td className="border border-slate-300 px-3 py-2 leading-7">リモコンが故障したり電池が消耗したりした際に、本体で運転するためのスイッチです（三菱電機）</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">お掃除ユニット・ダストボックス</td><td className="border border-slate-300 px-3 py-2 leading-7">フィルター自動お掃除機能のある機種の部品です。日立の機種では「フィルター掃除ユニット」「ホコリキャッチャー」「ダストボックス」と記載されています</td></tr>
                  <tr><td className="border border-slate-300 px-3 py-2 font-semibold w-1/3 align-top">センサー類</td><td className="border border-slate-300 px-3 py-2 leading-7">三菱電機の「ムーブアイ」、パナソニックの「冷媒センサー（本体内部）冷媒漏れを検知します」など、機種により搭載されるセンサーが異なります</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: 三菱電機 取扱説明書 MSZ-HWシリーズ・MSZ-ZXVシリーズ、パナソニック 取扱説明書 CS-289CY2等、日立 取扱説明書 RAS-V22B等（{CHECKED}確認）。部品の有無・名称は機種により異なります。
            </p>
          </section>

          <section id="outdoor" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">室外機の主な部品</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">3社の取扱説明書の「各部のなまえ」に共通して記載されている室外機の部品は、次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2 text-sm leading-7 text-slate-700">
              <li><strong>吸込口（裏面・側面）・吹出口</strong>：外気を吸い込み、熱を放出した空気を吹き出します。</li>
              <li><strong>配管</strong>：室内機と冷媒をやり取りする管です。日立の取扱説明書では、配管の接続部に「接続バルブ」が記載されています。</li>
              <li><strong>排水口（底面・下面）</strong>：室外機で生じた水を排水します。日立は「室外機から水が出る、湯気が立つのは故障ではありません」と記載しています。</li>
              <li><strong>アース端子（アースネジ）</strong>：漏電時の感電を防ぐためのアース線をつなぐ部分です。</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              室外機の内部には、後述する圧縮機・熱交換器・プロペラファンなどが収められています。室外機が動かない場合の確認方法は<Link href="/guide/outdoor-unit-not-working/" className="text-sky-700 underline">室外機が動かない・回らない原因</Link>に掲載しています。
            </p>
          </section>

          <section id="names" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">メーカー6社の部品名の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              同じ部品でも、取扱説明書での呼び方はメーカーごとに異なります。6社の取扱説明書の「各部のなまえ」を並べて比較しました。
            </p>
            <p className="text-sm leading-7 text-slate-700 mb-4 rounded-xl border border-sky-200 bg-sky-50 p-4">
              <strong>「ルーバー」だけでは、どの板か伝わらない場合があります。</strong>確認したダイキンの機種では「ルーバー」は左右の風向きを変える羽根を指し、上下は「フラップ」です。パナソニック・東芝・シャープは上下・左右の両方を「ルーバー」と呼びます。修理を依頼する際は「上下の風向きを変える板」のように、動く向きを添えて伝えると行き違いを防げます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[980px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">部品</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">三菱電機</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">パナソニック</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">日立</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">ダイキン</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">東芝</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">シャープ</th>
                  </tr>
                </thead>
                <tbody>
                  {nameDiff.map((r) => (
                    <tr key={r.part}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold">{r.part}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.mit}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.pana}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.hit}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.dai}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.tos}</td>
                      <td className="border border-slate-300 px-3 py-2">{r.sha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※三菱電機 MSZ-HWシリーズ、パナソニック CS-289CY2等、日立 RAS-V22B等の取扱説明書による（{CHECKED}確認）。ダイキン ATR22MSE8-W等（2011年の機種）、東芝 RAS-E225E6R等（2018年の機種）、シャープ AY-L22TD等の取扱説明書による（{UPDATED}確認）。同じメーカーでも機種により名称が異なる場合があります。三菱電機のMSZ-ZXVシリーズでは受信部を「送受信部」と記載しています。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              風向板が閉まらない・動かない場合の対処は<Link href="/guide/louver-not-closing/" className="text-sky-700 underline">ルーバー（風向板）が閉まらない原因</Link>、本体ボタンでの運転方法は<Link href="/guide/remote-not-working/" className="text-sky-700 underline">リモコンが効かない場合の対処</Link>に掲載しています。
            </p>
          </section>

          <section id="cycle" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">冷暖房を行う冷媒回路の部品</h2>
            <p className="text-sm leading-7 text-slate-700 mb-4">
              エアコンは、配管の中を循環する冷媒で熱を運び、冷房と暖房を行います。冷媒回路を構成する主な部品は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[560px]">
                <thead>
                  <tr>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">部品</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2 whitespace-nowrap">場所</th>
                    <th className="border border-slate-300 bg-slate-100 px-3 py-2">役割</th>
                  </tr>
                </thead>
                <tbody>
                  {cycle.map((r) => (
                    <tr key={r.name}>
                      <td className="border border-slate-300 px-3 py-2 font-semibold whitespace-nowrap align-top">{r.name}</td>
                      <td className="border border-slate-300 px-3 py-2 whitespace-nowrap align-top">{r.where}</td>
                      <td className="border border-slate-300 px-3 py-2 leading-7 align-top">{r.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              ※出典: ダイキン「エアコンのしくみと電気代の関係」、パナソニック UP LIFE「エアコンの仕組みを解説！」、日立「エアコンのしくみを知りたいです。」、シャープ「ネイチャーテクノロジー エアコン」、鷺宮製作所「STF形 冷媒用四方切換弁」カタログ（{CHECKED}確認）。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              冷媒回路の部品は、メーカー保証で通常より長く保証される場合があります（三菱電機・パナソニックの取扱説明書では本体1年、冷媒回路5年）。詳しくは<Link href="/guide/warranty/" className="text-sky-700 underline">エアコンの保証期間</Link>をご覧ください。
              冷媒が不足した場合の費用は<Link href="/cost/gas-refill/" className="text-sky-700 underline">ガス補充の費用</Link>に掲載しています。
            </p>
          </section>

          <section id="parts-period" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">補修用性能部品の保有期間</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              修理に使う部品（補修用性能部品）の保有期間は、確認できたメーカーではいずれも<strong>製造打ち切り後10年</strong>です（{CHECKED}確認）。
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm leading-7 text-slate-700">
              <li>パナソニック：「保有期間の始期はその製品の製造を打ち切ったときです」、エアコン10年（公式ページ・取扱説明書）</li>
              <li>三菱電機：「補修用性能部品を製造打切り後10年保有しています」（取扱説明書）</li>
              <li>日立：「エアコンの補修用性能部品の保有期間は、製造打ち切り後10年です」（取扱説明書）</li>
              <li>東芝ライフスタイル：エアコン10年（公式ページ）</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              製造から10年を超えた機種は、部品がなく修理できない場合があります。修理か買い替えかの判断は<Link href="/guide/lifespan/" className="text-sky-700 underline">エアコンの寿命</Link>と<Link href="/cost/replace-vs-repair/" className="text-sky-700 underline">修理と買い替えの判断基準</Link>をご参照ください。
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
            <h2 className="text-xl font-bold text-slate-900 mb-3">出典（三菱電機・パナソニック・日立ほかは{CHECKED}、ダイキン・東芝・シャープの取扱説明書は{UPDATED}確認）</h2>
            <ul className="list-disc pl-6 space-y-1 text-xs leading-6 text-slate-500 break-all">
              <li>三菱電機 取扱説明書 MSZ-HW221〜HW561S https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/k_ibim/MSZ-HWxx1-H01.pdf</li>
              <li>三菱電機 取扱説明書 MSZ-ZXVシリーズ https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/k_ibim/MSZ-ZXVxx1-H02.pdf</li>
              <li>パナソニック 取扱説明書 CS-289CY2等 https://panasonic.jp/p-db/contents/manualdl/1428383994538.pdf</li>
              <li>日立 取扱説明書 RAS-V22B等 https://kadenfan.hitachi.co.jp/support/ra/item/docs/ras_v22b_b.pdf</li>
              <li>ダイキン 取扱説明書 ATR22MSE8-W等（エディオン掲載） https://www.edion.com/ito/img/0to/0000000702/DAIKIN_ATR_E8_2011.pdf</li>
              <li>東芝 取扱説明書 RAS-E225E6R等（エディオン掲載） https://www.edion.com/ito/img/0to/0000000820/TOSHIBA_RASE_E6R_2018.pdf</li>
              <li>シャープ 取扱説明書 AY-L22TD等 https://jp.sharp/support/air_con/doc/ayl22_40td_mn.pdf</li>
              <li>ダイキン「エアコンのしくみと電気代の関係」https://www.daikin.co.jp/air/life/mechanism</li>
              <li>パナソニック UP LIFE「エアコンの仕組みを解説！」https://panasonic.jp/life/air/170110.html</li>
              <li>日立「エアコンのしくみを知りたいです。」https://kadenfan.hitachi.co.jp/support/ra/q_a/a19.html</li>
              <li>シャープ「ネイチャーテクノロジー エアコン」https://jp.sharp/nature/tech/aircon/</li>
              <li>鷺宮製作所「STF形 冷媒用四方切換弁」https://www.saginomiya.co.jp/auto/solenoid/t1olt00000000fmb-att/solv_jp_stfh.pdf</li>
              <li>パナソニック「補修用性能部品の保有期間」https://panasonic.jp/support/repair/warranty.html</li>
              <li>東芝ライフスタイル「補修用性能部品の保有期間」https://www.toshiba-lifestyle.com/jp/support/partslimit/</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/louver-not-closing/", label: "ルーバー（風向板）が閉まらない原因" },
                { href: "/guide/outdoor-unit-not-working/", label: "室外機が動かない原因" },
                { href: "/guide/diy-cleaning/", label: "エアコン掃除を自分でできる範囲" },
                { href: "/guide/warranty/", label: "エアコンの保証期間" },
                { href: "/guide/lifespan/", label: "エアコンの寿命と買い替えの目安" },
                { href: "/cost/repair-price/", label: "エアコン修理の料金相場" },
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
