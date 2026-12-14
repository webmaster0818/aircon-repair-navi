// 複数キャンペーンの期間表示・非表示制御 (期間3つに対応)
(function () {
  // 閲覧しているデバイスの現在時刻を取得し、JSTに変換 (一度だけ実行)
  const now = new Date();
  const jstNow = new Date(now.toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" }));

  // 現在の日付の「日」を取得
  const todayDate = jstNow.getDate();

  // ------------------------------------------------------------------
  // 【設定箇所】: 各キャンペーン期間内かどうかを判定する関数
  // ------------------------------------------------------------------

  const isWithinPeriod = (campaignId) => {
    switch (campaignId) {
      case "thanksday":
        // 1. お客さま感謝デー: 毎月19日、20日、29日、30日
        return [19, 20, 29, 30].includes(todayDate);

      case "thanksday202602s":
        // 1-1. お客さま感謝デー通常時　2月用バナー表示切替: 固定期間 ( 〜 2026/02/26 23:59:59)
        const thanksday202602sStart = new Date("2025-10-06T00:00:00+09:00");
        const thanksday202602sEnd = new Date("2026-02-26T09:59:59+09:00");
        return (jstNow >= thanksday202602sStart && jstNow <= thanksday202602sEnd);

      case "thanksday202602h":
        // 1-2. お客さま感謝デー通常時　2月用バナー表示切替: 固定期間 (2026/03/01 0:00:00 〜 )
        const thanksday202602hStart = new Date("2026-03-01T00:00:00+09:00");
        const thanksday202602hEnd = new Date("2028-02-26T09:59:59+09:00");
        return (jstNow >= thanksday202602hStart && jstNow <= thanksday202602hEnd);

      case "aircon":
        // 2. エアコンCP: 固定期間 (2026/03/04 14:00:00 〜 )
        const airconStart = new Date("2026-03-04T14:00:00+09:00");
        const airconEnd = new Date("2026-06-30T23:59:59+09:00");
        return (jstNow >= airconStart && jstNow <= airconEnd);

      case "aircon_thanks_before":
        // 2-1. エアコンCP: 感謝デー前期間 (2025/10/08 0:00:00 〜 2026/02/02 23:59:59)
        const airconBeStart = new Date("2025-10-06T11:00:00+09:00");
        const airconBeEnd = new Date("2025-10-28T23:59:59+09:00");
        return (jstNow >= airconBeStart && jstNow <= airconBeEnd);

      case "aircon_thanks_after":
        // 2-2. エアコンCP　感謝デー後: 固定期間 (2025/10/08 0:00:00 〜 2026/02/02 23:59:59)
        const airconAftart = new Date("2025-10-31T00:00:00+09:00");
        const airconAfEnd = new Date("2026-02-02T23:59:59+09:00");
        return (jstNow >= airconAftart && jstNow <= airconAfEnd);

      case "airconset20260701":
        // エアコンセット割　通常販売開始 (2026/07/01 00:00:00 〜)
        const airconset20260701Start = new Date("2026-07-01T00:00:00+09:00");
        const airconset20260701End = new Date("2099-09-21T23:59:59+09:00");
        return (jstNow >= airconset20260701Start && jstNow <= airconset20260701End);

      case "clothes13":
        // 3. 衣類10＋3CP: 固定期間 (2026/03/11 11:00:00 〜 )
        const clothes13Start = new Date("2026-03-11T11:00:00+09:00");
        const clothes13End = new Date("2026-06-01T23:59:59+09:00");
        return (jstNow >= clothes13Start && jstNow <= clothes13End);

      case "washer":
        // 4. 洗濯機CP: 固定期間 (2026/03/19 11:00:00 〜 2026/06/22 23:59:59)
        const futonhokanStart = new Date("2026-03-19T11:00:00+09:00");
        const futonhokanEnd = new Date("2026-06-22T23:59:59+09:00");
        return (jstNow >= futonhokanStart && jstNow <= futonhokanEnd);

      case "umou":
        // 5. 羽毛布団CP: 固定期間 ( 〜 2025/11/10 23:59:59)
        const umouStart = new Date("2025-10-06T11:00:00+09:00");
        const umouEnd = new Date("2025-11-10T23:59:59+09:00");
        return (jstNow >= umouStart && jstNow <= umouEnd);

      case "boudani":
        // 6. 防ダニ無料CP: 固定期間 (2025/11/13 0:00:00 〜 2026/02/02 23:59:59)
        const boudaniStart = new Date("2025-11-13T11:00:00+09:00");
        const boudaniEnd = new Date("2026-01-06T23:59:59+09:00");
        return (jstNow >= boudaniStart && jstNow <= boudaniEnd);

      case "osouji":
        // 7. 大掃除CP: 固定期間 (2025/10/23 0:00:00 〜 2025/12/22 23:59:59)
        const osoujiStart = new Date("2025-10-23T11:00:00+09:00");
        const osoujiEnd = new Date("2025-12-22T23:59:59+09:00");
        return (jstNow >= osoujiStart && jstNow <= osoujiEnd);

      case "grandfes":
        // 8. 大創業祭: 固定期間 (2026/02/05 13:00:00 〜 2026/03/02 23:59:59)
        const grandfesStart = new Date("2026-02-05T13:00:00+09:00");
        const grandfesEnd = new Date("2026-03-02T23:59:59+09:00");
        return (jstNow >= grandfesStart && jstNow <= grandfesEnd);

      case "grandfes_limit":
        // 新規バナー消去用（判定ロジックは大創業祭と同じ）
        const gLimitStart = new Date("2026-02-05T13:00:00+09:00");
        const gLimitEnd = new Date("2026-03-02T23:59:59+09:00");
        return (jstNow >= gLimitStart && jstNow <= gLimitEnd);

      case "dccp":
        // 9. プレミアム衣類＆手洗いダウンキャンペーン: 固定期間 (2025/12/04 11:00:00 〜 2026/02/03 23:59:59)
        const dccpStart = new Date("2025-12-04T11:00:00+09:00");
        const dccpEnd = new Date("2026-02-03T23:59:59+09:00");
        return (jstNow >= dccpStart && jstNow <= dccpEnd);

      case "dccp_top1":
        // 9. プレミアム衣類＆手洗いダウンキャンペーン: 固定期間 (2025/12/04 11:00:00 〜 2026/02/03 23:59:59)
        const dccp_top1Start = new Date("2025-12-04T11:00:00+09:00");
        const dccp_top1End = new Date("2026-01-28T23:59:59+09:00");
        return (jstNow >= dccp_top1Start && jstNow <= dccp_top1End);

      case "dccp_top2":
        // 9. プレミアム衣類＆手洗いダウンキャンペーン: 固定期間 (2025/12/04 11:00:00 〜 2026/02/03 23:59:59)
        const dccp_top2Start = new Date("2026-01-31T00:00:00+09:00");
        const dccp_top2End = new Date("2026-02-03T23:59:59+09:00");
        return (jstNow >= dccp_top2Start && jstNow <= dccp_top2End);

      case "aeonpay":
        // 10. イオンペイ キャンペーン: 固定期間 (2025/12/06 00:00:00 〜 2025/12/14 23:59:59)
        const aeonpayStart = new Date("2025-12-06T00:00:00+09:00");
        const aeonpayEnd = new Date("2025-12-14T23:59:59+09:00");
        return (jstNow >= aeonpayStart && jstNow <= aeonpayEnd);

      case "vacancy":
        // 11. 空室 キャンペーン: 固定期間 (2026/01/05 10:00:00 〜 2026/03/31 23:59:59)
        const vacancyStart = new Date("2026-01-05T10:00:00+09:00");
        const vacancyEnd = new Date("2026-03-31T23:59:59+09:00");
        return (jstNow >= vacancyStart && jstNow <= vacancyEnd);

      case "newitem2026":
        // 12. 新商品: 固定期間 (2026/02/05 13:00:00 〜)
        const newitem2026Start = new Date("2026-02-05T13:00:00+09:00");
        const newitem2026End = new Date("9999-03-31T23:59:59+09:00");
        return (jstNow >= newitem2026Start && jstNow <= newitem2026End);

      case "newitem202603":
        // 12. 新商品: 固定期間 (2026/03/09 14:00:00 〜)
        const newitem202603Start = new Date("2026-03-09T14:00:00+09:00");
        const newitem202603End = new Date("9999-03-31T23:59:59+09:00");
        return (jstNow >= newitem202603Start && jstNow <= newitem202603End);

      case "hokan202604":
        // 14. 布団クリーニング＆リフォーム保管料無料CP (2026/04/16 11:00:00 〜 2026/06/30 23:59:59)
        const hokan202604Start = new Date("2026-04-16T11:00:00+09:00");
        const hokan2026043End = new Date("2026-06-30T23:59:59+09:00");
        return (jstNow >= hokan202604Start && jstNow <= hokan2026043End);

      case "hokan202604_nothanks":
        // hokan202604期間中 かつ 感謝デーでない日
        const hokanStart = new Date("2026-04-16T11:00:00+09:00");
        const hokanEnd   = new Date("2026-06-30T23:59:59+09:00");
        const isHokan    = (jstNow >= hokanStart && jstNow <= hokanEnd);
        const isThanks   = [19, 20, 29, 30].includes(todayDate);
        return isHokan && !isThanks;

      case "hokan202604_thanks":
        // hokan202604期間中 かつ 感謝デーの日
        const hokanStart2 = new Date("2026-04-16T11:00:00+09:00");
        const hokanEnd2   = new Date("2026-06-30T23:59:59+09:00");
        const isHokan2    = (jstNow >= hokanStart2 && jstNow <= hokanEnd2);
        const isThanks2   = [19, 20, 29, 30].includes(todayDate);
        return isHokan2 && isThanks2;

      case "clothes6_202605":
        // 15. 衣類6点CP (2026/05/14 14:00:00 〜 2026/07/07 23:59:59)
        const clothes6Start = new Date("2026-05-14T14:00:00+09:00");
        const clothes6End = new Date("2026-07-07T23:59:59+09:00");
        return (jstNow >= clothes6Start && jstNow <= clothes6End);

      case "clothes6_202607":
        // 衣類6点CP：延長文言用 (2026/07/02 11:00:00 〜 2026/09/24 23:59:59)
        const clothes6AfterStart = new Date("2026-07-02T11:00:00+09:00");
        const clothes6AfterEnd = new Date("2026-09-24T23:59:59+09:00");
        return (jstNow >= clothes6AfterStart && jstNow <= clothes6AfterEnd);

      case "clothes14":
        // 15. 衣類14点CP (2026/06/04 14:00:00 〜 2026/07/07 23:59:59)
        const clothes14Start = new Date("2026-06-04T14:00:00+09:00");
        const clothes14End = new Date("2026-07-07T23:59:59+09:00");
        return (jstNow >= clothes14Start && jstNow <= clothes14End);

      case "clothes_only13":
        // パターン1: 衣類10＋3CPのみ (clothes13期間内 かつ clothes6_202605期間外)
        const cOnly13_c13Start = new Date("2026-03-11T11:00:00+09:00");
        const cOnly13_c13End   = new Date("2026-06-01T23:59:59+09:00");
        const cOnly13_c6Start  = new Date("2026-05-14T14:00:00+09:00");
        const cOnly13_c6End    = new Date("2026-07-07T23:59:59+09:00");
        const cOnly13_inC13    = (jstNow >= cOnly13_c13Start && jstNow <= cOnly13_c13End);
        const cOnly13_inC6     = (jstNow >= cOnly13_c6Start  && jstNow <= cOnly13_c6End);
        return cOnly13_inC13 && !cOnly13_inC6;

      case "clothes_both":
        // パターン2: 衣類10＋3CP & 衣類6点CP 同時開催 (両方の期間内)
        const cBoth_c13Start = new Date("2026-03-11T11:00:00+09:00");
        const cBoth_c13End   = new Date("2026-06-01T23:59:59+09:00");
        const cBoth_c6Start  = new Date("2026-05-14T14:00:00+09:00");
        const cBoth_c6End    = new Date("2026-07-07T23:59:59+09:00");
        const cBoth_inC13    = (jstNow >= cBoth_c13Start && jstNow <= cBoth_c13End);
        const cBoth_inC6     = (jstNow >= cBoth_c6Start  && jstNow <= cBoth_c6End);
        return cBoth_inC13 && cBoth_inC6;

      case "clothes_only6":
        // パターン3: 衣類6点CPのみ (clothes13期間外 かつ clothes6_202605期間内)
        const cOnly6_c13Start = new Date("2026-03-11T11:00:00+09:00");
        const cOnly6_c13End   = new Date("2026-06-01T23:59:59+09:00");
        const cOnly6_c6Start  = new Date("2026-05-14T14:00:00+09:00");
        const cOnly6_c6End    = new Date("2026-07-07T23:59:59+09:00");
        const cOnly6_inC13    = (jstNow >= cOnly6_c13Start && jstNow <= cOnly6_c13End);
        const cOnly6_inC6     = (jstNow >= cOnly6_c6Start  && jstNow <= cOnly6_c6End);
        return !cOnly6_inC13 && cOnly6_inC6;

      // ==================================================================
      // 【FV出し分け】衣類CP（10＋3点 / 6点 / 14点）3パターン切り替え
      //   対象: lp-00050-2 の <div class="fv_outer"> 内の画像
      //   P1: 〜 2026/06/01 23:59:59                       … 衣類10＋3CP
      //   P2: 2026/06/02 00:00:00 〜 2026/06/04 10:59:59    … 切替の谷間（14点CP開始前）
      //   P3: 2026/06/04 11:00:00 〜 2026/07/07 23:59:59    … 衣類14点CP
      //   ※3つの期間は重複も隙間もなく連続するように設定しています。
      // ==================================================================

      case "fv_clothes_p1": {
        // P1: 衣類10＋3CP（〜2026/06/01 23:59:59）
        // 開始日は衣類10＋3CPの開始(clothes13)に合わせて 2026/03/11 11:00:00 としています。
        const fvP1Start = new Date("2026-03-11T11:00:00+09:00");
        const fvP1End   = new Date("2026-06-01T23:59:59+09:00");
        return (jstNow >= fvP1Start && jstNow <= fvP1End);
      }

      case "fv_clothes_p2": {
        // P2: 切替の谷間（衣類10＋3CP終了後〜衣類14点CP開始前）
        const fvP2Start = new Date("2026-06-02T00:00:00+09:00");
        const fvP2End   = new Date("2026-06-04T13:59:59+09:00");
        return (jstNow >= fvP2Start && jstNow <= fvP2End);
      }

      case "fv_clothes_p3": {
        // P3: 衣類14点CP（2026/06/04 11:00:00 〜 2026/07/07 23:59:59）
        const fvP3Start = new Date("2026-06-04T14:00:00+09:00");
        const fvP3End   = new Date("2026-07-07T23:59:59+09:00");
        return (jstNow >= fvP3Start && jstNow <= fvP3End);
      }

      case "aircon_option":
        // 14. エアコンクリーニングオプション50%OFF (2026/07/01 11:00:00 〜 2026/08/31 23:59:59)
        const aircon_optionStart = new Date("2026-07-01T11:00:00+09:00");
        const aircon_optionEnd = new Date("2026-08-31T23:59:59+09:00");
        return (jstNow >= aircon_optionStart && jstNow <= aircon_optionEnd);

      case "aircon_or_aircon_option":
        // airconまたはaircon_optionの期間中
        const airconOption2FirstStart = new Date("2026-03-04T14:00:00+09:00");
        const airconOption2FirstEnd = new Date("2026-06-30T09:59:59+09:00");

        const airconOption2SecondStart = new Date("2026-07-01T11:00:00+09:00");
        const airconOption2SecondEnd = new Date("2026-08-31T23:59:59+09:00");

        return ((jstNow >= airconOption2FirstStart && jstNow <= airconOption2FirstEnd) || (jstNow >= airconOption2SecondStart && jstNow <= airconOption2SecondEnd));

      case "aircon_extended":
        // エアコンクリーニングオプション (2026/03/04 14:00:00 〜 2026/08/31 23:59:59)
        const aircon_extendedStart = new Date("2026-03-04T14:00:00+09:00");
        const aircon_extendedEnd = new Date("2026-08-31T23:59:59+09:00");
        return (jstNow >= aircon_extendedStart && jstNow <= aircon_extendedEnd);

      case "futon202606":
        // 布団クリニーニング防ダニ加工 (2026/07/02 11:00:00 〜 2026/09/24 23:59:59)
        const futon202606Start = new Date("2026-07-02T11:00:00+09:00");
        const futon202606End = new Date("2026-09-24T23:59:59+09:00");
        return (jstNow >= futon202606Start && jstNow <= futon202606End);

      case "hokan202604_or_futon202606":
        // hokan202604またはfuton202606の期間中
        const hokan202604OrFuton202606HokanStart = new Date("2026-04-16T11:00:00+09:00");
        const hokan202604OrFuton202606HokanEnd = new Date("2026-06-30T23:59:59+09:00");
        const hokan202604OrFuton202606FutonStart = new Date("2026-07-02T11:00:00+09:00");
        const hokan202604OrFuton202606FutonEnd = new Date("2026-09-24T23:59:59+09:00");

        return ((jstNow >= hokan202604OrFuton202606HokanStart && jstNow <= hokan202604OrFuton202606HokanEnd) || (jstNow >= hokan202604OrFuton202606FutonStart && jstNow <= hokan202604OrFuton202606FutonEnd));

      case "clothes14_before_futon202606":
        // 衣類14点CP：futon202606開始前まで大バナー表示
        const clothes14BeforeFutonStart = new Date("2026-06-04T14:00:00+09:00");
        const clothes14BeforeFutonEnd = new Date("2026-07-02T10:59:59+09:00");
        return (jstNow >= clothes14BeforeFutonStart && jstNow <= clothes14BeforeFutonEnd);

      case "clothes14_after_futon202606":
        // 衣類14点CP：開始日はfuton202606。終了日はclothes14と同じ
        const clothes14AfterFutonStart = new Date("2026-07-02T11:00:00+09:00");
        const clothes14AfterFutonEnd = new Date("2026-07-07T23:59:59+09:00");
        return (jstNow >= clothes14AfterFutonStart && jstNow <= clothes14AfterFutonEnd);

      case "bathroom202607":
        // 浴室クリニーニングキャンペーン (2026/07/21 15:00:00 〜 2026/09/24 23:59:59)
        const bathroom202607Start = new Date("2026-07-21T15:00:00+09:00");
        const bathroom202607End = new Date("2026-09-24T23:59:59+09:00");
        return (jstNow >= bathroom202607Start && jstNow <= bathroom202607End);

      case "washer202607":
        // 洗濯機クリニーニングキャンペーン (2026/07/23 11:00:00 〜 2026/09/30 23:59:59)
        const washer202607Start = new Date("2026-07-23T11:00:00+09:00");
        const washer202607End = new Date("2026-09-30T23:59:59+09:00");
        return (jstNow >= washer202607Start && jstNow <= washer202607End);

      case "wp10back202608":
        // WAONPOINT　10％ポイントバック (2026/08/06 11:00:00 〜 2026/08/31 23:59:59)
        const wp10back202608Start = new Date("2026-08-06T11:00:00+09:00");
        const wp10back202608End = new Date("2026-08-31T23:59:59+09:00");
        return (jstNow >= wp10back202608Start && jstNow <= wp10back202608End);

        case "aircon_multi_before_20260806":
          const airconMultiBeforeStart = new Date("2026-07-01T11:00:00+09:00");
          const airconMultiBeforeEnd = new Date("2026-08-06T10:59:59+09:00");
          return jstNow >= airconMultiBeforeStart && jstNow < airconMultiBeforeEnd;

        case "aircon_multi_after_20260806":
          const airconMultiAfterStart = new Date("2026-08-06T11:00:00+09:00");
          const airconMultiAfterEnd = new Date("2026-12-01T00:00:00+09:00");
          return jstNow >= airconMultiAfterStart && jstNow < airconMultiAfterEnd;

        case "futon_reform_20260924":
          const futonReformStart = new Date("2026-09-24T11:00:00+09:00");
          // 11月23日(月)いっぱいまで（終了日時は排他的に判定）
          const futonReformEnd = new Date("2026-11-24T00:00:00+09:00");
          return jstNow >= futonReformStart && jstNow < futonReformEnd;

        case "clothing_20260924":
          const clothingStart = new Date("2026-09-24T11:00:00+09:00");
          const clothingEnd = new Date("2026-12-01T00:00:00+09:00");
          return jstNow >= clothingStart && jstNow < clothingEnd;

        case "clothes13_or_clothing_20260924":
          // 10点カセットは10＋3点CPと衣類CPの両期間で非表示
          return isWithinPeriod("clothes13") || isWithinPeriod("clothing_20260924");

        case "futon_20261019":
        // 布団クリーニング10%OFF (2026/10/19 11:00:00 〜 2026/11/25 00:00:00)
        const futon202610Start = new Date("2026-10-19T11:00:00+09:00");
        const futon202610End = new Date("2026-11-25T00:00:00+09:00");
        return jstNow >= futon202610Start && jstNow < futon202610End;

      default:
        // 該当するIDがない場合は期間外とする
        return false;
    }
  };

  // data-campaign-id を利用する他機能向けの共通期間判定API。
  // キャンペーン期間はこのファイルだけで管理し、呼び出し側には重複定義しない。
  //
  // 金額割引キャンペーンを追加するときのルール:
  // 1. 上のswitchにキャンペーンIDと期間を追加する。
  // 2. 商品価格のラッパーに同じ data-campaign-id と data-mode="show" を付ける。
  // 3. parts_price.html.twig に shipProduct_listprice（税込通常価格）を渡す。
  // これにより対象3画面の割引額へ商品を自動的に含める。
  window.CampaignTimer = Object.freeze({
    isActive: isWithinPeriod
  });

  // 制御対象の全ての要素を取得（HTMLで data-campaign-id 属性を付与した要素すべて）
  const targets = document.querySelectorAll("[data-campaign-id]");

  // ------------------------------------------------------------------
  // 処理の実行
  // ------------------------------------------------------------------

  targets.forEach(target => {
    const campaignId = target.getAttribute('data-campaign-id');
    const mode = target.getAttribute('data-mode');

    // --- 表示モードの判定ロジックを強化 ---
    let displayMode = "block"; // デフォルト値

    // 1. data-flex 属性があればその値（inline, inline-block など）を優先
    if (target.hasAttribute('data-flex')) {
      displayMode = target.getAttribute('data-flex');
    }
    // 2. 従来の data-flex 属性がある場合は "flex" に設定（後方互換性）
    else if (target.hasAttribute('data-flex')) {
      const flexVal = target.getAttribute('data-flex');
      displayMode = (flexVal === "inline") ? "inline" : "flex";
    }

    // 各要素に対応するキャンペーンの期間内判定を実行
    const withinPeriod = isWithinPeriod(campaignId);

    // 判定ロジック
    let shouldShow = false;
    if (mode === "show") {
      shouldShow = withinPeriod;
    } else if (mode === "hide") {
      shouldShow = !withinPeriod;
    }

    // 【重要】表示・非表示の制御
    if (shouldShow) {
      // 表示する場合
      target.style.display = displayMode;
    } else {
      // 非表示にする場合
      // 1. 他のJSが display を書き換えても絶対に見えないようにする
      target.style.setProperty("display", "none", "important");
      target.style.setProperty("opacity", "0", "important");
      target.style.setProperty("visibility", "hidden", "important");
      target.style.pointerEvents = "none";

      // 2. 物理的に削除（これでフェード用JSの監視対象からも外れるはずです）
      target.remove();
    }
  });

  // ------------------------------------------------------------------
  // 羽毛布団リフォーム 保管オプションのフォールバック
  // hokan202604 CP中はCP用div(保管付きchecked)が表示され、CP終了後は
  // そのdivごと削除される。保管なし/保管付きは同名ラジオグループのため、
  // 削除によりグループ内の選択済みが無くなり「未選択 → カートボタンが消える」
  // 状態になる。選択が無い場合は「保管なし」(value="")をデフォルト選択にする。
  // ------------------------------------------------------------------
  document.querySelectorAll(".reform_select_area").forEach(area => {
    const hokanRadios = area.querySelectorAll('input[name^="hokan_"]');
    if (!hokanRadios.length) return;
    const anyChecked = Array.from(hokanRadios).some(r => r.checked);
    if (!anyChecked) {
      const noHokan = Array.from(hokanRadios).find(r => r.value === "") || hokanRadios[0];
      noHokan.checked = true;
    }
  });

  // ------------------------------------------------------------------
  // 衣類CP: clothes13 期間内→cloth13をchecked、期間外→cloth14をchecked
  // ------------------------------------------------------------------
  const isClothes13 = isWithinPeriod("clothes13");

  document.querySelectorAll("[id^='cloth13_radio_']").forEach(el => {
    el.checked = isClothes13;
  });

  document.querySelectorAll("[id^='cloth14_radio_']").forEach(el => {
    // cloth14_radio_ と cloth14_radio2_ 両方対象
    // 期間外のlabel(data-mode="hide")はremove済みのため、残っている要素にcheckedをセット
    el.checked = !isClothes13;
  });

  // ------------------------------------------------------------------
  // 布団防ダニCP
  // 期間内：防ダニ加工付き
  // 期間外：防ダニ加工なし
  // ------------------------------------------------------------------
  const isFuton202606 = isWithinPeriod("futon202606");

  document.querySelectorAll("[id^='boudani_yes_']").forEach(el => {
    el.checked = isFuton202606;
  });

  document.querySelectorAll("[id^='boudani_no_']").forEach(el => {
    el.checked = !isFuton202606;
  });

  // ------------------------------------------------------------------
  // 表示切替後にレイアウトの再計算を促す
  // [data-mode] は CSS で display:none にされており（ちらつき防止）、
  // このスクリプトより先に初期化される Swiper などは
  // 「非表示のままのサイズ」で計算してしまう。
  // 表示・削除が終わった時点で resize を投げて再計算させる。
  // ------------------------------------------------------------------
  window.dispatchEvent(new Event("resize"));
})();
