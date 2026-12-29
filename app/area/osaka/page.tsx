import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import AffiliateBanner from "@/app/components/AffiliateBanner";
import FelmatBanner from "@/app/components/FelmatBanner";
import AffiliateOfficialButton from "@/app/components/AffiliateOfficialButton";
import { FelmatOfficialButton } from "@/app/components/FelmatBanner";

export const metadata: Metadata = {
  title:
    "【2026年最新】大阪のエアコン修理業者おすすめ7選｜料金・口コミの比較",
  description:
    "大阪府でエアコン修理・クリーニングを依頼できる業者7社を比較しています。全社の公式サイトを2026年8月10日に確認し、料金・受付時間・大阪の対応エリアを確認日とともに掲載しています。症状別の料金相場や、悪質業者によるトラブルの防止方法もご説明します。",
  alternates: { canonical: "/area/osaka" },
};

const SURVEY_DATE = "2026年8月10日";

/* ============ 掲載データ（全て2026-08-10公式調査値のみ） ============ */

type Company = {
  slug: string;
  badge: string; // h3先頭の【】内
  name: string;
  category: string;
  aff: "a8" | "felmat" | null;
  intro: (string | { em: string })[][]; // 段落ごとの文断片（emはマーカー強調）
  recommend: string[];
  table: [string, string][];
  reviewNote: string;
  officialNote?: string;
};

const repairCompanies: Company[] = [
  {
    slug: "aircon-trouble-center",
    badge: "24時間365日受付・全国対応",
    name: "エアコントラブルセンター",
    category: "エアコン修理（紹介型）",
    aff: "felmat",
    intro: [
      [
        "エアコントラブルセンターは、",
        { em: "全国2,000社の加盟店ネットワークを持つエアコン修理の受付窓口" },
        "です。公式サイトでは「全国どこでも対応」と案内されており、大阪府内の修理依頼も受け付けています。",
      ],
      [
        "受付は",
        { em: "24時間365日" },
        "です。公式サイトには「30分以内に駆け付けます」との案内もあり（地域・混雑状況により変動）、夏場に早急な対応を希望する場合に適した窓口です。料金は",
        { em: "修理8,800円〜（公式のサービス一覧に掲載の最低料金）" },
        "で、最終的な費用は現地見積もりで確定します。",
      ],
      [
        "なお、実際の施工は加盟店が行う紹介型サービスのため、作業品質や保証の細部は担当加盟店により異なります。施工前の見積もり内容は、書面やメールで残しておくことをおすすめします。",
      ],
    ],
    recommend: [
      "・当日・翌日中の修理を希望する方",
      "・夜間や休日にエアコンが故障し、受付先を探している方",
      "・メーカーや量販店の修理予約が数日〜数週間先と案内された方",
    ],
    table: [
      ["費用の目安", "修理8,800円〜（公式のサービス一覧に掲載の最低料金。最終費用は現地見積もりで確定）"],
      ["受付時間", "24時間365日（電話 050-5369-1348）"],
      ["大阪の対応", "公式サイトに「全国どこでも対応」と記載"],
      ["対応スピード", "公式サイトに「30分以内に駆け付けます」との案内あり"],
      ["運営形態", "紹介型（全国2,000社の加盟店が施工）"],
      ["確認日", SURVEY_DATE + "（公式サイト調査）"],
    ],
    reviewNote:
      "公式サイトに「出張費用・見積もり料金はいただいておりません」と明記されており、施工前のキャンセルは無料とされています。一方で、運営会社名・許認可の記載は公式サイトで確認できないため、依頼時には見積もり書面の確認をおすすめします。詳細は当サイトの個別レビューに掲載しています。",
  },
  {
    slug: "kurashi-market",
    badge: "大阪の修理事業者65店を比較",
    name: "くらしのマーケット",
    category: "マッチングサイト",
    aff: null,
    intro: [
      [
        "くらしのマーケットは、地域の事業者を料金と口コミで比較し、直接予約できるマッチングサイトです。",
        { em: "大阪府のエアコン修理カテゴリには68店舗が登録" },
        "されており、口コミは4,317件・平均4.87です（2026年10月25日時点。口コミは公式の「2026年10月時点」表示）。",
      ],
      [
        "事業者ごとに",
        { em: "税込料金・口コミ・評価・返信スピードを比較して選べる" },
        "点が特徴で、大阪市内の地域密着の事業者も多数登録されています。エアコンクリーニングのカテゴリでは大阪府内で740件の登録があり、壁掛けはおおむね8,000円台からの価格帯です。",
      ],
    ],
    recommend: [
      "・複数の業者を口コミと料金で比較してから決めたい方",
      "・地域密着の個人事業者に費用を抑えて依頼したい方",
      "・急ぎではなく、数日以内の都合の良い日時で予約したい方",
    ],
    table: [
      ["費用の目安", "ガス漏れ修理15,000〜19,500円／水漏れ修理15,000〜20,000円（公式の全国の相場・2026年12月23日時点）"],
      ["登録事業者", "大阪府のエアコン修理68店舗（2026年10月25日時点）・クリーニング740件（2026年8月時点）"],
      ["口コミ", "大阪府のエアコン修理で4,317件・平均4.87（公式の2026年10月時点の表示）"],
      ["予約方法", "Webで事業者を選び直接予約（メッセージでの相談可）"],
      ["確認日", SURVEY_DATE + "（大阪府ページ調査）"],
    ],
    reviewNote:
      "出店者が直接施工する方式です。損害賠償補償制度は2026年12月31日午後4時で終了します（2026年12月23日・公式確認）。補償の内容は予約前に各店舗へご確認ください。料金・品質は事業者ごとに異なるため、口コミ件数の多い事業者を選ぶことをおすすめします。",
  },
  {
    slug: "mitsumoa",
    badge: "大阪の修理プロ197人・無料一括見積もり",
    name: "ミツモア",
    category: "マッチングサイト",
    aff: null,
    intro: [
      [
        "ミツモアは、質問に回答すると最大5件の見積もりが届く一括見積もりサイトです。",
        { em: "大阪府のエアコン修理で紹介できるプロは197人" },
        "と表示されており、冷媒ガス漏れ修理・ガス補充の相場は13,000〜17,000円と掲載されています（2026年10月25日時点）。",
      ],
      [
        "見積もりを受け取った後に依頼するかどうかを選ぶことができ、",
        { em: "支払いが発生するのはプロに仕事を依頼するときだけ" },
        "と公式のよくある質問に記載されています（2026年10月24日確認）。複数社の金額と口コミを比較したい方に適しています。",
      ],
    ],
    recommend: [
      "・相場を把握してから依頼を決めたい方",
      "・複数社の見積もりを一度に集めたい方",
      "・口コミ・資格・実績を確認して自分で選びたい方",
    ],
    table: [
      ["費用の目安", "冷媒ガス漏れ修理・ガス補充13,000〜17,000円／ドレンホースの詰まり修理9,000〜12,500円（ミツモアの大阪府のページ・2026年10月25日時点）"],
      ["登録プロ", "大阪府のエアコン修理で紹介できるプロ197人（2026年10月25日時点）"],
      ["口コミ", "大阪府のエアコン修理で3,229件・平均4.8（2026年10月25日時点）"],
      ["見積もり", "無料・最大5件（支払いはプロに依頼するときだけと公式に記載）"],
      ["確認日", SURVEY_DATE + "（大阪府ページ調査）"],
    ],
    reviewNote:
      "見積もり後の依頼は任意です。公式のよくある質問に、アカウント登録や見積もり依頼に料金は発生せず、支払いが発生するのはプロに仕事を依頼するときだけと記載されています。",
  },
  {
    slug: "yamada-repair",
    badge: "なんばに大阪支社・家電量販店系",
    name: "ヤマダデンキ 出張修理（ヤマダテクニカルサービス）",
    category: "家電量販店系",
    aff: null,
    intro: [
      [
        "ヤマダデンキの出張修理を担う株式会社ヤマダテクニカルサービスは、",
        { em: "大阪市浪速区（LABI1 LIFE SELECTなんば店内）に大阪支社" },
        "を置いています。訪問修理事業とエアコンクリーニング事業を公式に掲げる、家電量販店系の窓口です。",
      ],
      [
        "他店で購入したエアコンも、出張修理の申込フォームに「他社購入」の選択肢があり、相談できます。ただし、",
        { em: "消費者向けの料金表は公式サイトに掲載されていない" },
        "ため、費用は申込時に確認が必要です。地域によっては出張修理に対応できない場合がある旨も、公式に明記されています。",
      ],
    ],
    recommend: [
      "・ヤマダデンキで購入したエアコンが故障した方（特に保証書をお持ちの方）",
      "・大手系列の窓口に依頼したい方",
      "・急ぎではなく、確実な手配を優先したい方",
    ],
    table: [
      ["費用の目安", "公式サイトに料金表の掲載なし（申込時に確認が必要）"],
      ["大阪拠点", "大阪支社: 大阪市浪速区難波中2-11-35 LABI1 LIFE SELECTなんば店内"],
      ["電話", "06-6536-8634（大阪支社代表番号）"],
      ["対応範囲", "訪問修理・エアコンクリーニング（他店購入品も相談可）"],
      ["確認日", SURVEY_DATE + "（yamada-ts.co.jp調査）"],
    ],
    reviewNote:
      "保証条件によっては自己負担が発生する場合があります。ヤマダの長期保証に加入している場合は、保証適用の可否を先に確認することで、費用を抑えられる可能性があります。",
  },
];

const cleaningCompanies: Company[] = [
  {
    slug: "osoji-labo",
    badge: "大阪密着・南船場拠点・100%自社作業",
    name: "おそうじLabo",
    category: "エアコンクリーニング（大阪密着）",
    aff: "felmat",
    intro: [
      [
        "おそうじLaboは、",
        { em: "大阪市中央区南船場に拠点を置く大阪密着のエアコンクリーニング専門業者" },
        "です。対応エリアは大阪市全域と東大阪・枚方・豊中・堺・吹田・高槻など府内約25市町、兵庫県の一部（尼崎・西宮・宝塚など）です。",
      ],
      [
        "公式サイトでは",
        { em: "「100%自社作業」で外注しない" },
        "と案内されており、作業品質のばらつきが生じにくい点が特徴です。料金はノーマルエアコンが",
        { em: "初回8,800円" },
        "、お掃除機能付きが初回17,000円で、大手より低い価格設定です。",
      ],
    ],
    recommend: [
      "・大阪市内・北摂・東大阪などで、地域の専門業者に依頼したい方",
      "・外注ではなく自社スタッフによる作業を希望する方",
      "・LINEで問い合わせたい方（24時間受付）",
    ],
    table: [
      ["費用の目安", "ノーマル初回8,800円／お掃除機能付き初回17,000円（2台目以降割引あり）"],
      ["受付時間", "電話10:00〜19:00（050-8893-3636）・LINEは24時間"],
      ["大阪の対応", "大阪市全域＋府内約25市町（＋兵庫県の一部）"],
      ["運営会社", "株式会社ペイストレージ（大阪市中央区南船場1-11-9）"],
      ["確認日", "2026年12月23日（公式サイト調査）"],
    ],
    reviewNote:
      "キャンセル・日時変更は前々日までにご連絡ください。前日のキャンセル・変更は見積もり料金の50%、当日は100%がキャンセル料としてかかり、不在で作業できなかった場合も同様と公式に明記されています（2026年12月23日確認）。お掃除機能付きの一部機種は一律27,000円、または対応不可のため、型番を事前にお伝えください。",
  },
  {
    slug: "seifu-ac",
    badge: "大阪本社・機種を問わない一律料金",
    name: "エアコンクリーニング清風",
    category: "エアコンクリーニング（専門店）",
    aff: "a8",
    intro: [
      [
        "清風は、",
        { em: "大阪市中央区南船場に本社を置くエアコンクリーニング専門店" },
        "です（運営: 株式会社アロン）。対応エリアとして大阪市24区・堺市をはじめ府内約35市町を公式に列挙しており、大阪を本拠地としています。",
      ],
      [
        "料金は",
        { em: "家庭用壁掛け13,200円・お掃除機能付き18,700円で、機種を問わない一律制" },
        "です。見積もり後の追加料金が発生しにくい料金体系が特徴で、専門店として年間3万台の実績を掲げています。",
      ],
    ],
    recommend: [
      "・機種による追加料金のない料金体系で依頼したい方",
      "・お掃除機能付きなど、構造が複雑な機種のクリーニングを依頼したい方",
      "・大阪に本社を置く専門店に依頼したい方",
    ],
    table: [
      ["費用の目安", "壁掛け13,200円／お掃除機能付き18,700円／天井埋込26,400円（税込・一律）"],
      ["受付時間", "0120-770-102（月〜金9:00〜18:00・サービス実施は年末年始除き無休）"],
      ["大阪の対応", "大阪市24区・堺市ほか府内約35市町を公式に列挙"],
      ["運営会社", "株式会社アロン（大阪市中央区南船場1-7-8）"],
      ["確認日", SURVEY_DATE + "（公式サイト調査）"],
    ],
    reviewNote:
      "キャンセルは前日正午（12時）まで無料で、それ以降は全額のキャンセル料がかかると公式料金ページに明記されています。受付は平日のみのため、希望日がある場合は早めのご相談をおすすめします。",
  },
  {
    slug: "duskin-servicemaster",
    badge: "大阪府内104店舗・全国大手",
    name: "ダスキン サービスマスター",
    category: "エアコンクリーニング（全国大手）",
    aff: "a8",
    intro: [
      [
        "ダスキンは",
        { em: "大阪府内に104店舗（全事業）を展開する全国大手" },
        "で、47都道府県すべてに店舗があります。エアコンクリーニングは内部を分解洗浄するサービスで、カビ・ホコリによるニオイや効きの低下の改善を図ります。",
      ],
      [
        "料金は壁掛け1台15,400円で、このページで紹介している清風（13,200円）より高めの設定です。仕上がりに満足できない場合にやり直す",
        { em: "「満足の保証」" },
        "があります（申し出は実施日を含む3日以内・土日祝を除く）。ご実家など離れた場所の手配にも利用しやすいサービスです。",
      ],
    ],
    recommend: [
      "・価格より大手の品質・サポート体制を優先したい方",
      "・離れて暮らすご家族の住まいのクリーニングを手配したい方",
      "・抗菌コートや室外機洗浄もあわせて依頼したい方",
    ],
    table: [
      ["費用の目安", "壁掛け15,400円／お掃除機能付き26,400円／室外機6,600円（税込）"],
      ["受付", "0120-100-309（Web申込あり・要予約型）"],
      ["大阪の対応", "大阪府内104店舗（全事業・地域の加盟店が担当）"],
      ["特記事項", "実際の作業は地域の加盟店が担当（店舗により対応状況が異なる場合あり）"],
      ["確認日", SURVEY_DATE + "（公式サイト調査）"],
    ],
    reviewNote:
      "駐車スペースの確保が必要であること（ない場合は有料駐車場を利用）、対象は幅120cm未満のエアコンであること、土日祝・夜間は追加費用が生じる場合があることなどの条件が、公式に案内されています。",
  },
];

/* ============ FAQ ============ */

const faqs = [
  {
    q: "大阪のエアコン修理の料金相場はどのくらいですか？",
    a: "ミツモアの大阪府のページでは、冷媒ガス漏れ修理・ガス補充の相場が13,000〜17,000円、ドレンホースの詰まり修理が9,000〜12,500円と掲載されています（2026年10月25日時点）。くらしのマーケットは公式コラムで、全国の相場をガス漏れ修理16,000〜19,000円・水漏れ修理11,000〜20,000円と案内しています（2023年8月時点）。症状により費用に幅があるため、施工前に総額の見積もりを書面でご確認ください。",
  },
  {
    q: "大阪で即日対応が可能なエアコン修理業者はありますか？",
    a: "エアコントラブルセンターは24時間365日受付で、公式サイトに「30分以内に駆け付けます」との案内があります（地域・混雑状況により変動）。ただし、7〜8月の繁忙期はどの業者も混み合うため、早い時間帯のご連絡をおすすめします。",
  },
  {
    q: "修理とクリーニングのどちらを依頼すべきか判断できません。",
    a: "「冷えない・ニオイがする・水漏れ」は、フィルターや内部の汚れが原因の場合があり、その場合はクリーニング（8,800円〜）で改善することがあります。「電源が入らない・エラーコードが出る・異音がする」は故障の可能性が高く、修理が必要です。見分け方は、当サイトの症状別ページでご説明しています。",
  },
  {
    q: "悪質なエアコン修理業者を避ける方法を教えてください。",
    a: "国民生活センターが2026年6月に注意喚起したとおり、ネット広告の「安い」「即日対応」といった表示のみで選ばず、①具体的な症状と作業内容の確認、②複数業者の比較、③総額の書面での確認を行うことが有効です。トラブルの際は、消費者ホットライン188（大阪市消費者センター 06-6614-7521）に相談できます。",
  },
  {
    q: "賃貸マンションのエアコンが故障した場合、費用は誰が負担しますか？",
    a: "備え付け（設備扱い）のエアコンであれば、原則として大家さん・管理会社の負担です。自己判断で業者を手配すると費用を自己負担することになるおそれがあるため、まず管理会社にご連絡ください。前の入居者が残した「残置物」扱いの場合や、ご自身で設置した場合は、入居者の負担となるのが一般的です。",
  },
];

/* ============ UI部品（BEST-FITエリア記事のUIをサイト配色で再現） ============ */

function CompanyHeading({ rank, badge, name, category }: { rank: number; badge: string; name: string; category: string }) {
  return (
    <h3 className="relative pb-3 mb-5 mt-12 text-lg md:text-xl font-bold leading-snug tracking-wide border-b-4 border-slate-200">
      <span className="inline-flex items-center justify-center w-8 h-8 mr-2 rounded-full bg-[var(--color-brand)] text-white text-base align-middle">
        {rank}
      </span>
      【{badge}】{name} <span className="text-sm font-semibold text-slate-500">/ {category}</span>
      <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
    </h3>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="relative pl-4 mt-8 mb-3 font-bold text-base md:text-lg leading-snug tracking-wide">
      <span className="absolute left-0 top-0 bottom-0 w-[4px] rounded-l-[2px] bg-[var(--color-cta)]" />
      {children}
    </h4>
  );
}

function Em({ children }: { children: React.ReactNode }) {
  return (
    <strong className="font-bold underline decoration-orange-300 decoration-[3px] underline-offset-4">
      {children}
    </strong>
  );
}

function CompanyBlock({ c, rank }: { c: Company; rank: number }) {
  return (
    <div id={c.slug}>
      <CompanyHeading rank={rank} badge={c.badge} name={c.name} category={c.category} />

      {/* アフィリ画像バナー（BEST-FITの店舗画像スロットに相当） */}
      {c.aff === "a8" && (
        <AffiliateBanner slug={c.slug} heading={`${c.name} 公式サイト`} />
      )}
      {c.aff === "felmat" && (
        <FelmatBanner slug={c.slug} heading={`${c.name} 公式サイト`} />
      )}

      {/* 紹介文 */}
      <div className="text-[14px] md:text-[15px] leading-[1.9] tracking-wide text-[#333333] space-y-4">
        {c.intro.map((para, i) => (
          <p key={i}>
            {para.map((frag, j) =>
              typeof frag === "string" ? (
                <span key={j}>{frag}</span>
              ) : (
                <Em key={j}>{frag.em}</Em>
              )
            )}
          </p>
        ))}
      </div>

      {/* おすすめする方 */}
      <SubHeading>おすすめする方</SubHeading>
      <div className="rounded-lg border border-sky-100 bg-sky-50/60 px-5 md:px-6 py-4">
        <p className="whitespace-pre-line text-[13px] md:text-[14px] leading-[1.9] tracking-wide text-[#333333]">
          {c.recommend.join("\n")}
        </p>
      </div>

      {/* 料金・対応情報 */}
      <SubHeading>料金・大阪の対応情報</SubHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[13px] md:text-[14px]">
          <tbody>
            {c.table.map(([th, td], i) => (
              <tr key={i}>
                <th className="border border-[#D9D9D9] whitespace-nowrap bg-[#EFEFEF] px-4 md:px-6 py-2 text-left font-bold text-[#333333]">
                  {th}
                </th>
                <td className="border border-[#D9D9D9] whitespace-pre-line px-4 md:px-6 py-2 leading-[1.8] text-[#333333]">
                  {td}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 口コミ・注意点 */}
      <SubHeading>ご利用前の確認事項</SubHeading>
      <p className="text-[13px] md:text-[14px] leading-[1.9] tracking-wide text-[#333333]">
        {c.reviewNote}
        {" "}
        <Link href={`/company/${c.slug}/`} className="text-sky-600 font-semibold hover:underline">
          → {c.name}の詳細レビューを見る
        </Link>
      </p>

      {/* CTAボタン */}
      <div className="mt-5 mb-2 text-center">
        {c.aff === "a8" && <AffiliateOfficialButton slug={c.slug} className="inline-block" />}
        {c.aff === "felmat" && <FelmatOfficialButton slug={c.slug} />}
      </div>
    </div>
  );
}

/* ============ ページ本体 ============ */

export default function OsakaAreaPage() {
  const all = [...repairCompanies, ...cleaningCompanies];
  return (
    <main>
      <Breadcrumb
        items={[
          { name: "エリア別", href: "/area/osaka/" },
          { name: "大阪のエアコン修理業者", href: "/area/osaka/" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold leading-snug tracking-wide mb-4">
            【2026年最新】大阪のエアコン修理業者おすすめ7選
            <br className="hidden md:block" />
            料金・口コミの比較
          </h1>
          <p className="text-[14px] md:text-[15px] leading-[1.9] text-slate-600">
            大阪府でエアコンの修理・クリーニングを依頼できる7社を、
            <strong>全社の公式サイトを{SURVEY_DATE}に確認</strong>
            したうえで比較しています。料金・受付時間・大阪の対応エリアは、いずれも公式情報にもとづき、確認日を記載しています。
            国民生活センターが2026年6月に注意喚起した「ネット広告型の修理トラブル」の防止方法もあわせてご説明します。
          </p>
          <p className="mt-3 text-[11px] text-slate-400">本ページはプロモーション（PR）を含みます。</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* 早見比較表 */}
        <h2 className="relative pb-3 mt-10 mb-6 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          大阪で依頼できる7社の比較一覧
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px] md:text-[13px]">
            <thead>
              <tr>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">業者名</th>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">タイプ</th>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">費用の目安</th>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">大阪の対応</th>
              </tr>
            </thead>
            <tbody>
              {all.map((c) => (
                <tr key={c.slug}>
                  <td className="border border-[#D9D9D9] px-3 py-2 font-semibold whitespace-nowrap">
                    <a href={`#${c.slug}`} className="text-sky-600 hover:underline">
                      {c.name}
                    </a>
                  </td>
                  <td className="border border-[#D9D9D9] px-3 py-2 whitespace-nowrap">{c.category}</td>
                  <td className="border border-[#D9D9D9] px-3 py-2">{c.table[0][1]}</td>
                  <td className="border border-[#D9D9D9] px-3 py-2">{c.table.find(([k]) => k.includes("大阪"))?.[1] ?? c.table[1][1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">
          ※各社の公式サイト・掲載ページの{SURVEY_DATE}時点の確認値です。最新の料金・対応可否は、各社の公式サイトにてご確認ください。
        </p>

        {/* 修理セクション */}
        <h2 className="relative pb-3 mt-14 mb-2 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          大阪でエアコン修理を依頼できる業者4選
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <p className="text-[13px] md:text-[14px] leading-[1.8] text-slate-600">
          「電源が入らない」「エラーコードが出る」「異音がする」など故障が疑われる場合は、修理に対応する業者・窓口へご依頼ください。
        </p>
        {repairCompanies.map((c, i) => (
          <CompanyBlock key={c.slug} c={c} rank={i + 1} />
        ))}

        {/* クリーニングセクション */}
        <h2 className="relative pb-3 mt-16 mb-2 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          大阪のクリーニング業者3選（クリーニングで改善する症状）
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <div className="mt-4 rounded-lg border-2 border-orange-200 bg-orange-50/60 px-5 py-4 text-[13px] md:text-[14px] leading-[1.8]">
          <p className="font-bold text-orange-600 mb-1">修理を依頼する前の確認事項</p>
          <p>
            「冷えが弱い」「カビ臭い」「送風口から水が飛ぶ」といった症状は、内部のカビ・ホコリの詰まりが原因の場合があります。
            その場合は、修理ではなく<strong>クリーニング（8,800円〜）で改善する</strong>ことがあり、費用も抑えられます。
            見分け方は<Link href="/symptom/not-cooling/" className="text-sky-600 font-semibold hover:underline">症状別ページ</Link>でご説明しています。
          </p>
        </div>
        {cleaningCompanies.map((c, i) => (
          <CompanyBlock key={c.slug} c={c} rank={i + 1} />
        ))}

        {/* 症状別料金相場 */}
        <h2 className="relative pb-3 mt-16 mb-6 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          大阪のエアコン修理 症状別の料金相場
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <p className="text-[13px] md:text-[14px] leading-[1.8] text-slate-600 mb-4">
          マッチングサイト2社が公表している相場です。ミツモアは大阪府のページの掲載値（2026年10月25日時点）、くらしのマーケットのガス漏れ・水漏れは公式コラムの全国の相場（2023年8月時点・2026年10月25日確認）で、大阪だけの値ではありません。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px] md:text-[13px]">
            <thead>
              <tr>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">症状・作業</th>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">くらしのマーケット</th>
                <th className="border border-[#D9D9D9] bg-[#EFEFEF] px-3 py-2 whitespace-nowrap">ミツモア掲載相場</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-[#D9D9D9] px-3 py-2 font-semibold">ガス漏れ修理</td>
                <td className="border border-[#D9D9D9] px-3 py-2">16,000〜19,000円（全国・2023年8月時点）</td>
                <td className="border border-[#D9D9D9] px-3 py-2 whitespace-pre-line">13,000〜17,000円</td>
              </tr>
              <tr>
                <td className="border border-[#D9D9D9] px-3 py-2 font-semibold">水漏れ修理</td>
                <td className="border border-[#D9D9D9] px-3 py-2">11,000〜20,000円（全国・2023年8月時点）</td>
                <td className="border border-[#D9D9D9] px-3 py-2">ドレンホース詰まり 9,000〜12,500円</td>
              </tr>
              <tr>
                <td className="border border-[#D9D9D9] px-3 py-2 font-semibold">クリーニング（壁掛け）</td>
                <td className="border border-[#D9D9D9] px-3 py-2">6,000円〜（大阪の最安掲載値）</td>
                <td className="border border-[#D9D9D9] px-3 py-2">7,000〜8,800円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">
          ※両社の大阪府ページに{SURVEY_DATE}時点で表示されていた相場です。実際の費用は症状・機種・事業者により変動します。詳しくは
          <Link href="/cost/repair-price/" className="text-sky-600 hover:underline">修理費用の相場</Link>をご覧ください。
        </p>

        {/* 注意喚起 */}
        <h2 className="relative pb-3 mt-16 mb-6 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          エアコン修理に関する相談件数は2025年度に2021年度の2倍以上に増えています
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <div className="text-[13px] md:text-[14px] leading-[1.9] tracking-wide text-[#333333] space-y-4">
          <p>
            国民生活センターは2026年6月3日、「エアコン修理のトラブルに注意！」という注意喚起を公表しました。
            全国の消費生活センターに寄せられたエアコン修理の相談は
            <Em>2021年度の451件から2025年度は1,251件へと、2倍以上に増加</Em>
            しています。大阪市消費者センターも、同様の内容を注意喚起として掲載しています（いずれも{SURVEY_DATE}確認）。
          </p>
          <p>典型的なトラブルは、「ネット検索した即日対応業者に依頼し、高額料金を支払ったが直っていない」「再修理を頼みたいが業者と連絡が取れない」というものです。トラブルを防ぐためのポイントは次の3つです。</p>
          <div className="rounded-lg border border-sky-100 bg-sky-50/60 px-5 py-4">
            <p className="whitespace-pre-line leading-[2.0]">
              {"① 依頼前に症状と作業内容を具体的に確認する\n② 1社で即決せず、複数の業者・相場と比較する\n③ 作業前に総額の見積もりを書面（メール可）で受け取る"}
            </p>
          </div>
          <p>
            本ページに掲載している各社の料金・条件には、確認日を記載しています。トラブルの際は
            <strong>消費者ホットライン188</strong>（大阪市消費者センター: 06-6614-7521）に相談できます。
            <span className="text-[11px] text-slate-400">
              （出典: 国民生活センター 2026年6月3日公表・大阪市消費者センター掲載ページ、{SURVEY_DATE}確認）
            </span>
          </p>
        </div>

        {/* テーマ別 */}
        <h2 className="relative pb-3 mt-16 mb-6 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          目的別の大阪のエアコン業者の選び方
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <div className="grid md:grid-cols-2 gap-4 text-[13px] md:text-[14px] leading-[1.8]">
          <div className="rounded-lg border border-slate-200 p-5">
            <p className="font-bold text-sky-600 mb-2">当日中の修理を希望する場合</p>
            <p>
              24時間365日受付の<a href="#aircon-trouble-center" className="text-sky-600 font-semibold hover:underline">エアコントラブルセンター</a>をおすすめします。
              公式サイトに「30分以内に駆け付けます」との案内があります（混雑状況により変動）。
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <p className="font-bold text-sky-600 mb-2">大阪の地域密着の業者に依頼したい場合</p>
            <p>
              大阪密着の<a href="#osoji-labo" className="text-sky-600 font-semibold hover:underline">おそうじLabo</a>（クリーニング）や、
              <a href="#kurashi-market" className="text-sky-600 font-semibold hover:underline">くらしのマーケット</a>で大阪の事業者65店を比較できます。
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <p className="font-bold text-sky-600 mb-2">大手の窓口に依頼したい場合</p>
            <p>
              大阪府内104店舗の<a href="#duskin-servicemaster" className="text-sky-600 font-semibold hover:underline">ダスキン</a>、
              なんばに大阪支社がある<a href="#yamada-repair" className="text-sky-600 font-semibold hover:underline">ヤマダデンキ出張修理</a>があります。
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <p className="font-bold text-sky-600 mb-2">料金を比較して費用を抑えたい場合</p>
            <p>
              <a href="#mitsumoa" className="text-sky-600 font-semibold hover:underline">ミツモア</a>で最大5件の無料見積もりを取得できます。
              一律料金の<a href="#seifu-ac" className="text-sky-600 font-semibold hover:underline">清風</a>も選択肢となります。
            </p>
          </div>
        </div>

        {/* FAQ */}
        <h2 className="relative pb-3 mt-16 mb-6 text-xl md:text-2xl font-bold tracking-wide border-b-4 border-slate-200">
          大阪のエアコン修理 よくある質問
          <span className="absolute left-0 bottom-[-4px] h-[4px] w-[120px] rounded-l-[2px] bg-[var(--color-brand)]" />
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={i} className="rounded-lg border border-slate-200 bg-white group">
              <summary className="px-5 py-4 cursor-pointer font-bold text-[14px] md:text-[15px] hover:bg-slate-50">
                Q{i + 1}. {f.q}
              </summary>
              <div className="px-5 pb-4 pt-2 text-[13px] md:text-[14px] leading-[1.9] text-[#333333] border-t border-slate-100">
                {f.a}
              </div>
            </details>
          ))}
        </div>

        {/* 関連リンク */}
        <div className="mt-14 rounded-xl bg-slate-50 p-6">
          <p className="font-bold mb-3">関連ページ</p>
          <ul className="space-y-2 text-[13px] md:text-[14px]">
            <li>
              <Link href="/ranking/" className="text-sky-600 font-semibold hover:underline">エアコン修理業者おすすめランキング【全国版】</Link>
            </li>
            <li>
              <Link href="/cost/repair-price/" className="text-sky-600 font-semibold hover:underline">エアコン修理の料金相場</Link>
            </li>
            <li>
              <Link href="/guide/busy-season/" className="text-sky-600 font-semibold hover:underline">エアコン修理の繁忙期カレンダー（待ち日数の目安）</Link>
            </li>
            <li>
              <Link href="/cost/replace-vs-repair/" className="text-sky-600 font-semibold hover:underline">修理と買い替えの判断基準</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* JSON-LD */}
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
    </main>
  );
}
