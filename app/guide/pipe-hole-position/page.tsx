import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "エアコンの配管穴の位置と大きさ｜据付説明書で確認した穴径φ65mm・外側への下り勾配・買い替え時に既存の穴を使う条件【2026年12月確認】",
  description:
    "エアコンの配管穴の位置と大きさを、日立・三菱電機・シャープ・富士通ゼネラルの据付説明書で確認しました。穴径は各社φ65mm、外側に下り勾配をつける、室内機の背面に示された範囲に穴が入るかなど、買い替え時の確認点を整理しています。",
  alternates: { canonical: "/guide/pipe-hole-position/" },
};

const UPDATED = "2026年12月4日";

const faqs = [
  {
    q: "エアコンの配管穴の大きさは決まっていますか？",
    a: "当サイトが確認した日立（RAS-W22Kほか）・三菱電機・シャープ・富士通ゼネラルの据付説明書は、いずれも直径65mmの穴をあけるよう記載しています。シャープは貫通穴径をφ65mm以上とし、配管径がφ6.35mm/φ12.7mmの場合はφ70mm以上あけると工事がしやすいとしています。",
  },
  {
    q: "買い替えのとき、今ある穴をそのまま使えますか？",
    a: "多くの場合は使えますが、新しい室内機の背面に示された配管穴の範囲に既存の穴が入るかを確認する必要があります。三菱電機は、霧ヶ峰は全機種で配管穴がφ65のため追加の配管穴拡張工事は必要ないとしています。室内機の幅や据付板の位置が変わると穴が本体からはみ出すことがあるため、据付説明書の寸法図で確認してください。",
  },
  {
    q: "穴はまっすぐあければよいですか？",
    a: "各社とも、ドレン水が室内側に戻らないよう、室外側に向けて下がり気味にあけるよう記載しています。日立は外側に2〜5mm、三菱電機は室外側に約5〜7mm下がり気味としています。",
  },
  {
    q: "穴の位置は左右どちらでもよいですか？",
    a: "多くの機種は右・左・後ろなど複数の配管方向に対応しています。ただし左側や横向きに配管を出す場合は、ドレンホースとドレンキャップの付け替えが必要な機種があります（シャープ・日立）。どの方向に出せるかは機種の据付説明書でご確認ください。",
  },
  {
    q: "賃貸住宅で新しく穴をあけてもよいですか？",
    a: "壁に穴をあける工事は建物の所有者の承諾が必要になることが一般的です。分譲マンションでは管理規約の手続きも必要です。マンションでの手続きは「マンションでエアコンを取り付けるときの管理規約の確認」で整理しています。",
  },
];

const rows = [
  { maker: "日立（RAS-W22Kほか）", size: "φ65mm", slope: "外側に2〜5mm下がり気味", note: "ホールコアドリルはφ65〜80mm。保護パイプ（市販品）を壁の厚さに合わせて切断して通す" },
  { maker: "三菱電機（据付説明書 JG79A863H01）", size: "φ65mm", slope: "室外側に約5〜7mm下がり気味", note: "壁穴用スリーブをはめ込み、パテまたはコーキング材でシール" },
  { maker: "シャープ（工事説明書 TINS-B951JBRZ）", size: "φ65mm以上", slope: "室外側に下り勾配", note: "配管径φ6.35mm/φ12.7mmの場合はφ70mm以上あけると工事がしやすい" },
  { maker: "富士通ゼネラル（据付説明書）", size: "直径65mm", slope: "室外側に下りぎみ", note: "壁穴用パイプは必ず使用し、すき間はパテまたはコーキング材で完全にふさぐ" },
];

const th = "border border-slate-300 bg-slate-100 px-3 py-2";
const td = "border border-slate-300 px-3 py-2 leading-6 align-top";

export default function PipeHolePositionPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "ガイド", href: "/guide/pipe-hole-position/" },
          { name: "エアコンの配管穴の位置", href: "/guide/pipe-hole-position/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">取り付けガイド</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            エアコンの配管穴の位置と大きさ
            <br className="hidden md:block" />
            買い替え時に既存の穴を使う条件
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-04">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-4">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            家庭用エアコンの配管穴は、<strong className="font-semibold text-slate-900">直径65mmを室外側へ下り勾配であける</strong>のが各社共通の指定です。
            当サイトでは{UPDATED}に、日立・三菱電機・シャープ・富士通ゼネラルの据付説明書と三菱電機の買い替え案内を確認し、穴の大きさ・位置の決め方・買い替え時の確認点を整理しました。
          </p>
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">要点（{UPDATED}確認）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>穴径：4社とも<strong>φ65mm</strong>（シャープは配管が太い場合φ70mm以上を推奨）</li>
              <li>向き：ドレン排水のため<strong>室外側に下り勾配</strong>（日立2〜5mm・三菱電機約5〜7mm）</li>
              <li>位置：据付板を基準に決める。<strong>室内機の背面に示された範囲</strong>に穴が収まる必要がある</li>
              <li>買い替え：同じφ65mmなら拡張は不要なことが多い。<strong>寸法図で位置を照合</strong>する</li>
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="size" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">穴の大きさと向き（メーカー4社）</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm min-w-[680px]">
                <thead>
                  <tr>
                    <th className={th}>メーカー（確認した説明書）</th>
                    <th className={th}>穴径</th>
                    <th className={th}>向き</th>
                    <th className={th}>その他の記載</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.maker}>
                      <td className={`${td} font-semibold`}>{r.maker}</td>
                      <td className={`${td} whitespace-nowrap`}>{r.size}</td>
                      <td className={td}>{r.slope}</td>
                      <td className={td}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-400">出典：各社据付説明書・工事説明書（{UPDATED}確認・出典欄に記載）。機種によって異なる場合があります。</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              下り勾配をつけるのは、ドレン水（結露水）を室外へ流すためです。三菱電機は、配管穴のすき間をふさがず外気が室内に入ると、室温の検知や運転動作に悪影響を与えるとしています。
              富士通ゼネラルも、すき間を完全にふさがないと壁内や室外の湿った空気が入り込む原因になるとしています。
              据え付け後に吹き出し口から水滴が飛ぶ場合の原因と対処は<Link href="/guide/vent-water-droplets/" className="text-sky-700 underline">エアコンの吹き出し口に水滴がつく原因</Link>をご覧ください。
            </p>
          </section>

          <section id="position" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">穴の位置の決め方</h2>
            <p className="text-sm leading-7 text-slate-700">
              据付説明書では、まず室内機を掛ける据付板を水平に取り付け、据付板に示された基準から配管穴の中心を決める手順になっています。三菱電機は据付板にスケールを差し込んで配管穴センター線に合わせる方法、シャープは寸法図で後ろ配管穴・左配管穴の中心を示す方法をとっています。
              日立は室内機の背面に刻印された「壁穴範囲」の中で冷媒配管を曲げ始めるよう記載しており、配管を伸ばしてから整形しないと後ろへまっすぐ出す配管で配管と壁穴の位置がずれるとしています。
            </p>
            <ul className="mt-3 text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>左右の空き：日立は、室内機の左右はサービス性を考えて100mm以上空けることをすすめています</li>
              <li>左側・横向きの配管：ドレンホースとドレンキャップの付け替えが必要な機種がある（シャープは左配管、日立は横引き配管の場合）</li>
              <li>団地などの埋込みボルト：シャープ・富士通ゼネラル・三菱電機は、公団用の取付穴を利用する方法を記載しています</li>
            </ul>
          </section>

          <section id="replace" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5">買い替え時に既存の穴を使う条件</h2>
            <p className="text-sm leading-7 text-slate-700">
              三菱電機は買い替えの案内で、霧ヶ峰は全機種で配管穴がφ65のため、追加の配管穴拡張工事は必要ないとしています。穴の大きさが同じでも、新しい室内機の幅や据付板の位置が前の機種と違うと、既存の穴が室内機の陰に入らない場合があります。
              購入前に、新しい機種の据付説明書の寸法図で、既存の穴の中心が据付板からどの位置になるかを確かめておくと安心です。
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              既存の穴が使えず新しく穴をあける場合や、穴を広げる場合は、販売店の追加工事費がかかります。料金の目安は<Link href="/cost/installation/" className="text-sky-700 underline">エアコン取り付け費用の目安</Link>に掲載しています。
              配管を再利用できるかは<Link href="/guide/pipe-reuse/" className="text-sky-700 underline">エアコンの配管は再利用できるか</Link>、配管穴まわりの資格の要否は<Link href="/guide/installation-license/" className="text-sky-700 underline">エアコン取り付けに必要な資格</Link>をご覧ください。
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
              <li>日立 RAS-W22Kほか 据付説明書 https://www.kadenova.global/ja-jp/hitachi/support/raj/item/docs/ras_w22k_c_sue.pdf</li>
              <li>三菱電機 ルームエアコン据付説明書（JG79A863H01）https://dl.mitsubishielectric.co.jp/dl/ldg/wink/ssl/wink_doc/m_contents/wink/RAC_IM/jg79a863h01.pdf</li>
              <li>三菱電機「エアコン買替え時のポイント」https://www.mitsubishielectric.co.jp/home/kirigamine_user/replacement/</li>
              <li>シャープ ルームエアコン工事説明書（TINS-B951JBRZ）https://jp.sharp/support/air_con/doc/TINS-B951JBRZ.pdf</li>
              <li>富士通ゼネラル ルームエアコン据付説明書 https://www.fujitsu-general.com/jp/support/downloads/data/aircon/installation/inst-9332947182-01.pdf</li>
            </ul>
          </section>

          <section className="pb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">関連ガイド</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/cost/installation/", label: "エアコン取り付け費用の目安" },
                { href: "/guide/condo-installation/", label: "マンションでのエアコン取り付け" },
                { href: "/guide/pipe-reuse/", label: "エアコンの配管は再利用できるか" },
                { href: "/guide/piping-cover/", label: "エアコンの配管カバーは必要か" },
                { href: "/guide/installation-license/", label: "エアコン取り付けに必要な資格" },
                { href: "/guide/cockroach/", label: "エアコンからゴキブリが入る経路と対策" },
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
