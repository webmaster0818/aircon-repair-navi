import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "おそうじニコッとの料金・運営会社｜4か所27,610円のプランとエアコンクリーニング料金を公式で確認・名前の似た別会社との見分け方【2026年12月】",
  description:
    "おそうじニコッと（運営：NIKOTTO株式会社・旧すーちゃんクリーニング）のエアコンクリーニング（税込11,000円〜）、4か所27,610円のニコッとプラン、業務用の料金、キャンセル規定を公式で2026年12月24日に確認し、名前の似た別の事業者との見分け方もご説明します。",
  alternates: { canonical: "/company/osouji-nikotto/" },
};

const UPDATED = "2026年12月24日";
const CHECKED = "2026年12月24日確認";

const toc = [
  { id: "summary", label: "おそうじニコッとの概要" },
  { id: "company", label: "運営会社・基本情報" },
  { id: "distinguish", label: "名前の似た別の事業者との見分け方" },
  { id: "review", label: "口コミ・評判の確認結果" },
  { id: "price", label: "エアコンクリーニングの料金" },
  { id: "single", label: "浴室・キッチンなど場所ごとの料金" },
  { id: "plan", label: "ニコッとプラン・サンキュープラン" },
  { id: "area", label: "対応エリアと加盟店" },
  { id: "terms", label: "支払い・キャンセルの規定" },
  { id: "check", label: "依頼前にご確認いただきたい点" },
  { id: "faq", label: "よくある質問" },
  { id: "last", label: "まとめ" },
];

const faqs = [
  {
    q: "おそうじニコッとの口コミ・評判はどうですか？",
    a: "本店については、公式サイトの店舗ページにGoogleのクチコミとして4.0（114件）と表示されています（2026年12月18日の確認時は3.6・61件）。一方、ランディングページでは「Googleクチコミ 全件5つ星」として6件の声を紹介し、旧「すーちゃんクリーニング」時代の投稿を含むと注記しています（いずれも2026年12月24日確認）。評価の表示が異なるため、担当する加盟店のGoogleのクチコミを直接ご確認ください。",
  },
  {
    q: "おそうじニコッとのエアコンクリーニングはいくらですか？",
    a: "本部の公式サイトでは、壁掛けエアコンの基本料金を11,000円（税込）〜、お掃除機能付きエアコンは1台につき＋5,500円（税込）と案内しています。業務用は1〜2方向の天井カセット形27,500円、4方向の天井カセット形33,000円、天吊り形27,500円（いずれも税込）です。出張費・見積もり費用は0円です（2026年12月24日確認）。",
  },
  {
    q: "運営会社はどこですか？",
    a: "NIKOTTO株式会社（旧社名 Sun-Light-Group株式会社、代表取締役 鈴木史高、神奈川県平塚市錦町3-12-201 アスカビル、電話0467-80-2465）です。ハウスクリーニングのフランチャイズを運営しており、前身の「すーちゃんクリーニング」を2026年6月に「おそうじニコッと」へリブランディングしたと公式サイトに記載されています（2026年12月24日確認）。",
  },
  {
    q: "「ニコットホームサービス」や「ニコニコおそうじ」と同じ会社ですか？",
    a: "公式サイトに記載された会社名・電話番号・ドメインはそれぞれ異なります。おそうじニコッとはNIKOTTO株式会社（osoujinikotto.site）、ニコットホームサービスはニコットホームサービス株式会社（nikotto.jp）、ニコニコおそうじは2525株式会社（2525osouji.com）が運営と記載しています。当サイトでは各社の資本関係などは確認していません。口コミを調べる際は、掲載されている事業者の法人名をご確認ください（おそうじニコッと・ニコニコおそうじは2026年12月24日、ニコットホームサービスは2026年12月2日に確認）。",
  },
  {
    q: "汚れがひどい場合に追加料金はかかりますか？",
    a: "公式サイトの特定商取引法に基づく表記では、事前に伝えた料金以外の追加料金はなく、汚れの程度による追加料金もないと記載しています。ただし、駐車スペースがない場合の近隣コインパーキング代は利用者の負担です（2026年12月24日確認）。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "本部サイトの特定商取引法に基づく表記では、施工前のキャンセルは原則として料金が発生しないとしています。一方、ランディングページのよくある質問では、予約日前日までの連絡はキャンセル料なし、当日の自己都合や無断のキャンセルは料金の全額と記載しています（2026年12月24日確認）。予約時に担当加盟店へご確認ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "おそうじニコッとの料金・運営会社・依頼前の確認点",
  datePublished: "2026-12-02",
  dateModified: "2026-12-24",
  author: { "@type": "Organization", name: "エアコン修理ナビ編集部" },
  publisher: { "@type": "Organization", name: "エアコン修理ナビ" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const h2Cls = "text-2xl font-bold text-slate-900 border-l-4 border-sky-600 pl-4 mb-5";
const linkCls = "text-sky-700 underline underline-offset-2";

// もしもアフィリエイト p_id=7744（2026-12-07設置）。ASP支給コードをそのまま描画する（改変禁止。https: の付与・<a>内の文言・計測画像への alt="" 追加（site-precheck の alt 検査対応）のみ変更）
const MOSHIMO_NIKOTTO_HTML =
  '<a href="https://af.moshimo.com/af/c/click?a_id=5939218&p_id=7744&pc_id=22453&pl_id=96545" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>おそうじニコッとの公式サイトで問い合わせる</a><img src="https://i.moshimo.com/af/i/impression?a_id=5939218&p_id=7744&pc_id=22453&pl_id=96545" width="1" height="1" style="border:none;" loading="lazy" alt="">';

const moshimoBtnCls =
  "[&>a]:inline-flex [&>a]:items-center [&>a]:justify-center [&>a]:font-bold [&>a]:leading-[1.4] [&>a]:rounded-lg [&>a]:border [&>a]:border-[var(--color-cta)] [&>a]:bg-[var(--color-cta)] [&>a]:text-white [&>a]:px-8 [&>a]:py-3 [&>a:hover]:bg-[var(--color-cta-dark)] [&>a:hover]:border-[var(--color-cta-dark)] [&>img]:inline";

function OfficialButton() {
  return (
    <div className="mt-6 text-center">
      <div className={moshimoBtnCls} dangerouslySetInnerHTML={{ __html: MOSHIMO_NIKOTTO_HTML }} />
      <p className="mt-2 text-xs text-slate-500">出張費・見積もり費用は0円と公式サイトに記載されています（{CHECKED}）。</p>
      <p className="mt-1 text-xs text-slate-400">※本リンクはプロモーション（PR）です。</p>
    </div>
  );
}

function Table({ rows, head }: { rows: string[][]; head?: string[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-[0.95rem]">
        {head && (
          <thead>
            <tr className="bg-slate-100">
              {head.map((h) => (
                <th key={h} className="text-left font-semibold text-slate-700 px-4 py-3 border-b border-slate-200">{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
              <th className="min-w-[7rem] text-left align-top font-semibold text-slate-600 px-4 py-3 border-b border-slate-100">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} className="text-slate-700 align-top px-4 py-3 border-b border-slate-100 leading-7">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumb
        items={[
          { name: "業者一覧", href: "/ranking" },
          { name: "おそうじニコッと", href: "/company/osouji-nikotto/" },
        ]}
      />

      <article className="bg-white">
        <header className="max-w-3xl mx-auto px-5 pt-10 pb-6">
          <p className="text-sm font-semibold tracking-widest text-sky-700 mb-3">エアコンクリーニング業者の公式情報</p>
          <h1 className="text-[1.7rem] leading-snug md:text-[2.1rem] md:leading-tight font-bold text-slate-900">
            おそうじニコッとの料金・運営会社・依頼前の確認点
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
            <span>エアコン修理ナビ編集部</span>
            <span className="text-slate-300">|</span>
            <time dateTime="2026-12-24">最終更新：{UPDATED}</time>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-5 pt-2">
          <p className="text-[1.05rem] leading-8 text-slate-700">
            <strong className="font-semibold text-slate-900">おそうじニコッと</strong>は、NIKOTTO株式会社（神奈川県平塚市）が本部として運営するハウスクリーニングのフランチャイズです。好きな4か所を選べる「ニコッとプラン」と、エアコンクリーニングの単品メニューを用意しています。当サイトでは、本部の公式サイトとランディングページの記載を{CHECKED}し、料金・運営会社・規定を整理しました。
          </p>
          <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="font-bold text-sky-900 mb-2">おそうじニコッとの要点（{CHECKED}・税込）</p>
            <ul className="text-sm leading-7 text-slate-700 list-disc pl-5 space-y-1">
              <li>エアコンクリーニング：11,000円〜／台、お掃除機能付きは＋5,500円／台</li>
              <li>業務用：天井カセット1〜2方向27,500円、4方向33,000円、天吊り27,500円</li>
              <li>ニコッとプラン（好きな4か所まで。2〜4か所は同額）27,610円、サンキュープラン（好きな6か所）42,900円</li>
              <li>出張費・見積もり費用は0円、汚れの程度による追加料金なし。駐車場がない場合のコインパーキング代は利用者負担</li>
              <li>前身は「すーちゃんクリーニング」。2026年6月に現在の名称へリブランディング</li>
              <li>名前の似た別の事業者（ニコットホームサービス株式会社、ニコニコおそうじ）があるため、法人名で区別が必要</li>
            </ul>
          </div>
          <OfficialButton />
        </div>

        <nav aria-label="目次" className="max-w-3xl mx-auto px-5 mt-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-sm font-bold text-slate-700 mb-3 tracking-wide">目次</p>
            <ol className="space-y-2 text-[0.95rem] text-slate-700">
              {toc.map((t, i) => (
                <li key={t.id} className="flex gap-3">
                  <span className="text-sky-600 font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${t.id}`} className="hover:text-sky-700 hover:underline underline-offset-4">{t.label}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-5 mt-12 space-y-14">
          <section id="summary" className="scroll-mt-24">
            <h2 className={h2Cls}>おそうじニコッとの概要</h2>
            <p className="leading-8 text-slate-700">
              おそうじニコッとは、エアコン・浴室・キッチン・レンジフード・トイレ・洗面所などのハウスクリーニングを、全国の加盟店が地域ごとに担当する仕組みのサービスです。本部の公式サイトでは、事前に伝えた料金以外は受け取らない明朗会計と、出張費・見積もり費用0円を案内しています。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              エアコンクリーニングは単品（1台11,000円〜・税込）でも依頼でき、エアコンを含む複数の場所をまとめて依頼する場合は、4か所を選べるニコッとプランも選択肢になります。料金が公式サイトに明記されているため、依頼前に総額の見通しを立てやすいサービスです。
            </p>
          </section>

          <section id="company" className="scroll-mt-24">
            <h2 className={h2Cls}>運営会社・基本情報</h2>
            <Table
              rows={[
                ["サービス名", "おそうじニコッと（前身：すーちゃんクリーニング）"],
                ["運営会社", "NIKOTTO株式会社（旧社名：Sun-Light-Group株式会社）"],
                ["代表者", "代表取締役 鈴木 史高"],
                ["所在地", "神奈川県平塚市錦町3-12-201 アスカビル"],
                ["電話番号", "0467-80-2465（受付時間は担当加盟店により異なると記載）"],
                ["事業内容", "ハウスクリーニングのフランチャイズ運営"],
                ["リブランディング", "2026年6月に「すーちゃんクリーニング」から「おそうじニコッと」へ"],
                ["公式サイト", "osoujinikotto.site（本部）／osoujinikottolivelife.com（ランディングページ）"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              本部の公式サイトの「私たちについて」には、社名変更の経緯として、代表者が「一度資金難に陥り、事業を休業してお客様に大変なご迷惑をおかけした時期がありました」と記載しています。そのうえで、再起してリブランディングに合わせて社名をNIKOTTOに統一したと説明しています。当サイトでは、公式サイトが開示しているこの記載を要約して掲載しています。
            </p>
            <p className="mt-2 text-xs text-slate-500">
              出典：おそうじニコッと「私たちについて」https://osoujinikotto.site/company/ ・「特定商取引法に基づく表記」https://osoujinikotto.site/tokushoho/ （{CHECKED}）
            </p>
          </section>

          <section id="distinguish" className="scroll-mt-24">
            <h2 className={h2Cls}>名前の似た別の事業者との見分け方</h2>
            <p className="leading-8 text-slate-700 mb-4">
              「おそうじニコッと」で検索すると、名前の似た別の事業者のページや口コミも表示されます。当サイトで各社の公式サイトを確認したところ、運営会社名・電話番号・ドメインはそれぞれ異なっていました。口コミや料金を調べる際は、次の項目で区別してください。
            </p>
            <Table
              head={["サービス名", "公式サイトに記載の運営会社", "ドメイン", "電話番号（公式サイトの記載）"]}
              rows={[
                ["おそうじニコッと", "NIKOTTO株式会社（神奈川県平塚市錦町）", "osoujinikotto.site／osoujinikottolivelife.com", "0467-80-2465"],
                ["ニコットホームサービス", "ニコットホームサービス株式会社（不動産・リフォーム・電気水道工事・クリーニング。公式サイトに「平塚市内は出張費無料」と記載）", "nikotto.jp", "0463-68-7226"],
                ["ニコニコおそうじ", "2525株式会社（東京・川崎・横浜でハウスクリーニングを営業と記載）", "2525osouji.com", "—"],
                ["おそうじニコニコサービス", "運営会社名の記載は未確認（ユアマイスターの店舗ページに記載の所在地は神奈川県藤沢市羽鳥）", "—（口コミサイトに出店）", "—"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              ニコットホームサービスも神奈川県平塚市を拠点とする事業者で、名前の読みも近いため、特に混同しやすい組み合わせです。当サイトでは各社の資本関係や提携の有無は確認していないため、「別の法人である」ことのみを掲載しています。口コミサイトやマッチングサイトで評判を確認する際は、ページに表示されている事業者名（法人名）が「NIKOTTO株式会社」または「おそうじニコッと」の加盟店であるかをご確認ください。
            </p>
            <p className="mt-2 text-xs text-slate-500">
              出典：おそうじニコッと https://osoujinikotto.site/tokushoho/ ・ニコニコおそうじ https://2525osouji.com/ ・ユアマイスター「おそうじニコニコサービス」https://yourmystar.jp/suppliers/osouji-nikoniko/ （{CHECKED}）／ニコットホームサービス株式会社 https://nikotto.jp/ （2026年12月2日確認）
            </p>
          </section>

          <section id="review" className="scroll-mt-24">
            <h2 className={h2Cls}>口コミ・評判の確認結果</h2>
            <p className="leading-8 text-slate-700 mb-4">
              おそうじニコッとの評価は、公式サイトの中でも表示する場所によって数値が異なります。2026年6月に現在の名称になったブランドのため、表示されている評価には旧名称の時期の投稿が含まれる場合があります。当サイトでは口コミ本文の転載は行わず、件数と表示内容を整理しました。
            </p>
            <Table
              head={["掲載先", "評価・件数の表示", "確認できたこと"]}
              rows={[
                ["公式サイトの本店ページ", "4.0（114件）", "Googleのクチコミへのリンクとともに表示。2026年12月18日の確認時は3.6（61件）で、6日間で件数と評価の表示が変わりました（変わった理由の説明はありません）。ほかの加盟店は、加盟店一覧に評価の表示がありませんでした"],
                ["公式のランディングページ", "5.0「Googleクチコミ 全件5つ星」", "紹介は6件で、内容はエアコン・水まわり・換気扇など。旧「すーちゃんクリーニング」時代のGoogleクチコミを含むと注記"],
                ["公式のランディングページ", "お客様満足度98%", "自社アンケートと注記。調査の時期と回答数の記載はありません"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              「全件5つ星」がどの範囲の口コミを指すのかは、ランディングページに説明がありません。ご依頼の前に、担当する加盟店のGoogleのクチコミを新しい順に確認し、依頼したい場所と同じ作業の投稿があるかをご覧ください。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              「おそうじニコッと 口コミ」で検索すると、くらしのマーケットの346件（ニコットホームサービス株式会社）や、おうちにプロの10件・ユアマイスターの97件（おそうじニコニコサービス）も表示されます。いずれも別の事業者への口コミのため、おそうじニコッとの評価としては参考になりません。
            </p>
            <p className="mt-2 text-xs text-slate-500">
              出典：おそうじニコッと 本店 https://osoujinikotto.site/shops/honten/ ・ランディングページ https://www.osoujinikottolivelife.com/ ・くらしのマーケット https://curama.jp/895270729/review/ ・おうちにプロ https://ouchipro.com/corp/1462/review/ ・ユアマイスター https://yourmystar.jp/suppliers/osouji-nikoniko/reviews/ （{CHECKED}）
            </p>
          </section>

          <section id="price" className="scroll-mt-24">
            <h2 className={h2Cls}>エアコンクリーニングの料金</h2>
            <Table
              head={["メニュー", "料金（税込）"]}
              rows={[
                ["壁掛けエアコン（基本料金）", "11,000円〜／台"],
                ["お掃除機能付きエアコン", "基本料金＋5,500円／台（合計16,500円〜）"],
                ["業務用 天井カセット形（1〜2方向）", "27,500円"],
                ["業務用 天井カセット形（4方向）", "33,000円"],
                ["業務用 天吊り形", "27,500円"],
                ["出張費・見積もり費用", "0円"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              基本料金には、カバー（外装パネル）・ルーバー・フィルターの分解清掃と、ドレンパン・ファン・ドレンポンプ・フィルターカバーの清掃が含まれると案内しています。エアコンはすべて高圧洗浄機で洗浄する一方、モーター付きのルーバーは高圧洗浄ができないため拭き上げのみの対応です。防カビ・抗菌コートや室外機洗浄のメニューは、確認日時点でエアコンクリーニングのページに掲載されていませんでした。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              当サイトが確認した大手2社の天井埋め込みタイプの料金（おそうじ本舗27,500円・ダスキン34,100円〜）は<Link href="/cost/cleaning-fee/" className={linkCls}>エアコンクリーニング料金の比較</Link>に、壁掛けタイプ8社の公式料金は<Link href="/guide/cheap-cleaning/" className={linkCls}>エアコンクリーニングを安く頼む方法</Link>に掲載しています。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：おそうじニコッと「エアコンクリーニング」https://osoujinikotto.site/service/aircon-cleaning/ （{CHECKED}）</p>
            <OfficialButton />
          </section>

          <section id="single" className="scroll-mt-24">
            <h2 className={h2Cls}>浴室・キッチンなど場所ごとの料金</h2>
            <Table
              head={["場所", "基本料金（税込）", "主なオプション（税込）"]}
              rows={[
                ["浴室", "16,500円〜", "エプロン内部3,300円、浴室乾燥機の分解7,700円、鏡のポリッシャー研磨11,000円、追い焚き配管洗浄11,000円"],
                ["レンジフード", "11,000円〜", "完全分解清掃7,700円"],
                ["キッチン", "11,000円〜", "魚焼きグリル5,500円、壁面3,300円、天板1,100円、収納内部・表面3,300円"],
                ["トイレ", "11,000円〜", "タンク内部3,300円"],
                ["洗面所", "11,000円〜", "—"],
                ["フローリング", "11,000円〜（6畳まで）", "ワックス剥離1,650円／畳、ワックス2度塗り850円／畳"],
                ["窓サッシ", "11,000円〜（窓6枚まで）", "7枚目以降は1枚2,200円"],
                ["ベランダ・バルコニー", "11,000円〜（6畳サイズ）", "広い場合は1畳あたり1,100円を追加"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              11,000円〜の場所を4か所、単品で依頼すると合計は44,000円〜です。ニコッとプラン（27,610円）との差は16,390円になります。浴室を含む4か所では単品の合計が49,500円〜となり、差は21,890円です（当サイトで公式の料金から計算）。3か所の場合も単品の合計は33,000円〜となるため、ニコッとプランのほうが安くなる計算です。一方、プランの料金は2か所でも27,610円のため、11,000円〜の場所を2か所だけ依頼する場合は、単品の合計22,000円〜のほうが安くなります。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              汚れの程度による追加料金はないと案内していますが、エプロン内部やレンジフードの完全分解などは別料金のオプションです。見積もりの際に、希望する作業が基本料金に含まれるかをご確認ください。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：おそうじニコッと「サービス一覧」https://osoujinikotto.site/service/ と各サービスのページ（{CHECKED}）。オプションは一部を抜粋しています。</p>
          </section>

          <section id="plan" className="scroll-mt-24">
            <h2 className={h2Cls}>ニコッとプラン・サンキュープラン</h2>
            <Table
              head={["プラン", "選べる箇所数", "料金（税別）", "料金（税込）"]}
              rows={[
                ["ニコッとプラン", "4か所（2〜4か所のどれでも同額）", "25,100円", "27,610円"],
                ["サンキュープラン", "6か所", "39,000円", "42,900円"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              どちらのプランも、出張費・見積もり費用は無料、追加料金なし、最短即日対応と案内しています。ランディングページでは、選べる場所としてエアコン・キッチン（コンロ＋シンク）・レンジフード・浴室・トイレ・洗面所・ベランダ・窓ガラスとサッシ・フローリング（6帖）を挙げ、5か所目からは1か所＋7,000円（税別）、エアコンのお掃除機能付きは＋5,000円（税別）としています。表示金額は概算で、実際の料金は現地確認後に案内するとも記載しています。本店のページには、ニコッとプランを依頼する方を対象に、クーポン番号を伝えると2,510円引きになるクーポンも掲載されています（期限の記載はなく、ほかの加盟店で使えるかは明記されていません）。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              本部の公式サイトには「相模原市のエアコンクリーニング｜4台25,100円の安心プラン」という施工事例が掲載されています。ただし、プランのページにはエアコンを複数台選ぶ場合の条件が明記されていないため、エアコンを2台以上含めて依頼する場合は、見積もりの際にプランの適用可否をご確認ください。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：おそうじニコッと「ニコッとプラン」https://osoujinikotto.site/service/nikotto-plan/ ・ランディングページ https://www.osoujinikottolivelife.com/ ・「エアコンクリーニング」https://osoujinikotto.site/service/aircon-cleaning/ （{CHECKED}）</p>
          </section>

          <section id="area" className="scroll-mt-24">
            <h2 className={h2Cls}>対応エリアと加盟店</h2>
            <p className="leading-8 text-slate-700">
              おそうじニコッとは、全国の加盟店がそれぞれの地域を担当する仕組みです。本部の公式サイトの加盟店一覧には、確認日時点で、本店（神奈川県平塚市）、神奈川代理店（神奈川県秦野市）、千葉東京代理店（千葉県成田市）、愛知・岐阜代理店（愛知県名古屋市）、福井石川支社（福井県勝山市）、関西支店・東海支社（大阪府守口市）、大阪代理店（大阪府）、滋賀代理店（滋賀県）、大分代理店支店（大分県大分市）、北海道支社（札幌市中央区）の10店と、所在地の記載がない長崎・福岡熊本・宮崎・南関東の4店、合わせて14店が掲載されていました。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              対応エリアのページには47都道府県の市区町村が掲載され、ランディングページでは「全国（一部の離島・地域を除く）」としています。一方、加盟店の所在地は上記の地域に限られるため、近くに加盟店がない地域では、訪問できる日程を見積もりの際にご確認ください。お住まいの地域に担当店舗があるかは、公式サイトの対応エリアのページ（https://osoujinikotto.site/area/）でご確認ください。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：おそうじニコッと「加盟店一覧」https://osoujinikotto.site/shops/ ・トップページ https://osoujinikotto.site/ （{CHECKED}）</p>
          </section>

          <section id="terms" className="scroll-mt-24">
            <h2 className={h2Cls}>支払い・キャンセルの規定</h2>
            <Table
              head={["項目", "本部サイトの特定商取引法に基づく表記", "ランディングページの記載"]}
              rows={[
                ["支払い方法", "現金・クレジットカード等（担当加盟店により異なる）", "クレジットカード（事前決済）・銀行振込・現金（施工当日）"],
                ["支払い時期", "サービス提供後に現地で支払い（加盟店によっては事前決済）", "—"],
                ["キャンセル", "施工前のキャンセルは原則として料金なし", "予約日前日までの連絡はキャンセル料なし。当日の自己都合・無断のキャンセルは料金の全額"],
                ["返金", "施工後の返金は原則不可。施工品質に明らかな問題がある場合は無償の再施工等で対応", "—"],
              ]}
            />
            <p className="mt-4 leading-8 text-slate-700">
              キャンセルの扱いは、本部サイトとランディングページで記載が異なります。最終的なサービス内容・料金・支払い方法は担当加盟店との打ち合わせで確定すると本部サイトに記載されているため、予約の際にキャンセル規定もあわせてご確認ください。
            </p>
            <p className="mt-2 text-xs text-slate-500">出典：https://osoujinikotto.site/tokushoho/ ・https://www.osoujinikottolivelife.com/ （{CHECKED}）</p>
          </section>

          <section id="check" className="scroll-mt-24">
            <h2 className={h2Cls}>依頼前にご確認いただきたい点</h2>
            <ul className="space-y-3 text-slate-700 leading-7">
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>お掃除機能の有無で料金が5,500円（税込）変わります。リモコンや型番で確認してから見積もりを依頼すると、当日の料金変更を避けられます（見分け方は<Link href="/guide/auto-clean-function/" className={linkCls}>お掃除機能付きエアコンの解説</Link>）。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>駐車スペースがない場合、近隣のコインパーキング代は利用者の負担です。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>損害保険への加入はランディングページに「加入済み」と記載されています。補償の範囲は依頼時に担当加盟店へご確認ください。</span></li>
              <li className="flex gap-3"><span className="text-sky-600 font-bold shrink-0">・</span><span>作業範囲は事業者によって異なります。分解の範囲の違いは<Link href="/guide/disassembly-cleaning/" className={linkCls}>完全分解洗浄と通常洗浄の違い</Link>、依頼時のトラブルを避ける方法は<Link href="/guide/cleaning-failure/" className={linkCls}>エアコンクリーニングの失敗例と対策</Link>でご説明しています。</span></li>
            </ul>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className={h2Cls}>よくある質問</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f, i) => (
                <details key={i} className="group py-4">
                  <summary className="flex cursor-pointer items-start gap-3 font-semibold text-slate-800 list-none">
                    <span className="text-sky-600">Q.</span>
                    <span>{f.q}</span>
                  </summary>
                  <p className="mt-3 pl-7 text-slate-600 leading-7 text-[0.95rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="last" className="scroll-mt-24">
            <h2 className={h2Cls}>まとめ</h2>
            <p className="leading-8 text-slate-700">
              おそうじニコッとは、NIKOTTO株式会社が本部として運営するハウスクリーニングのフランチャイズで、エアコンクリーニングは1台11,000円〜（税込）、お掃除機能付きは＋5,500円（税込）です。出張費・見積もり費用が0円で、汚れの程度による追加料金もないと案内しているため、総額を事前に把握したい方に適しています。エアコンとほかの場所をまとめて頼む場合は、4か所27,610円（税込）のニコッとプランも検討できます。
            </p>
            <p className="mt-4 leading-8 text-slate-700">
              公式サイトの評価表示は、本店ページの4.0（114件）とランディングページの「全件5つ星」で異なります。名前の似た別の事業者もあるため、口コミを調べる際は法人名をご確認ください。また、キャンセル規定は本部サイトとランディングページで記載が異なるため、予約時に担当加盟店へご確認のうえ依頼することをおすすめします。
            </p>
            <div className="mt-8 rounded-2xl bg-[var(--color-brand)] p-7 text-center text-white">
              <p className="text-lg font-bold mb-2">エアコンのニオイ・汚れが気になる方へ</p>
              <p className="text-sky-100 text-sm mb-5">ご依頼前に、公式サイトにて最新の料金と担当地域をご確認ください。</p>
              <div
                className="[&>a]:inline-block [&>a]:rounded-full [&>a]:bg-white [&>a]:px-7 [&>a]:py-3 [&>a]:font-bold [&>a]:text-sky-800 [&>a:hover]:bg-sky-50 [&>img]:inline"
                dangerouslySetInnerHTML={{ __html: MOSHIMO_NIKOTTO_HTML }}
              />
              <p className="mt-3 text-xs text-sky-100">※本リンクはプロモーション（PR）です。</p>
            </div>
          </section>

          <section className="pb-16">
            <h2 className="text-lg font-bold text-slate-900 mb-4">関連ページ</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { href: "/guide/cheap-cleaning/", label: "エアコンクリーニングを安く頼む方法" },
                { href: "/cost/cleaning-fee/", label: "エアコンクリーニング料金の比較" },
                { href: "/company/osouji-kakumei/", label: "おそうじ革命の会社情報" },
                { href: "/company/kajitaku/", label: "カジタクの会社情報" },
                { href: "/company/happy-bears/", label: "ベアーズの会社情報" },
                { href: "/company/duskin-servicemaster/", label: "ダスキンの会社情報" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-slate-50 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
