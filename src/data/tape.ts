// PSX Copilot — real NCCPL tape data, 13 Nov – 30 Dec 2026 (33 trading days);
// FIPI/LIPI to 1 Jan 2027 (1 Jan web-only: FinHisaab + KseAlert on
// 1 Jan at 2 Jan check, SmartMoney still on 31 Dec; no 31 Dec or
// 1 Jan NCCPL file in Drive yet — official UIN series stays to
// 30 Dec). 1 Jan: FIPI +$0.80M overseas-led, Foreign Corporates $0
// (13-session selling streak ended flat); provisional MA4 OGDC 68.5
// back above gate on proxy prints, LUCK 61.9 still below. See
// fipi-lipi-uin-2027-01-01.md. 28/29/30 Dec
// NCCPL UIN + NDM files landed in Drive by 30 Dec evening (read 31 Dec);
// official MA4 (24, 28, 29, 30 Dec): MARI 76.0 NEW pass, SYS 60.8 below,
// LUCK 65.8 marginal pass, MEBL 75.5, FFC 74.0, HUBC 69.0, OGDC 60.2,
// SAZEW 61.0, PSO 61.5 below. See fipi-lipi-uin-2026-12-30.md.
// 23/24 Dec NCCPL UIN + NDM files, BMA FIPI/LIPI images, closing rates and
// BMA/AKD/AHL Strategy 2027 reports landed in Drive 24 Dec (read 25 Dec);
// see fipi-lipi-uin-2026-12-24.md. Official MA4 (21-24 Dec): LUCK 68.5
// clears the 65% gate, OGDC 63.5 still below, MEBL 77.8, HUBC 69.8.
// The 4, 7, 8, 9 and 10 Dec NCCPL UIN + NDM files landed in the Drive folder
// on 8–10 Dec 2026 and are now in the series; the KseAlert tables for 4 and
// 7 Dec are kept as the next-day verification record. FIPI/LIPI for 10 Dec
// 2026 is from FinHisaab / KseAlert / SmartMoney + the BMA image
// (see fipi-lipi-uin-2026-12-10.md). FIPI/LIPI + KseAlert UIN for 11 Dec
// 2026 are web-only (no NCCPL file in Drive yet; see
// fipi-lipi-uin-2026-12-11.md). FIPI/LIPI + KseAlert UIN for 14 Dec
// 2026 are also web-only (FinHisaab + KseAlert; SmartMoney still on
// 11 Dec; see fipi-lipi-uin-2026-12-14.md). FIPI/LIPI + KseAlert UIN
// for 15 Dec 2026 are web-only too (all four sources on 15 Dec;
// see fipi-lipi-uin-2026-12-15.md) — the NCCPL series still ends 10 Dec.
// Sources:
//   ~/workspace/trading/uin-ndm-series-2026-11-13-12-02.md
//     (NCCPL UIN Settlement summaries + NDM off-market files, via BMA Research;
//      every UIN file parsed with 0 unparsed rows, 491 symbols per day)
//   ~/workspace/trading/nccpl-tape-data-2026-11-30-12-01.md
//     (earlier 2-day file — superseded for 30 Nov totals, see correction below)
//   ~/workspace/trading/images-audio-synthesis-2026-12-02.md
//     (BMA daily FIPI/LIPI tables 13 Nov–2 Dec; AKD flows sheet 27 Nov;
//      KseAlert 2 Dec UIN % for 9 tickers; FinHisaab/NCCPL cumulative flows)
//   ~/workspace/trading/fipi-lipi-uin-2026-12-03.md
//     (FinHisaab + KseAlert + SmartMoney, 3 Dec 2026: FIPI +$1.57M;
//      KseAlert 3 Dec UIN % for 9 system tickers + EFERT)
//   ~/workspace/trading/fipi-lipi-uin-2026-12-04.md
//     (FinHisaab + KseAlert + SmartMoney, 4 Dec 2026: FIPI +$2.31M;
//      KseAlert 4 Dec UIN % for 10 system tickers + EFERT; BMA 3 Dec
//      FIPI/LIPI image cross-checks the 3 Dec web numbers)
// UIN % = settled volume / trade volume x 100. This is a DAILY snapshot,
// published ~5 PM — it is NOT real-time. The system judges the 3–4 day
// moving average (MA4), not one day: single-day swings of 20–35pp are common
// (PIBTL 91% → 56% → 49% → 61% across 30 Nov–3 Dec; PACE 21% on 25 Nov → 91% on
// 1 Dec; KEL 76% on 30 Nov → 50% on 1 Dec → 46% on 2 Dec → 59% on 3 Dec).

/** Trading days in the series, in order. */
export const TAPE_DATES: string[] = [
  "13 Nov 2026",
  "16 Nov 2026",
  "17 Nov 2026",
  "18 Nov 2026",
  "19 Nov 2026",
  "20 Nov 2026",
  "23 Nov 2026",
  "24 Nov 2026",
  "25 Nov 2026",
  "26 Nov 2026",
  "27 Nov 2026",
  "30 Nov 2026",
  "1 Dec 2026",
  "2 Dec 2026",
  "3 Dec 2026",
  "4 Dec 2026",
  "7 Dec 2026",
  "8 Dec 2026",
  "9 Dec 2026",
  "10 Dec 2026",
  "11 Dec 2026",
  "14 Dec 2026",
  "15 Dec 2026",
  "16 Dec 2026",
  "17 Dec 2026",
  "18 Dec 2026",
  "21 Dec 2026",
  "22 Dec 2026",
  "23 Dec 2026",
  "24 Dec 2026",
  "28 Dec 2026",
  "29 Dec 2026",
  "30 Dec 2026",
];

export interface MarketDay {
  date: string;
  tradeVolumeShares: string;
  tradeValue: string;
  settledVolumePct: number;
  settledValuePct: number;
  /** NDM deals that day; null when no NDM file exists for the date. */
  ndmDeals: number | null;
  ndmVolume: string | null;
  /** Printed NDM value as printed in the file (see 25 Nov flag). */
  ndmValue: string | null;
}

export const MARKET_TOTALS: MarketDay[] = [
  { date: "13 Nov 2026", tradeVolumeShares: "1151.9M shares", tradeValue: "PKR 39.98B", settledVolumePct: 58.7, settledValuePct: 57.5, ndmDeals: null, ndmVolume: null, ndmValue: null },
  { date: "16 Nov 2026", tradeVolumeShares: "1433.3M shares", tradeValue: "PKR 39.18B", settledVolumePct: 54.1, settledValuePct: 57.9, ndmDeals: 40, ndmVolume: "38.88M shares", ndmValue: "PKR 595.2M" },
  { date: "17 Nov 2026", tradeVolumeShares: "889.6M shares", tradeValue: "PKR 26.70B", settledVolumePct: 54.4, settledValuePct: 59.8, ndmDeals: 26, ndmVolume: "17.04M shares", ndmValue: "PKR 438.1M" },
  { date: "18 Nov 2026", tradeVolumeShares: "804.0M shares", tradeValue: "PKR 36.51B", settledVolumePct: 55.7, settledValuePct: 63.6, ndmDeals: 44, ndmVolume: "27.53M shares", ndmValue: "PKR 1039.3M" },
  { date: "19 Nov 2026", tradeVolumeShares: "774.4M shares", tradeValue: "PKR 25.17B", settledVolumePct: 55.1, settledValuePct: 60.0, ndmDeals: 31, ndmVolume: "18.36M shares", ndmValue: "PKR 812.9M" },
  { date: "20 Nov 2026", tradeVolumeShares: "716.3M shares", tradeValue: "PKR 72.57B", settledVolumePct: 46.3, settledValuePct: 82.6, ndmDeals: 33, ndmVolume: "50.03M shares", ndmValue: "PKR 706.4M" },
  { date: "23 Nov 2026", tradeVolumeShares: "615.1M shares", tradeValue: "PKR 54.77B", settledVolumePct: 53.9, settledValuePct: 79.6, ndmDeals: 21, ndmVolume: "21.57M shares", ndmValue: "PKR 466.4M" },
  { date: "24 Nov 2026", tradeVolumeShares: "737.1M shares", tradeValue: "PKR 35.30B", settledVolumePct: 59.4, settledValuePct: 67.0, ndmDeals: 34, ndmVolume: "50.93M shares", ndmValue: "PKR 1152.8M" },
  { date: "25 Nov 2026", tradeVolumeShares: "697.1M shares", tradeValue: "PKR 20.91B", settledVolumePct: 49.4, settledValuePct: 54.5, ndmDeals: 43, ndmVolume: "26.72M shares", ndmValue: "PKR 658.1M (as printed — see 25 Nov flag)" },
  { date: "26 Nov 2026", tradeVolumeShares: "664.0M shares", tradeValue: "PKR 24.49B", settledVolumePct: 55.1, settledValuePct: 63.5, ndmDeals: 39, ndmVolume: "16.22M shares", ndmValue: "PKR 518.2M" },
  { date: "27 Nov 2026", tradeVolumeShares: "882.8M shares", tradeValue: "PKR 24.44B", settledVolumePct: 58.0, settledValuePct: 64.3, ndmDeals: 60, ndmVolume: "124.44M shares", ndmValue: "PKR 1652.5M" },
  // 30 Nov CORRECTED vs the earlier 2-day file (635.1M / PKR 42.01B / 62.2% / 82.2%):
  // that file excluded FLYNG (22,139,500 sh, only 12,723 settled) and IMS
  // (3,614,924 sh, only 13,426 settled), whose UIN % prints as "-". Including
  // all rows: 660.9M shares / PKR 43.06B / 59.8% by volume / 80.2% by value.
  { date: "30 Nov 2026", tradeVolumeShares: "660.9M shares", tradeValue: "PKR 43.06B", settledVolumePct: 59.8, settledValuePct: 80.2, ndmDeals: 78, ndmVolume: "110.40M shares", ndmValue: "PKR 2948.0M" },
  { date: "1 Dec 2026", tradeVolumeShares: "514.7M shares", tradeValue: "PKR 20.26B", settledVolumePct: 56.7, settledValuePct: 68.7, ndmDeals: 23, ndmVolume: "10.9M shares", ndmValue: "PKR 155.6M" },
  { date: "2 Dec 2026", tradeVolumeShares: "604.9M shares", tradeValue: "PKR 33.01B", settledVolumePct: 54.3, settledValuePct: 70.9, ndmDeals: 15, ndmVolume: "12.83M shares", ndmValue: "PKR 193.5M" },
  // 3 Dec: lowest-volume day of the window (469.3M shares) but joint-best
  // settlement (59.8%, ties 30 Nov) — a big-ticket session. NDM printed
  // PKR 4.42B across 95 deals, 77% of it UBL (66 deals, 9.75M shares).
  { date: "3 Dec 2026", tradeVolumeShares: "469.3M shares", tradeValue: "PKR 39.16B", settledVolumePct: 59.8, settledValuePct: 74.0, ndmDeals: 95, ndmVolume: "18.79M shares", ndmValue: "PKR 4419.8M" },
  // 4 Dec: 491 symbols, 0 unparsed rows. Market totals include government
  // securities (GHS/GIS), same method as prior days — that is why trade value
  // (PKR 67.76B) dwarfs the BMA equity-only value (USD 64mn).
  { date: "4 Dec 2026", tradeVolumeShares: "493.2M shares", tradeValue: "PKR 67.76B", settledVolumePct: 59.7, settledValuePct: 82.8, ndmDeals: null, ndmVolume: null, ndmValue: null },
  // 7 Dec: 489 symbols, 0 unparsed rows. Best settlement-by-volume day of
  // the window (64.1%) — first day above 60%. NDM: 35 deals, 23.34M shares,
  // PKR 810.1M (all rows reconcile); largest GHNI PKR 209.2M.
  { date: "7 Dec 2026", tradeVolumeShares: "544.8M shares", tradeValue: "PKR 70.08B", settledVolumePct: 64.1, settledValuePct: 80.6, ndmDeals: 35, ndmVolume: "23.34M shares", ndmValue: "PKR 810.1M" },
  // 8 Dec: 491 symbols, 0 unparsed rows. Best settlement-by-value day of the
  // window (84.1%). NDM: 46 deals, 82.92M shares, PKR 1,598.0M (all rows
  // reconcile); KEL 30M sh + TBL 30M sh are 72% of NDM volume.
  { date: "8 Dec 2026", tradeVolumeShares: "580.9M shares", tradeValue: "PKR 51.23B", settledVolumePct: 56.2, settledValuePct: 84.1, ndmDeals: 46, ndmVolume: "82.92M shares", ndmValue: "PKR 1598.0M" },
  // 9 Dec: 491 symbols, 0 unparsed rows. Quieter session — value nearly
  // halved vs 8 Dec. NDM: 44 deals, 52.32M shares, PKR 1,111.2M (all rows
  // reconcile); PTC PKR 440.0M + BAPL PKR 290.2M are 66% of NDM value.
  { date: "9 Dec 2026", tradeVolumeShares: "504.0M shares", tradeValue: "PKR 28.65B", settledVolumePct: 58.0, settledValuePct: 67.7, ndmDeals: 44, ndmVolume: "52.32M shares", ndmValue: "PKR 1111.2M" },
  // 10 Dec: 491 symbols, 0 unparsed rows. Value fell a second day
  // (PKR 20.46B); settlement by volume eased to 55.8%. NDM: 22 deals,
  // 6.12M shares, PKR 283.7M (all rows reconcile) — quietest since 2 Dec;
  // largest TREET PKR 74.1M member-to-member.
  { date: "10 Dec 2026", tradeVolumeShares: "508.0M shares", tradeValue: "PKR 20.46B", settledVolumePct: 55.8, settledValuePct: 63.4, ndmDeals: 22, ndmVolume: "6.12M shares", ndmValue: "PKR 283.7M" },
  // 11 Dec: 480 symbols, 0 unparsed rows. Quietest volume day of the window.
  // NDM: 20 deals, PKR 421.7M (NETSOL PKR 245.9M across 2 rows), all rows reconcile.
  { date: "11 Dec 2026", tradeVolumeShares: "441.8M shares", tradeValue: "PKR 22.99B", settledVolumePct: 54.0, settledValuePct: 58.4, ndmDeals: 20, ndmVolume: "8.42M shares", ndmValue: "PKR 421.7M" },
  // 14 Dec: 482 symbols, 0 unparsed rows. Settled 68.9% by volume — best of the
  // window, driven by BAPL (74.6M shares, 91% settled) and DSL (32.5M, ~100%).
  // NDM: 50 deals, 147.94M shares, PKR 2,188.7M (PTC 435.0M, BAPL 582.4M), all reconcile.
  { date: "14 Dec 2026", tradeVolumeShares: "533.4M shares", tradeValue: "PKR 19.62B", settledVolumePct: 68.9, settledValuePct: 64.5, ndmDeals: 50, ndmVolume: "147.94M shares", ndmValue: "PKR 2188.7M" },
  // 15 Dec: 479 symbols, 0 unparsed rows. NDM: 55 deals, 92.38M shares,
  // PKR 1,085.5M (BAPL PKR 300.8M across 2 rows), all rows reconcile.
  { date: "15 Dec 2026", tradeVolumeShares: "538.1M shares", tradeValue: "PKR 16.31B", settledVolumePct: 59.5, settledValuePct: 60.8, ndmDeals: 55, ndmVolume: "92.38M shares", ndmValue: "PKR 1085.5M" },
  // 16 Dec: 478 symbols, 0 unparsed rows. Heaviest volume since 27 Nov
  // (730.7M shares) but only 51.3% settled. NDM: 78 deals, PKR 1,010.7M, all reconcile.
  { date: "16 Dec 2026", tradeVolumeShares: "730.7M shares", tradeValue: "PKR 22.07B", settledVolumePct: 51.3, settledValuePct: 56.6, ndmDeals: 78, ndmVolume: "87.41M shares", ndmValue: "PKR 1010.7M" },
  // 17 Dec: 479 symbols, 0 unparsed rows. NDM: 73 deals, 65.61M shares,
  // PKR 951.6M (CSIL PKR 102.3M largest; KEL PKR 134.4M across 3 rows), all reconcile.
  { date: "17 Dec 2026", tradeVolumeShares: "509.3M shares", tradeValue: "PKR 19.04B", settledVolumePct: 53.1, settledValuePct: 55.6, ndmDeals: 73, ndmVolume: "65.61M shares", ndmValue: "PKR 951.6M" },
  // 18 Dec: 491 symbols, 0 unparsed rows. Totals include government
  // securities (P03GHS210127 alone PKR 46.48B, 100% settled); ex-govt the
  // equity session was 385.6M shares / PKR 11.13B, settled 56.7% by volume
  // / 59.7% by value. NDM: 42 deals, 15.25M shares, PKR 440.6M (SELECT
  // PKR 172.8M across 5 rows), all rows reconcile.
  { date: "18 Dec 2026", tradeVolumeShares: "397.1M shares", tradeValue: "PKR 68.12B", settledVolumePct: 57.9, settledValuePct: 93.0, ndmDeals: 42, ndmVolume: "15.25M shares", ndmValue: "PKR 440.6M" },
  // 21 Dec: 491 symbols parsed. Totals include government securities
  // (PKR 53.74B of the PKR 67.73B); ex-govt 395.4M shares / PKR 13.99B,
  // settled 57.4% by volume / 61.4% by value. KSE-100 167,273 (-1.07%, BMA).
  // NDM: 29 deals, 20.85M shares, PKR 719.1M (HASCOL PKR 157.6M, FFC
  // PKR 118.8M), all rows reconcile.
  { date: "21 Dec 2026", tradeVolumeShares: "406.3M shares", tradeValue: "PKR 67.73B", settledVolumePct: 58.5, settledValuePct: 92.0, ndmDeals: 29, ndmVolume: "20.85M shares", ndmValue: "PKR 719.1M" },
  // 22 Dec: 491 symbols parsed. Totals include government securities
  // (PKR 9.16B of the PKR 26.00B); ex-govt 375.9M shares / PKR 16.84B,
  // settled 59.1% by volume / 60.6% by value. KSE-100 167,508 (+0.14%, BMA).
  // NDM: 35 deals, 16.19M shares, PKR 2,133.7M — MCB PKR 1,304.5M alone
  // (3.4M sh @ 383.69, client-to-client), all rows reconcile.
  { date: "22 Dec 2026", tradeVolumeShares: "377.7M shares", tradeValue: "PKR 26.00B", settledVolumePct: 59.2, settledValuePct: 70.7, ndmDeals: 35, ndmVolume: "16.19M shares", ndmValue: "PKR 2133.7M" },
  // 23 Dec: 490 symbols parsed. Totals include government securities
  // (PKR 6.46B of PKR 19.11B); ex-govt 281.7M shares / PKR 12.65B, settled
  // 56.4% by volume / 60.9% by value. KSE-100 167,471 (-0.02%, BMA).
  // NDM: 20 deals, 5.53M shares, PKR 295.4M, largest MLCF PKR 55.0M.
  { date: "23 Dec 2026", tradeVolumeShares: "283.0M shares", tradeValue: "PKR 19.11B", settledVolumePct: 56.6, settledValuePct: 74.1, ndmDeals: 20, ndmVolume: "5.53M shares", ndmValue: "PKR 295.4M" },
  // 24 Dec: 490 symbols parsed. Totals include government securities
  // (PKR 56.62B of PKR 69.55B); ex-govt 341.7M shares / PKR 12.93B, settled
  // 59.0% by volume / 59.6% by value. KSE-100 167,227 (-0.15%, BMA/PSX
  // closing summary). NDM: 16 deals, 10.55M shares, PKR 518.7M.
  { date: "24 Dec 2026", tradeVolumeShares: "353.7M shares", tradeValue: "PKR 69.55B", settledVolumePct: 60.4, settledValuePct: 92.5, ndmDeals: 16, ndmVolume: "10.55M shares", ndmValue: "PKR 518.7M" },
  // 28 Dec: 489 symbols parsed. Totals include government securities
  // (PKR 79.54B of PKR 89.91B); ex-govt 281.8M shares / PKR 10.37B, settled
  // 56.0% by volume / 53.6% by value. KSE-100 166,739 (-0.29%, BMA).
  // NDM: 67 deals, 24.78M shares, PKR 1,041.5M (FLYNG PKR 536.1M).
  { date: "28 Dec 2026", tradeVolumeShares: "297.7M shares", tradeValue: "PKR 89.91B", settledVolumePct: 58.3, settledValuePct: 94.6, ndmDeals: 67, ndmVolume: "24.78M shares", ndmValue: "PKR 1041.5M" },
  // 29 Dec: 489 symbols parsed; file header misprints the date as
  // 28 December but totals match KseAlert 29 Dec exactly (350.60M shares,
  // 61.9% settled). Totals include government securities (PKR 17.61B of
  // PKR 28.63B); ex-govt 347.0M / PKR 11.02B, settled 61.5% / 62.8%.
  // KSE-100 167,051 (+0.19%, BMA). NDM: 29 deals, 7.80M, PKR 320.5M.
  { date: "29 Dec 2026", tradeVolumeShares: "350.6M shares", tradeValue: "PKR 28.63B", settledVolumePct: 61.9, settledValuePct: 85.0, ndmDeals: 29, ndmVolume: "7.80M shares", ndmValue: "PKR 320.5M" },
  // 30 Dec: 490 symbols parsed. Totals include government securities
  // (PKR 25.56B of PKR 40.24B); ex-govt 606.3M shares / PKR 14.68B, settled
  // 58.2% by volume / 61.0% by value — volume inflated by WTL 122.8M shares.
  // KSE-100 167,061 (+0.01%, BMA). NDM: 121 deals, 122.08M, PKR 1,904.9M.
  { date: "30 Dec 2026", tradeVolumeShares: "611.5M shares", tradeValue: "PKR 40.24B", settledVolumePct: 58.5, settledValuePct: 85.8, ndmDeals: 121, ndmVolume: "122.08M shares", ndmValue: "PKR 1904.9M" },
];

/** UIN % (volume) per system stock, 13 Nov – 30 Dec 2026, in TAPE_DATES order. */
export interface UinSeries {
  /** UIN % (volume) per day, 13 Nov → 30 Dec 2026 (33 values). */
  series: number[];
  /** Mean UIN % over the last 4 trading days (24 Dec, 28 Dec, 29 Dec, 30 Dec). */
  ma4: number;
  /** Mean UIN % over the last 3 trading days (28 Dec, 29 Dec, 30 Dec). */
  ma3: number;
  /** Mean UIN % over all 33 days. */
  windowMean: number;
  /** 30 Dec minus 13 Nov, percentage points. */
  chg: number;
}

export const UIN: Record<string, UinSeries> = {
  MEBL: { series: [69, 72, 74, 75, 77, 75, 72, 80, 82, 75, 91, 78, 63, 64, 79, 74, 71, 83, 87, 81, 80, 76, 74, 79, 82, 80, 79, 76, 78, 78, 74, 72, 78], ma4: 75.5, ma3: 74.7, windowMean: 76.6, chg: 9 },
  MARI: { series: [36, 42, 48, 46, 41, 46, 46, 50, 53, 62, 64, 66, 54, 63, 44, 75, 66, 80, 71, 70, 80, 66, 56, 59, 57, 62, 72, 55, 57, 70, 80, 83, 71], ma4: 76.0, ma3: 78.0, windowMean: 60.3, chg: 35 },
  LUCK: { series: [41, 49, 51, 59, 52, 39, 51, 55, 68, 76, 81, 67, 59, 67, 59, 61, 62, 63, 67, 76, 49, 70, 56, 69, 73, 56, 66, 61, 68, 79, 62, 66, 56], ma4: 65.8, ma3: 61.3, windowMean: 61.6, chg: 15 },
  FFC: { series: [68, 82, 74, 69, 52, 59, 69, 72, 71, 67, 85, 75, 58, 69, 66, 68, 70, 69, 73, 74, 64, 67, 70, 90, 65, 73, 75, 65, 66, 63, 81, 71, 81], ma4: 74.0, ma3: 77.7, windowMean: 70.3, chg: 13 },
  SYS: { series: [68, 77, 77, 74, 81, 85, 73, 61, 69, 74, 74, 77, 73, 60, 53, 69, 78, 47, 56, 64, 64, 73, 73, 60, 69, 59, 70, 64, 71, 60, 32, 81, 70], ma4: 60.8, ma3: 61.0, windowMean: 67.8, chg: 2 },
  OGDC: { series: [46, 60, 62, 59, 68, 49, 70, 70, 52, 70, 71, 84, 71, 63, 65, 63, 60, 68, 69, 62, 68, 65, 76, 72, 63, 54, 72, 68, 59, 55, 60, 59, 67], ma4: 60.2, ma3: 62.0, windowMean: 64.2, chg: 21 },
  ATLH: { series: [86, 75, 68, 92, 95, 71, 89, 96, 93, 100, 88, 77, 93, 98, 96, 99, 91, 86, 88, 81, 86, 82, 97, 89, 87, 99, 95, 98, 81, 98, 98, 81, 93], ma4: 92.5, ma3: 90.7, windowMean: 89.3, chg: 7 },
  NML: { series: [62, 50, 55, 74, 50, 52, 64, 39, 69, 53, 61, 74, 51, 53, 64, 50, 52, 54, 64, 63, 47, 45, 70, 75, 41, 72, 55, 50, 60, 67, 70, 53, 62], ma4: 63.0, ma3: 61.7, windowMean: 58.2, chg: 0 },
  NATF: { series: [79, 79, 76, 89, 93, 91, 85, 73, 73, 74, 76, 89, 79, 89, 80, 89, 73, 71, 62, 84, 87, 78, 74, 84, 91, 79, 80, 85, 81, 83, 89, 82, 79], ma4: 83.2, ma3: 83.3, windowMean: 81.1, chg: 0 },
  HUBC: { series: [62, 59, 53, 74, 62, 70, 51, 53, 62, 72, 70, 75, 72, 74, 89, 71, 63, 76, 70, 86, 72, 72, 62, 59, 72, 63, 78, 60, 76, 65, 65, 73, 73], ma4: 69.0, ma3: 70.3, windowMean: 68.3, chg: 11 },
  ILP: { series: [67, 78, 72, 87, 83, 92, 84, 90, 82, 71, 83, 81, 86, 91, 88, 75, 93, 88, 93, 88, 97, 91, 86, 87, 82, 87, 85, 94, 77, 92, 88, 75, 69], ma4: 81.0, ma3: 77.3, windowMean: 84.3, chg: 2 },
  PSO: { series: [42, 55, 52, 57, 60, 49, 57, 55, 58, 47, 68, 74, 69, 55, 64, 55, 60, 65, 61, 52, 54, 42, 35, 54, 60, 56, 48, 48, 59, 59, 70, 53, 64], ma4: 61.5, ma3: 62.3, windowMean: 56.3, chg: 22 },
  HALEON: { series: [73, 74, 75, 75, 91, 90, 74, 90, 83, 92, 94, 84, 75, 86, 77, 86, 77, 76, 84, 86, 72, 85, 99, 91, 88, 90, 75, 83, 93, 95, 90, 84, 71], ma4: 85.0, ma3: 81.7, windowMean: 83.6, chg: -2 },
  SAZEW: { series: [69, 67, 57, 63, 65, 78, 56, 62, 73, 70, 71, 66, 64, 58, 70, 62, 71, 58, 70, 62, 79, 70, 61, 74, 61, 54, 55, 64, 56, 68, 58, 58, 60], ma4: 61.0, ma3: 58.7, windowMean: 64.5, chg: -9 },
  AIRLINK: { series: [59, 78, 55, 57, 71, 63, 55, 55, 58, 54, 68, 60, 61, 67, 52, 55, 55, 29, 42, 58, 57, 63, 70, 56, 67, 57, 68, 55, 46, 73, 70, 52, 45], ma4: 60.0, ma3: 55.7, windowMean: 58.5, chg: -14 },
  PIBTL: { series: [65, 41, 58, 52, 63, 50, 52, 59, 62, 62, 80, 91, 56, 49, 61, 61, 53, 58, 62, 54, 56, 89, 93, 46, 54, 49, 61, 65, 60, 68, 69, 53, 94], ma4: 71.0, ma3: 72.0, windowMean: 62.0, chg: 29 },
  ASL: { series: [80, 75, 86, 82, 70, 87, 87, 77, 86, 80, 85, 68, 77, 74, 78, 78, 83, 84, 72, 78, 71, 73, 89, 87, 84, 81, 87, 80, 82, 85, 87, 77, 75], ma4: 81.0, ma3: 79.7, windowMean: 80.2, chg: -5 },
  CNERGY: { series: [56, 65, 61, 51, 52, 67, 67, 54, 56, 49, 71, 69, 86, 67, 54, 58, 64, 81, 42, 53, 76, 71, 64, 49, 53, 61, 44, 40, 40, 79, 54, 57, 67], ma4: 64.2, ma3: 59.3, windowMean: 59.9, chg: 11 },
  HUMNL: { series: [85, 41, 73, 70, 70, 55, 34, 50, 45, 70, 55, 62, 54, 73, 59, 59, 54, 49, 42, 57, 37, 32, 40, 38, 62, 37, 48, 53, 49, 45, 48, 33, 63], ma4: 47.2, ma3: 48.0, windowMean: 52.8, chg: -22 },
  GGGL: { series: [100, 97, 90, 100, 97, 98, 80, 68, 52, 86, 89, 77, 62, 95, 59, 69, 77, 75, 72, 80, 83, 90, 92, 96, 92, 84, 78, 86, 94, 92, 81, 95, 90], ma4: 89.5, ma3: 88.7, windowMean: 84.1, chg: -10 },
  ANL: { series: [63, 94, 98, 100, 88, 85, 33, 70, 90, 76, 68, 93, 89, 49, 95, 99, 86, 89, 38, 78, 72, 75, 93, 83, 97, 72, 96, 80, 98, 92, 100, 96, 93], ma4: 95.2, ma3: 96.3, windowMean: 82.7, chg: 30 },
  PACE: { series: [63, 67, 64, 52, 71, 84, 36, 80, 21, 55, 79, 61, 91, 77, 80, 75, 83, 75, 92, 67, 60, 90, 69, 71, 70, 70, 71, 52, 74, 91, 54, 60, 75], ma4: 70.0, ma3: 63.0, windowMean: 69.1, chg: 12 },
  TELE: { series: [57, 59, 45, 54, 41, 45, 34, 53, 67, 58, 60, 72, 72, 92, 61, 74, 68, 36, 43, 67, 52, 62, 78, 52, 71, 50, 76, 69, 35, 56, 69, 48, 58], ma4: 57.8, ma3: 58.3, windowMean: 58.6, chg: 1 },
  KEL: { series: [55, 52, 50, 52, 29, 13, 50, 51, 55, 66, 45, 76, 50, 46, 59, 49, 86, 68, 45, 38, 47, 34, 78, 38, 42, 67, 39, 69, 49, 52, 66, 57, 32], ma4: 51.8, ma3: 51.7, windowMean: 51.7, chg: -23 },
  WAVES: { series: [69, 79, 62, 82, 88, 92, 73, 70, 93, 4, 3, 79, 98, 89, 94, 86, 100, 96, 97, 86, 89, 56, 79, 63, 80, 4, 57, 87, 98, 86, 84, 100, 1], ma4: 67.8, ma3: 61.7, windowMean: 73.5, chg: -68 },
  WAVESAPP: { series: [87, 73, 84, 83, 85, 78, 46, 51, 92, 89, 84, 82, 92, 90, 86, 95, 89, 87, 64, 68, 92, 35, 33, 36, 75, 55, 83, 79, 78, 78, 90, 67, 9], ma4: 61.0, ma3: 55.3, windowMean: 73.2, chg: -78 },
  UNITY: { series: [63, 37, 59, 61, 48, 59, 71, 66, 63, 49, 90, 75, 77, 53, 56, 64, 62, 58, 60, 50, 68, 80, 61, 66, 65, 58, 46, 59, 67, 46, 48, 55, 49], ma4: 49.5, ma3: 50.7, windowMean: 60.3, chg: -14 },
  ASC: { series: [87, 70, 88, 90, 90, 98, 78, 85, 94, 67, 79, 80, 86, 97, 89, 90, 72, 65, 76, 98, 96, 100, 98, 98, 97, 78, 67, 71, 77, 60, 63, 99, 96], ma4: 79.5, ma3: 86.0, windowMean: 84.2, chg: 9 },
  FNEL: { series: [73, 78, 72, 67, 65, 57, 81, 64, 82, 77, 85, 86, 81, 67, 79, 92, 88, 63, 70, 78, 60, 72, 73, 69, 85, 65, 85, 64, 79, 83, 84, 75, 68], ma4: 77.5, ma3: 75.7, windowMean: 74.8, chg: -5 },
  WTL: { series: [56, 57, 57, 70, 50, 50, 69, 65, 58, 67, 70, 77, 70, 75, 72, 62, 78, 85, 58, 58, 55, 64, 43, 63, 40, 55, 62, 58, 60, 50, 74, 76, 63], ma4: 65.8, ma3: 71.0, windowMean: 62.6, chg: 7 },  // Batch 2 (added 1 Jan 2027, Mehwish comment 30 Dec): full 33-day official
  // NCCPL series extracted from the Drive UIN files, same method as above.
  // Official MA4 (24/28/29/30 Dec): MCB 86.5, ENGROH 68.5, NBP 66.8 pass the
  // 65% gate; UBL 61.2, TRG 62.5, HBL 54.5, DGKC 53.2, MLCF 51.8, PPL 51.5 below.
  UBL: { series: [44, 42, 59, 68, 58, 67, 65, 53, 57, 54, 62, 55, 79, 64, 86, 86, 45, 57, 53, 66, 62, 58, 56, 40, 52, 68, 64, 72, 62, 73, 45, 69, 58], ma4: 61.2, ma3: 57.3, windowMean: 60.6, chg: 14 },
  NBP: { series: [60, 56, 58, 45, 45, 42, 57, 46, 53, 50, 56, 50, 60, 57, 60, 52, 47, 52, 51, 52, 37, 53, 65, 58, 75, 66, 62, 68, 48, 61, 67, 69, 70], ma4: 66.8, ma3: 68.7, windowMean: 56.0, chg: 10 },
  MCB: { series: [85, 88, 86, 66, 57, 80, 90, 94, 81, 88, 85, 98, 92, 60, 80, 71, 69, 79, 69, 68, 68, 95, 76, 77, 60, 73, 88, 99, 82, 94, 90, 66, 96], ma4: 86.5, ma3: 84.0, windowMean: 80.3, chg: 11 },
  HBL: { series: [55, 65, 52, 55, 52, 52, 51, 51, 50, 67, 75, 77, 60, 50, 59, 52, 49, 58, 67, 53, 76, 72, 48, 54, 68, 63, 47, 50, 57, 61, 40, 65, 52], ma4: 54.5, ma3: 52.3, windowMean: 57.7, chg: -3 },
  ENGROH: { series: [73, 61, 68, 63, 71, 48, 50, 43, 67, 65, 74, 70, 50, 53, 71, 59, 57, 78, 73, 77, 79, 80, 81, 67, 71, 70, 62, 75, 74, 75, 70, 73, 56], ma4: 68.5, ma3: 66.3, windowMean: 66.8, chg: -17 },
  DGKC: { series: [45, 59, 51, 53, 55, 34, 42, 44, 41, 64, 72, 30, 47, 64, 55, 53, 61, 59, 47, 58, 52, 49, 44, 50, 45, 45, 51, 40, 48, 69, 54, 48, 42], ma4: 53.2, ma3: 48.0, windowMean: 50.6, chg: -3 },
  MLCF: { series: [46, 53, 46, 45, 58, 28, 45, 44, 47, 57, 46, 49, 49, 51, 38, 48, 51, 58, 43, 47, 53, 40, 40, 56, 46, 43, 71, 54, 39, 51, 51, 55, 50], ma4: 51.8, ma3: 52.0, windowMean: 48.4, chg: 4 },
  PPL: { series: [48, 68, 61, 65, 65, 51, 66, 48, 50, 54, 74, 77, 44, 55, 56, 47, 42, 64, 63, 55, 50, 50, 62, 58, 63, 59, 66, 57, 63, 45, 48, 59, 54], ma4: 51.5, ma3: 53.7, windowMean: 57.2, chg: 6 },
  TRG: { series: [51, 58, 43, 67, 44, 58, 42, 73, 68, 34, 17, 69, 34, 73, 68, 44, 58, 34, 49, 63, 51, 90, 83, 54, 48, 44, 63, 45, 61, 65, 46, 68, 71], ma4: 62.5, ma3: 61.7, windowMean: 55.6, chg: 20 },
};

/** Latest UIN % (volume) in the series — 24 Dec 2026. */
export function uinLatest(symbol: string): number {
  const s = UIN[symbol];
  return s ? s.series[s.series.length - 1] : 0;
}

/** 2 Dec 2026 UIN % from KseAlert — the 9 tickers it covers, top-30-by-value
 *  only. KseAlert publishes no market total for 2 Dec; the NCCPL market total
 *  (604.9M shares / PKR 33.01B / 54.3% settled by volume) is in MARKET_TOTALS.
 *  EFERT is not one of the app's 30 tickers and is shown here only because
 *  KseAlert covers it. Source: KseAlert, 2 Dec 2026. */
export const UIN_KSEALERT_2DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "FFC", uinPct: 68.61 },
  { symbol: "SYS", uinPct: 59.55 },
  { symbol: "OGDC", uinPct: 63.38 },
  { symbol: "HUBC", uinPct: 74.16 },
  { symbol: "MEBL", uinPct: 63.95 },
  { symbol: "MARI", uinPct: 63.4 },
  { symbol: "LUCK", uinPct: 67.07 },
  { symbol: "PSO", uinPct: 54.73 },
  { symbol: "EFERT", uinPct: 67.42 },
];

/** 3 Dec 2026 UIN % from KseAlert — the 9 system tickers it covers, plus
 *  EFERT, top-30-by-value only. The 3 Dec NCCPL file has now landed, and
 *  KseAlert matched it within 0.5pp on all 10 shared tickers (MEBL 79.40 vs
 *  79, HUBC 89.26 vs 89, EFERT 64.91 vs 65, OGDC 65.38 vs 65, LUCK 59.24 vs
 *  59, FFC 66.29 vs 66, PSO 64.22 vs 64, SYS 52.93 vs 53, MARI 43.78 vs 44,
 *  SAZEW 69.57 vs 70) — second day running that KseAlert tracks NCCPL.
 *  Notable moves vs 2 Dec: HUBC 74.16 → 89.26, MEBL 63.95 → 79.40,
 *  MARI 63.40 → 43.78, LUCK 67.07 → 59.24, SYS 59.55 → 52.93.
 *  Source: KseAlert, 3 Dec 2026. */
export const UIN_KSEALERT_3DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "MEBL", uinPct: 79.4 },
  { symbol: "HUBC", uinPct: 89.26 },
  { symbol: "EFERT", uinPct: 64.91 },
  { symbol: "OGDC", uinPct: 65.38 },
  { symbol: "LUCK", uinPct: 59.24 },
  { symbol: "FFC", uinPct: 66.29 },
  { symbol: "PSO", uinPct: 64.22 },
  { symbol: "SYS", uinPct: 52.93 },
  { symbol: "MARI", uinPct: 43.78 },
  { symbol: "SAZEW", uinPct: 69.57 },
];

/** 4 Dec 2026 UIN % from KseAlert — the 10 system tickers it covers, plus
 *  EFERT, top-30-by-value only. No 4 Dec NCCPL file is in the Drive folder
 *  yet, so there is no same-day NCCPL comparison; the 3 Dec table above
 *  shows KseAlert tracking NCCPL within ~0.5pp on all 10 shared tickers.
 *  Notable moves vs 3 Dec: MARI 43.78 → 75.22, SYS 52.93 → 69.28,
 *  HUBC 89.26 → 71.45, PSO 64.22 → 54.87. Outside the 30 tickers:
 *  POL 97.08%, BAHL 89.99%, UBL 85.75%, FATIMA 82.27% — high delivery,
 *  not system tickers, and delivery alone is not a buy. MLCF 47.57% on
 *  44.3M shares and FCCL 44.97% on 35.5M shares: the two heaviest-volume
 *  names settled under half. Source: KseAlert, 4 Dec 2026. */
export const UIN_KSEALERT_4DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "HUBC", uinPct: 71.45 },
  { symbol: "EFERT", uinPct: 73.38 },
  { symbol: "MEBL", uinPct: 74.06 },
  { symbol: "MARI", uinPct: 75.22 },
  { symbol: "OGDC", uinPct: 63.11 },
  { symbol: "LUCK", uinPct: 60.87 },
  { symbol: "FFC", uinPct: 67.98 },
  { symbol: "CNERGY", uinPct: 58.41 },
  { symbol: "PSO", uinPct: 54.87 },
  { symbol: "NATF", uinPct: 89.13 },
  { symbol: "SYS", uinPct: 69.28 },
];

/** KseAlert — 7 Dec 2026 UIN % (top-30-by-value only). No 7 Dec NCCPL file
 *  in the Drive folder yet, so no same-day verification; KseAlert matched
 *  NCCPL within 0.5pp on 2–3 Dec. Notable moves vs 4 Dec: SYS 69.28 → 77.68,
 *  MARI 75.22 → 66.46, HUBC 71.45 → 63.39, PSO 54.87 → 59.98, SAZEW 71.30
 *  (no 4 Dec print). KEL 85.81% is Strict Avoid — high delivery, not a buy.
 *  Outside the 30 tickers: THCCL 82.08%, FATIMA 77.79%, MCB 68.80%,
 *  TPL 68.86%, ATRL 69.34%, UBL 44.76% on 22.1M shares (heaviest delivered
 *  value, PKR 3.18B). MLCF 50.69% on 9.7M shares and PRL 38.20% on 8.8M
 *  shares: heavy-volume names settling under half again. Source: KseAlert,
 *  7 Dec 2026. */
export const UIN_KSEALERT_7DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "SYS", uinPct: 77.68 },
  { symbol: "MEBL", uinPct: 71.25 },
  { symbol: "SAZEW", uinPct: 71.3 },
  { symbol: "FFC", uinPct: 70.37 },
  { symbol: "MARI", uinPct: 66.46 },
  { symbol: "CNERGY", uinPct: 63.94 },
  { symbol: "HUBC", uinPct: 63.39 },
  { symbol: "LUCK", uinPct: 61.51 },
  { symbol: "PSO", uinPct: 59.98 },
  { symbol: "OGDC", uinPct: 59.81 },
  { symbol: "KEL", uinPct: 85.81 },
];


/** KseAlert — 11 Dec 2026 UIN % (top-30-by-value only). No 11 Dec NCCPL
 *  file in the Drive folder yet, so no same-day verification; KseAlert
 *  matched NCCPL within 0.5pp on 2, 3, 8, 9 and 10 Dec. Provisional MA4
 *  (8, 9, 10 Dec NCCPL + 11 Dec KseAlert): MEBL 82.6, HUBC 75.9,
 *  MARI 75.2, FFC 70.1, SAZEW 67.2, OGDC 66.8 (back above the 65% gate
 *  provisionally), LUCK 63.8 (49.26% print pulls it back below), PSO 58.1.
 *  Outside the 30 tickers: BAHL 95.32%, SGF 93.53%, EFERT 89.65%,
 *  UBL 62.00% on 15.79M shares (PKR 2.88B delivered, heaviest value).
 *  Source: KseAlert, 11 Dec 2026. */
export const UIN_KSEALERT_11DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "MARI", uinPct: 79.94 },
  { symbol: "MEBL", uinPct: 79.53 },
  { symbol: "SAZEW", uinPct: 78.74 },
  { symbol: "HUBC", uinPct: 71.61 },
  { symbol: "OGDC", uinPct: 68.11 },
  { symbol: "FFC", uinPct: 64.48 },
  { symbol: "PSO", uinPct: 54.21 },
  { symbol: "LUCK", uinPct: 49.26 },
  { symbol: "EFERT", uinPct: 89.65 },
];

/** KseAlert — 14 Dec 2026 UIN % (top-30-by-value only). No 11 or 14 Dec
 *  NCCPL file in the Drive folder yet, so no same-day verification;
 *  KseAlert matched NCCPL within 0.5pp on 2, 3, 8, 9 and 10 Dec.
 *  Provisional MA4 (9, 10 Dec NCCPL + 11, 14 Dec KseAlert): MEBL 81.0,
 *  HUBC 74.8, MARI 71.6, SAZEW 70.3, FFC 69.7, OGDC 66.0 (stays above
 *  the 65% gate provisionally), LUCK 65.6 (back above it after 63.8),
 *  PSO 52.4. PIBTL 88.77% has no 11 Dec print, so no like-for-like MA4.
 *  Outside the 30 tickers: DSIL 97.30%, MCB 95.31%, BAPL 91.08%,
 *  UBL 57.63% on 8.34M shares (PKR 1.40B delivered, heaviest value).
 *  Source: KseAlert, 14 Dec 2026. */
export const UIN_KSEALERT_14DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "PIBTL", uinPct: 88.77 },
  { symbol: "MEBL", uinPct: 76.39 },
  { symbol: "HUBC", uinPct: 71.72 },
  { symbol: "SAZEW", uinPct: 70.3 },
  { symbol: "LUCK", uinPct: 70.24 },
  { symbol: "FFC", uinPct: 67.2 },
  { symbol: "MARI", uinPct: 65.59 },
  { symbol: "OGDC", uinPct: 64.71 },
  { symbol: "PSO", uinPct: 42.46 },
];

/** KseAlert — 15 Dec 2026 UIN % (top-30-by-value only). No 11, 14 or
 *  15 Dec NCCPL file in the Drive folder yet, so no same-day
 *  verification; KseAlert matched NCCPL within 0.5pp on 2, 3, 8, 9
 *  and 10 Dec. Only FFC and HUBC of the system names printed in the
 *  top 30 (plus CNERGY and KEL). Provisional MA4 (10 Dec NCCPL +
 *  11, 14, 15 Dec KseAlert): FFC 68.8, HUBC 72.8 — both stay above
 *  the 65% gate provisionally. Outside the 30 tickers: ENGROH
 *  81.23% (PKR 371.22M delivered, heaviest value), EFERT 69.83%,
 *  BAHL 87.94%, HALEON 98.54%, KOHC 85.99%, BAPL 57.42% on
 *  83.50M shares, HBL 48.07%. Source: KseAlert, 15 Dec 2026. */
export const UIN_KSEALERT_15DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "KEL", uinPct: 77.92 },
  { symbol: "FFC", uinPct: 69.52 },
  { symbol: "CNERGY", uinPct: 63.97 },
  { symbol: "HUBC", uinPct: 61.98 },
];

/** KseAlert — 16 Dec 2026 UIN % (top-30-by-value only). No 11, 14, 15
 *  or 16 Dec NCCPL file in the Drive folder yet. Provisional MA4
 *  (11, 14, 15, 16 Dec KseAlert) only where all four prints exist:
 *  FFC 72.7, HUBC 66.0 — both stay above the 65% gate provisionally,
 *  HUBC narrowing. Outside the 30 tickers: MTL 98.51%, POL 91.86%,
 *  BAPL 88.42%, EFERT 73.95%, ENGROH 67.25%, UBL 39.79% (PKR 1.12B
 *  delivered, heaviest value). Source: KseAlert, 16 Dec 2026. */
export const UIN_KSEALERT_16DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "FFC", uinPct: 89.6 },
  { symbol: "MEBL", uinPct: 78.91 },
  { symbol: "SAZEW", uinPct: 73.65 },
  { symbol: "OGDC", uinPct: 71.65 },
  { symbol: "LUCK", uinPct: 68.83 },
  { symbol: "MARI", uinPct: 59.12 },
  { symbol: "HUBC", uinPct: 58.62 },
  { symbol: "PSO", uinPct: 54.07 },
  { symbol: "KEL", uinPct: 38.03 },
  { symbol: "WAVESAPP", uinPct: 36.5 },
];

/** 17 Dec 2026 UIN % from KseAlert (top-30-by-value only) — published the
 *  same evening the official NCCPL 11/14/15/16/17 Dec files landed in Drive
 *  (18 Dec), so this is now a verification record, not a provisional read:
 *  every shared ticker matches NCCPL within 0.5pp (MEBL 82.24 vs 82,
 *  LUCK 73.46 vs 73, HUBC 72.00 vs 72, SYS 68.95 vs 69, FFC 65.07 vs 65,
 *  OGDC 63.37 vs 63, SAZEW 61.15 vs 61, PSO 59.60 vs 60, MARI 57.28 vs 57).
 *  The same check passes for the 11, 14, 15 and 16 Dec provisional tables
 *  above — KseAlert verified against NCCPL on nine days now.
 *  Source: KseAlert, 17 Dec 2026. */
export const UIN_KSEALERT_17DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "MEBL", uinPct: 82.24 },
  { symbol: "LUCK", uinPct: 73.46 },
  { symbol: "HUBC", uinPct: 72.0 },
  { symbol: "SYS", uinPct: 68.95 },
  { symbol: "FFC", uinPct: 65.07 },
  { symbol: "OGDC", uinPct: 63.37 },
  { symbol: "SAZEW", uinPct: 61.15 },
  { symbol: "PSO", uinPct: 59.6 },
  { symbol: "MARI", uinPct: 57.28 },
];

/** 18 Dec 2026 UIN % from KseAlert (top-30-by-value only) — verification
 *  record: the official NCCPL 18 Dec file landed in Drive the same evening
 *  (19 Dec run), and every shared ticker matches NCCPL within 0.5pp
 *  (BAHL 92.99 vs 93, FFC 73.18 vs 73, OGDC 54.43 vs 54, SAZEW 54.01 vs 54,
 *  MARI 62.00 vs 62, HUBC 62.52 vs 63). KseAlert's market line (57.9% of
 *  397.14M shares, 93.0% of PKR 68.12B) matches the official file exactly —
 *  ten verified days. Source: KseAlert, 18 Dec 2026. */
export const UIN_KSEALERT_18DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "BAHL", uinPct: 92.99 },
  { symbol: "FFC", uinPct: 73.18 },
  { symbol: "UBL", uinPct: 68.21 },
  { symbol: "NBP", uinPct: 66.45 },
  { symbol: "HUBC", uinPct: 62.52 },
  { symbol: "LUCK", uinPct: 62.0 },
  { symbol: "MARI", uinPct: 62.0 },
  { symbol: "PPL", uinPct: 58.96 },
  { symbol: "OGDC", uinPct: 54.43 },
  { symbol: "SAZEW", uinPct: 54.01 },
];

/** 21 Dec 2026 UIN % from KseAlert (top-30-by-value only) — verification
 *  record: the official NCCPL 21 Dec file landed in Drive 22 Dec evening
 *  and matches within 0.5pp (eleven verified days). Market line: 58.5% of 406.25M shares,
 *  92.0% of PKR 67.73B, 514 symbols. Provisional MA4 (16, 17, 18 Dec
 *  NCCPL + 21 Dec KseAlert): MEBL 80.0, FFC 75.7, HUBC 68.0 and
 *  LUCK 66.0 back above the 65% gate, OGDC 65.3 marginal pass,
 *  MARI 62.6, SAZEW 61.1, NML 60.7, PSO 54.5, CNERGY 51.7 below.
 *  Official MA4 stays on 18 Dec NCCPL; no verdict changed on proxy
 *  prints. Source: KseAlert, 21 Dec 2026. */
export const UIN_KSEALERT_21DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "ABL", uinPct: 99.89 },
  { symbol: "AGP", uinPct: 99.24 },
  { symbol: "KOHC", uinPct: 85.71 },
  { symbol: "MEBL", uinPct: 78.98 },
  { symbol: "HUBC", uinPct: 78.03 },
  { symbol: "FFC", uinPct: 74.6 },
  { symbol: "MARI", uinPct: 72.33 },
  { symbol: "OGDC", uinPct: 72.06 },
  { symbol: "MLCF", uinPct: 70.84 },
  { symbol: "LUCK", uinPct: 66.14 },
  { symbol: "PPL", uinPct: 65.94 },
  { symbol: "UBL", uinPct: 63.53 },
  { symbol: "BOP", uinPct: 63.38 },
  { symbol: "SAZEW", uinPct: 55.38 },
  { symbol: "NML", uinPct: 54.88 },
  { symbol: "PSO", uinPct: 47.93 },
  { symbol: "HBL", uinPct: 46.53 },
  { symbol: "CNERGY", uinPct: 43.76 },
];

/** 22 Dec 2026 UIN % from KseAlert (top-30-by-value only) — verification
 *  record: the official NCCPL 22 Dec file landed in Drive the same evening
 *  and matches within 0.5pp (twelve verified days). Market line: 59.2% of
 *  377.74M shares, 70.7% of PKR 26.00B. Official MA4 (17, 18, 21, 22 Dec
 *  NCCPL): HUBC 68.2 back above the 65% gate, OGDC 64.2 falls below,
 *  LUCK 64.0 still below (provisional flip did not confirm), SYS 65.5
 *  marginal pass, MEBL 79.2, FFC 69.5, MARI 61.5, SAZEW 58.5, NML 54.5.
 *  Source: KseAlert, 22 Dec 2026. */
export const UIN_KSEALERT_22DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "MCB", uinPct: 99.32 },
  { symbol: "OGDC", uinPct: 68.12 },
  { symbol: "BOP", uinPct: 67.09 },
  { symbol: "UBL", uinPct: 71.77 },
  { symbol: "NBP", uinPct: 67.67 },
  { symbol: "PPL", uinPct: 57.15 },
  { symbol: "PRL", uinPct: 24.17 },
  { symbol: "HASCOL", uinPct: 86.03 },
  { symbol: "MLCF", uinPct: 53.61 },
  { symbol: "HUBC", uinPct: 59.98 },
  { symbol: "TRG", uinPct: 44.96 },
  { symbol: "ATRL", uinPct: 49.54 },
  { symbol: "FFC", uinPct: 65.12 },
  { symbol: "ENGROH", uinPct: 74.87 },
  { symbol: "MARI", uinPct: 54.58 },
  { symbol: "NML", uinPct: 50.09 },
  { symbol: "MEBL", uinPct: 75.56 },
  { symbol: "BAFL", uinPct: 74.32 },
  { symbol: "LUCK", uinPct: 61.19 },
  { symbol: "PSO", uinPct: 48.0 },
  { symbol: "SAZEW", uinPct: 64.24 },
  { symbol: "ITANZ", uinPct: 49.83 },
  { symbol: "AGP", uinPct: 98.81 },
  { symbol: "KOHC", uinPct: 89.95 },
  { symbol: "SNGP", uinPct: 69.94 },
  { symbol: "NRL", uinPct: 33.56 },
  { symbol: "HBL", uinPct: 49.8 },
  { symbol: "CNERGY", uinPct: 39.65 },
  { symbol: "FCCL", uinPct: 50.79 },
  { symbol: "KEL", uinPct: 69.32 },
];


/** 23 Dec 2026 UIN % from KseAlert (top-30-by-value only, provisional
 *  until the NCCPL file lands). Market line: 56.6% of 283.23M shares,
 *  74.1% of PKR 19.11B, 505 symbols. Provisional MA4 (18, 21, 22 Dec
 *  NCCPL + 23 Dec KseAlert): MEBL 78.8, FFC 69.6, HUBC 69.3, LUCK 67.0
 *  back above the 65% gate on proxy prints, OGDC 65.4 marginal proxy
 *  pass, MARI 60.3, SAZEW 59.0, PSO 53.7 below. Official MA4 stays on
 *  22 Dec NCCPL; no verdict changed on proxy prints.
 *  Source: KseAlert, 23 Dec 2026. */
export const UIN_KSEALERT_23DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "OGDC", uinPct: 58.77 },
  { symbol: "PPL", uinPct: 62.8 },
  { symbol: "PRL", uinPct: 36.3 },
  { symbol: "BOP", uinPct: 55.29 },
  { symbol: "MLCF", uinPct: 39.1 },
  { symbol: "ATRL", uinPct: 67.05 },
  { symbol: "FFC", uinPct: 65.52 },
  { symbol: "AKBL", uinPct: 65.36 },
  { symbol: "ENGROH", uinPct: 73.79 },
  { symbol: "NOVENTRA", uinPct: 51.03 },
  { symbol: "UBL", uinPct: 61.5 },
  { symbol: "ZUMA", uinPct: 52.35 },
  { symbol: "HBL", uinPct: 56.99 },
  { symbol: "POL", uinPct: 66.73 },
  { symbol: "HUBC", uinPct: 76.19 },
  { symbol: "LUCK", uinPct: 68.09 },
  { symbol: "NBP", uinPct: 47.85 },
  { symbol: "MEBL", uinPct: 78.36 },
  { symbol: "ITANZ", uinPct: 38.64 },
  { symbol: "MARI", uinPct: 57.02 },
  { symbol: "PAEL", uinPct: 61.04 },
  { symbol: "SEARL", uinPct: 79.51 },
  { symbol: "PSO", uinPct: 58.9 },
  { symbol: "MCB", uinPct: 82.48 },
  { symbol: "BAFL", uinPct: 61.02 },
  { symbol: "PIAHCLA", uinPct: 42.13 },
  { symbol: "AICL", uinPct: 31.73 },
  { symbol: "SAZEW", uinPct: 56.04 },
  { symbol: "DGKC", uinPct: 47.72 },
  { symbol: "FCCL", uinPct: 55.09 },
];

/** 31 Dec 2026 UIN % from KseAlert (top-30-by-delivered-value only,
 *  provisional until the NCCPL file lands; no 31 Dec file in Drive at
 *  1 Jan check). Market line: 58.0% of 649.07M shares, 85.4% of
 *  PKR 37.75B, 523 symbols. Provisional MA4 (28/29/30 Dec official
 *  NCCPL + 31 Dec KseAlert): FFC 77.2, MARI 75.8, MEBL 75.0, WTL 68.5,
 *  HUBC 67.3 pass; OGDC 64.9, PSO 63.9, SYS 63.2, AIRLINK 63.0,
 *  KEL 61.4 below; LUCK 59.7 drops below the 65% gate on proxy prints
 *  (official MA4 to 30 Dec was a marginal 65.8). Official MA4 stays
 *  on 30 Dec NCCPL; no verdict changed on proxy prints.
 *  Source: KseAlert, 31 Dec 2026. */
export const UIN_KSEALERT_31DEC: { symbol: string; uinPct: number }[] = [
  { symbol: "UBL", uinPct: 77.01 },
  { symbol: "NOVENTRA", uinPct: 69.77 },
  { symbol: "ATRL", uinPct: 60.61 },
  { symbol: "MARI", uinPct: 69.36 },
  { symbol: "FFC", uinPct: 75.81 },
  { symbol: "NBP", uinPct: 56.42 },
  { symbol: "OGDC", uinPct: 73.52 },
  { symbol: "SYS", uinPct: 69.82 },
  { symbol: "PPL", uinPct: 61.55 },
  { symbol: "PSO", uinPct: 68.58 },
  { symbol: "LUCK", uinPct: 54.64 },
  { symbol: "MLCF", uinPct: 60.29 },
  { symbol: "ENGROH", uinPct: 78.09 },
  { symbol: "PTC", uinPct: 75.95 },
  { symbol: "TRG", uinPct: 82.82 },
  { symbol: "PRL", uinPct: 32.73 },
  { symbol: "NRL", uinPct: 44.7 },
  { symbol: "DGKC", uinPct: 57.82 },
  { symbol: "HUBC", uinPct: 58.05 },
  { symbol: "AKBL", uinPct: 56.62 },
  { symbol: "MEBL", uinPct: 76.06 },
  { symbol: "BOP", uinPct: 39.24 },
  { symbol: "WTL", uinPct: 61.12 },
  { symbol: "ITANZ", uinPct: 72.77 },
  { symbol: "MCB", uinPct: 93.2 },
  { symbol: "HBL", uinPct: 56.51 },
  { symbol: "KEL", uinPct: 90.67 },
  { symbol: "SEARL", uinPct: 74.89 },
  { symbol: "SAIF", uinPct: 27.05 },
  { symbol: "AIRLINK", uinPct: 85.05 },
];

/** 1 Jan 2027 UIN % from KseAlert (top-30-by-delivered-value only,
 *  provisional until the NCCPL files land; no 31 Dec or 1 Jan file in
 *  Drive at 2 Jan check). Market line: 64.3% of 439.17M shares, 62.1%
 *  of PKR 11.98B, 493 symbols. Provisional MA4 (29/30 Dec official
 *  NCCPL + 31 Dec/1 Jan KseAlert): MEBL 76.5, FFC 74.3, UBL 71.3,
 *  MARI 71.0, TRG 70.8 (Avoid — kill-switch), OGDC 68.5 back above
 *  the 65% gate on proxy prints, HUBC 67.2, ENGROH 66.1 pass;
 *  PSO 63.5, KEL 63.3, NBP 63.0, LUCK 61.9 (still below despite a
 *  70.99 print), PPL 61.7, MLCF 57.6 below. No SYS print. Official
 *  MA4 stays on 30 Dec NCCPL; no verdict changed on proxy prints.
 *  Source: KseAlert, 1 Jan 2027. */
export const UIN_KSEALERT_1JAN: { symbol: string; uinPct: number }[] = [
  { symbol: "ENGROH", uinPct: 57.16 },
  { symbol: "UBL", uinPct: 81.16 },
  { symbol: "FFC", uinPct: 69.29 },
  { symbol: "BOP", uinPct: 51.62 },
  { symbol: "NBP", uinPct: 56.43 },
  { symbol: "NOVENTRA", uinPct: 85.75 },
  { symbol: "PIBTL", uinPct: 97.97 },
  { symbol: "AKBL", uinPct: 58.45 },
  { symbol: "PPL", uinPct: 72.42 },
  { symbol: "PRL", uinPct: 38.77 },
  { symbol: "BAPL", uinPct: 97.66 },
  { symbol: "CSIL", uinPct: 69.48 },
  { symbol: "SSGC", uinPct: 86.62 },
  { symbol: "HUBC", uinPct: 64.88 },
  { symbol: "LUCK", uinPct: 70.99 },
  { symbol: "QTECH", uinPct: 99.79 },
  { symbol: "OGDC", uinPct: 74.61 },
  { symbol: "MLCF", uinPct: 65.16 },
  { symbol: "MARI", uinPct: 60.77 },
  { symbol: "PTC", uinPct: 72.05 },
  { symbol: "MEBL", uinPct: 79.87 },
  { symbol: "ZAL", uinPct: 45.32 },
  { symbol: "KEL", uinPct: 73.63 },
  { symbol: "PSO", uinPct: 68.58 },
  { symbol: "TRG", uinPct: 61.38 },
  { symbol: "NML", uinPct: 75.29 },
  { symbol: "GHNI", uinPct: 30.66 },
  { symbol: "TSPL", uinPct: 84.95 },
  { symbol: "ATRL", uinPct: 72.23 },
  { symbol: "EFERT", uinPct: 65.41 },
];

/** Daily FIPI net flow (USD mn), 13 Nov 2026 – 1 Jan 2027 (1 Jan KseAlert +$803,491; FinHisaab +$0.80M; SmartMoney still on 31 Dec).
 *  Source: BMA Capital daily investor-flow tables (NCCPL data),
 *  via ~/workspace/trading/images-audio-synthesis-2026-12-02.md; 3 Dec from
 *  KseAlert (+$1,567,977) — FinHisaab prints +$1.54M, SmartMoney +$1.57M;
 *  4 Dec from KseAlert (+$2,310,414) — FinHisaab +$2.27M, SmartMoney +$2.31M;
 *  7 Dec from KseAlert (−$1,585,615) — FinHisaab −$1.56M, SmartMoney −$1.59M;
 *  8 Dec from KseAlert (−$964,961) — FinHisaab −$0.96M, SmartMoney −$0.97M;
 *  9 Dec from KseAlert (+$129,547) — FinHisaab +$0.13M, SmartMoney +$0.13M,
 *  BMA image +$0.13M; 10 Dec from KseAlert (+$2,312,012) — FinHisaab +$2.28M,
 *  SmartMoney +$2.31M, BMA image +$2.31M; 11 Dec from KseAlert
 *  (+$70,214) — FinHisaab +$0.07M, SmartMoney +$0.07M; 14 Dec from
 *  KseAlert (+$366,806) — FinHisaab +$0.36M, SmartMoney still on 11 Dec;
 *  15 Dec from KseAlert (−$1,608,035) — FinHisaab −$1.60M, SmartMoney −$1.61M; 16 Dec from KseAlert (−$218,360) — FinHisaab −$0.22M, SmartMoney −$0.22M;
 *  17 Dec from KseAlert (+$251,527) — FinHisaab +$0.24M, SmartMoney +$0.24M, BMA image +$0.25M; 18 Dec from KseAlert (−$168,907) — FinHisaab −$0.17M, SmartMoney −$0.17M, BMA image −$0.17M; 21 Dec from KseAlert (−$443,980) — FinHisaab −$0.44M, SmartMoney −$0.44M, BMA image −$0.44M; 22 Dec from KseAlert (−$574,178) — FinHisaab −$0.57M, SmartMoney −$0.57M, BMA image −$0.57M.
 *  Positive = net foreign buying that day. */
export const FIPI_DAILY: { date: string; netUsdMn: number }[] = [
  { date: "13 Nov 2026", netUsdMn: 0.65 },
  { date: "16 Nov 2026", netUsdMn: -0.34 },
  { date: "17 Nov 2026", netUsdMn: 0.52 },
  { date: "18 Nov 2026", netUsdMn: 0.66 },
  { date: "19 Nov 2026", netUsdMn: -0.52 },
  { date: "20 Nov 2026", netUsdMn: -0.56 },
  { date: "23 Nov 2026", netUsdMn: -1.54 },
  { date: "24 Nov 2026", netUsdMn: -0.22 },
  { date: "25 Nov 2026", netUsdMn: -1.2 },
  { date: "26 Nov 2026", netUsdMn: -0.25 },
  { date: "27 Nov 2026", netUsdMn: -0.45 },
  { date: "30 Nov 2026", netUsdMn: -4.09 },
  { date: "1 Dec 2026", netUsdMn: -0.54 },
  { date: "2 Dec 2026", netUsdMn: 0.46 },
  { date: "3 Dec 2026", netUsdMn: 1.57 },
  { date: "4 Dec 2026", netUsdMn: 2.31 },
  { date: "7 Dec 2026", netUsdMn: -1.59 },
  { date: "8 Dec 2026", netUsdMn: -0.96 },
  { date: "9 Dec 2026", netUsdMn: 0.13 },
  { date: "10 Dec 2026", netUsdMn: 2.31 },
  { date: "11 Dec 2026", netUsdMn: 0.07 },
  { date: "14 Dec 2026", netUsdMn: 0.37 },
  { date: "15 Dec 2026", netUsdMn: -1.61 },
  { date: "16 Dec 2026", netUsdMn: -0.22 },
  { date: "17 Dec 2026", netUsdMn: 0.25 },
  { date: "18 Dec 2026", netUsdMn: -0.17 },
  { date: "21 Dec 2026", netUsdMn: -0.44 },
  { date: "22 Dec 2026", netUsdMn: -0.57 },
  { date: "23 Dec 2026", netUsdMn: -1.32 },
  { date: "24 Dec 2026", netUsdMn: 0.96 },
  { date: "28 Dec 2026", netUsdMn: 0.39 },
  { date: "29 Dec 2026", netUsdMn: -0.05 },
  { date: "30 Dec 2026", netUsdMn: -0.66 },
  { date: "31 Dec 2026", netUsdMn: 0.48 },
  { date: "1 Jan 2027", netUsdMn: 0.8 },
];

/** Cumulative FIPI flows as reported by FinHisaab (NCCPL), 16 Dec 2026.
 *  The 16 Dec daily print is KseAlert's: −$218,360 (FinHisaab
 *  −$0.22M, SmartMoney −$0.22M). WTD (14–16 Dec) −$1.45M, MTD
 *  +$2.26M, FYTD −$70.73M as reported. Cumulatives are quoted as
 *  reported. */
export const FIPI_CUMULATIVE = {
  source: "FinHisaab / NCCPL, 1 Jan 2027",
  day1Jan: "+$0.80M (KseAlert: +$803,491; FinHisaab +$0.80M; SmartMoney still on 31 Dec)",
  day31Dec: "+$0.48M (KseAlert: +$484,886; FinHisaab +$0.48M; SmartMoney +$0.48M)",
  day30Dec: "−$0.66M (KseAlert: −$659,094; FinHisaab equity-only −$0.65M; BMA image −$0.66M)",
  day29Dec: "−$0.05M (KseAlert: −$48,232 incl. debt −$18,006; FinHisaab equity-only −$0.03M)",
  day28Dec: "+$0.39M (FinHisaab; KseAlert confirms +$396,874)",
  day24Dec: "+$0.96M (KseAlert: +$962,494; FinHisaab: +$0.96M; BMA image: +$0.96M)",
  day23Dec: "−$1.32M (KseAlert: −$1,321,297; FinHisaab: −$1.31M)",
  day22Dec: "−$0.57M (KseAlert: −$574,178; FinHisaab: −$0.57M)",
  day21Dec: "−$0.44M (KseAlert: −$443,980; FinHisaab: −$0.44M)",
  day18Dec: "−$0.17M (KseAlert: −$168,907; FinHisaab: −$0.17M)",
  day17Dec: "+$0.25M (KseAlert: +$251,527; FinHisaab: +$0.24M)",
  day16Dec: "−$0.22M (KseAlert: −$218,360; FinHisaab: −$0.22M)",
  day15Dec: "−$1.61M (KseAlert: −$1,608,035; FinHisaab: −$1.60M)",
  day14Dec: "+$0.37M (KseAlert: +$366,806; FinHisaab: +$0.36M)",
  day11Dec: "+$0.07M (KseAlert: +$70,214; FinHisaab: +$0.07M)",
  day10Dec: "+$2.31M (KseAlert: +$2,312,012; FinHisaab: +$2.28M)",
  day9Dec: "+$0.13M (KseAlert: +$129,547; FinHisaab: +$0.13M)",
  day8Dec: "−$0.96M (KseAlert: −$964,961; FinHisaab: −$0.96M)",
  day7Dec: "−$1.59M (KseAlert: −$1,585,615; FinHisaab: −$1.56M)",
  day4Dec: "+$2.31M (KseAlert: +$2,310,414; FinHisaab: +$2.27M)",
  day3Dec: "+$1.57M (KseAlert: +$1,567,977; FinHisaab: +$1.54M)",
  day2Dec: "+$0.45M (KseAlert: +$461,436)",
  dec1: "−$0.54M",
  nov30: "−$4.09M",
  wtd7Dec: "+$0.98M",
  mtd1To8Dec: "+$0.80M",
  fytd1JulTo8Dec: "−$71.06M",
};

/** Longer cumulative context — AKD Securities flows sheet, 27 Nov 2026
 *  (NCCPL, PSX & AKD Research). */
export const FIPI_CUMULATIVE_27NOV = {
  source: "AKD Securities, 27 Nov 2026 (NCCPL)",
  cytd: "−$666.50M (foreign corporates −$747.9M; overseas Pakistanis +$84.5M)",
  mtdNov: "−$14.99M",
  note: "Individuals CYTD +$221.05M and companies CYTD +$556.06M absorbed the foreign selling — the system's own 'foreigners sold for months while locals bought' pattern, quantified for CYTD 2026.",
};

/** Debt-column warning — read this before trusting any FIPI/LIPI table.
 *  The BMA tables split each investor class into REG / NDM / FUT and a Debt
 *  column. On 11 of the 20 days (20, 23, 24, 26, 30 Nov; 1, 2, 3, 4, 7, 8 Dec — 9 and 10 Dec's Debt columns are clean) the headline
 *  Banks/DFIs and Mutual Funds prints are dominated by Debt, not equity:
 *  20 Nov Mutual Funds +124.06 was entirely debt (+124.08); 23 Nov Banks/DFIs
 *  +107.44 was debt +106.43; 30 Nov Banks/DFIs +65.02 was debt +64.71; 2 Dec
 *  Mutual Funds −41.33 was debt −32.68 (equity ≈ −8.65, still the heaviest MF
 *  3 Dec Banks/DFIs debt +33.09 vs equity
 *  −3.53, Mutual Funds debt −34.55 vs equity −16.43 (SmartMoney); 4 Dec
 *  Banks/DFIs debt −94.36 vs equity −9.50, Mutual Funds debt +89.83 vs
 *  equity +3.88 (SmartMoney); 7 Dec Banks/DFIs debt +142.33 vs equity −4.69,
 *  Mutual Funds debt −142.52 vs equity +1.51 (SmartMoney) — the two debt
 *  prints nearly cancel, a debt-market transfer between Banks and MFs, not
 *  equity flow. Use the EQUITY column only — the Debt column creates phantom
 *  institutional flows.
 *  Source: BMA tables, via the images-audio synthesis, 2 Dec 2026;
 *  3 Dec debt split: SmartMoney, 3 Dec 2026; 4 Dec: SmartMoney, 4 Dec 2026;
 *  7 Dec: SmartMoney, 7 Dec 2026. */
export const FIPI_DEBT_WARNING =
  "Use the EQUITY column only. The Debt column creates phantom institutional flows — e.g. 20 Nov 2026: Mutual Funds +$124.06M was entirely debt (+$124.08M); equity was ≈ −$0.02M. Strip debt before reading Banks/DFIs and Mutual Funds.";

export interface NdmFlag {
  symbol: string;
  date: string;
  volume: string;
  price: string;
  value: string;
  note: string;
}

export const NDM_FLAGS: NdmFlag[] = [
  {
    symbol: "WAVES",
    date: "27 Nov 2026",
    volume: "34.4M shares",
    price: "Rs 9.06",
    value: "PKR 311.7M (6 deals)",
    note: "Largest off-market print of the day — but WAVES is Strict Avoid, and NDM is negotiated deals, not order-book demand. Same day WAVES settled only 2.95% on 35.6M shares: near-total intraday churn. Source: AKD flows sheet, 27 Nov 2026.",
  },
  {
    symbol: "PIBTL",
    date: "27 Nov 2026",
    volume: "9.75M shares",
    price: "Rs 13.25",
    value: "PKR 129.2M (1 deal)",
    note: "Off-market block plus 80.17% UIN settlement the same day (AKD UIN sheet, 27 Nov) — the strongest combined tape print in the window for a turnaround name. A second, separate 9.75M-share block printed on 30 Nov at Rs 13.40. Source: AKD flows sheet, 27 Nov 2026.",
  },
  {
    symbol: "PIBTL",
    date: "30 Nov 2026",
    volume: "9.75M shares",
    price: "Rs 13.40",
    value: "Rs 130.65M (IGI Finex)",
    note: "Big negotiated block the same day its UIN settlement was 91% — then 56% on 1 Dec, 49% on 2 Dec, 61% on 3 Dec (MA4 64.2, below the 65% scanner gate).",
  },
  {
    symbol: "KEL",
    date: "1 Dec 2026",
    volume: "4.18M shares",
    price: "Rs 5.97",
    value: "Rs 24.9M",
    note: "20.0M shares traded on 1 Dec, only 50% settled — heavy trading, half of it churn.",
  },
  {
    symbol: "UBL",
    date: "3 Dec 2026",
    volume: "9.75M shares",
    price: "Rs 342.87–360.00",
    value: "PKR 3,408.2M (66 deals)",
    note: "77% of the day's NDM value and the biggest single-ticker NDM print of the window — but UBL is not one of the app's 30 tickers, and NDM is negotiated deals, not order-book demand. Same day UBL settled 86% on 11.7M shares in the regular market. Source: NCCPL NDM file, 3 Dec 2026.",
  },
  {
    symbol: "GHNI",
    date: "7 Dec 2026",
    volume: "178,540 shares",
    price: "Rs 1,162.00–1,199.06",
    value: "PKR 209.2M (3 legs)",
    note: "Largest NDM print of 7 Dec — two member-to-member legs (70,000 sh each, Intermarket/Interactive) plus a 38,540 sh client leg at Rs 1,199.06. GHNI is an AHL alpha stock (8 Dec Strategy 2027). Same day GHNI settled only 41% in the regular market. Source: NCCPL NDM file, 7 Dec 2026.",
  },
  {
    symbol: "KEL",
    date: "8 Dec 2026",
    volume: "30,000,000 shares",
    price: "Rs 6.80",
    value: "PKR 204.0M (1 deal, DJM / JS Global)",
    note: "KEL is also the most-traded regular-market name on 8 Dec (70.0M shares, 68% settled) — NDM is negotiated-block flow, not order-book demand, and KEL is Strict Avoid. Same day TBL printed 30M shares (PKR 313.1M, three 10M-sh legs); KEL + TBL are 72% of the day's NDM volume. Source: NCCPL NDM file, 8 Dec 2026.",
  },
  {
    symbol: "PTC",
    date: "9 Dec 2026",
    volume: "10,000,000 shares",
    price: "Rs 44.00",
    value: "PKR 440.0M (1 deal, Foundation Securities)",
    note: "Largest NDM print of 9 Dec — 40% of the day's NDM value; same day PTC settled 88% on 13.19M regular-market shares. BAPL printed another 29.02M shares (PKR 290.2M, six legs); PTC + BAPL are 66% of 9 Dec NDM value. Negotiated-block flow, not order-book demand. Source: NCCPL NDM file, 9 Dec 2026.",
  },
  {
    symbol: "TREET",
    date: "10 Dec 2026",
    volume: "3,001,000 shares",
    price: "Rs 24.69",
    value: "PKR 74.1M (1 deal, member-to-member)",
    note: "Largest NDM print of 10 Dec — a quiet NDM day overall (22 deals, PKR 283.7M, quietest since 2 Dec). Client-to-client blocks in fund-held names printed at Thursday close prices via Sherman Securities: OGDC 100,000 sh @ Rs 291.62, HUBC 110,000 sh @ Rs 210.59, MARI 30,000 sh @ Rs 697.02. Negotiated-block flow at close prices, not order-book demand. Source: NCCPL NDM file, 10 Dec 2026.",
  },
  {
    symbol: "MEHT",
    date: "3 Dec 2026",
    volume: "5.16M shares",
    price: "Rs 149.50–150.08 ready / Rs 156.95 future",
    value: "PKR 791.9M (14 rows, 7 paired legs)",
    note: "Ready legs settle 4 Dec, future legs at Rs 156.95 settle 12 Jan 27. Same day MEHT's regular-market UIN % was 0.35% (18,097 of 5,184,767 settled) — almost all MEHT volume was off-market. Source: NCCPL NDM file, 3 Dec 2026.",
  },
];

export const TAPE_NOTES: string[] = [
  "30 Nov 2026 totals CORRECTED vs the earlier 2-day file: 660.9M shares / PKR 43.06B / 59.8% settled by volume (was 635.1M / PKR 42.01B / 62.2%). The old file excluded FLYNG and IMS, whose UIN % prints as '-'. Per-ticker figures for 30 Nov are unchanged. Source: NCCPL UIN file, 30 Nov 2026.",
  "High UIN % alone is NOT a buy. On 1 Dec WAVES settled 98% and on 27 Nov UNITY settled 89.76% — both Avoid / Strict Avoid. The quadrant needs price direction, which the NCCPL files do not carry. High settlement + price up = accumulation; high settlement + price down = distribution.",
  "Judge the 3–4 day moving average, not one day. Highest MA4 as of 3 Dec: ATLH 91.0, WAVES 90.0, ASC 88.0, WAVESAPP 87.5, ILP 86.5, NATF 84.2. Lowest MA4: MARI 56.8, KEL 57.8, AIRLINK 60.0, NML 60.5. Gate watch: LUCK 63.0 and PIBTL 64.2 have slipped below the 65% scanner gate (both are in the $100K paper fund — the fund's daily run decides any rotation); SYS 65.8 and PSO 65.5 sit just above it.",
  "Market settlement by volume ran 46–64% across the window; 7 Dec (64.1%) is the best day by volume and the first above 60%, 8 Dec (84.1%) the best by value. Best days before that were 30 Nov and 3 Dec (both 59.8%); 3 Dec was also the lowest-volume day of the window (469.3M shares) — a big-ticket session, not broad participation. Worst 20 Nov (46.3%, on the biggest value day, PKR 72.57B — the hollowest day of the window). Settled % by value ran 54.5–84.1%: big-ticket stocks settle more.",
  "Wildest single-stock swings: WAVES settled 93% on 25 Nov, then 4% on 26 Nov and 3% on 27 Nov (35.6M shares, only ~1.05M settled) — the same 27 Nov its NDM printed 13.8M-share legs twice — then back to 79% / 98% / 89% / 94% (3 Dec). TELE is the steadiest climber: 34% on 23 Nov to 92% on 2 Dec, then 61% on 3 Dec. As printed in the NCCPL PDFs.",
  "NDM was heaviest on 3 Dec (PKR 4.42B, 95 deals — 28% of the window's printed NDM value, 77% of it UBL); 27 Nov (PKR 1.65B) and 30 Nov (PKR 2.95B) together are another 29%. 2 Dec was the quietest (15 deals, PKR 193.5M). UBL / MEHT dominate the 3 Dec file but neither is one of the 30 tickers. WAVES / PIBTL / KEL dominate ticker NDM over the window — all negotiated-block flow, not order-book demand.",
  "25 Nov NDM file is internally inconsistent: in its Client-to-Client section, printed Traded Value does not equal Price x Volume for 26 of 43 deals (e.g. PSO 5,200,000 sh @ Rs 357.00 printed as Rs 8,925,000, when Price x Volume = Rs 1,856.4M). All 25 Nov NDM figures are as printed; treat that day's NDM values as unreliable and use price/volume only.",
  "FIPI/LIPI: use the EQUITY column only — the Debt column creates phantom institutional flows (see the debt warning above). Mutual funds were net equity sellers on most days of the window (notably −$8.36M on 18 Nov, −$8.65M on 2 Dec, −$16.14M on 3 Dec — the heaviest of the window), then turned net equity buyers on 4 Dec (+$3.81M, the biggest MF equity buying day of the window); individuals were net buyers almost every day. Per the system's own rules (index down + institutions selling = no bottoming; 10–30 day cumulative, never 1-day prints), the window shows no institutional-accumulation signal — retail absorbing institutional/foreign supply in a sideways market. Sources: BMA tables + AKD flows sheet, 13 Nov–2 Dec 2026; FinHisaab, 4 Dec 2026.",
  "3 Dec 2026 (NCCPL file landed 5 Dec): market 469.3M shares / PKR 39.16B, settled 59.8% by volume — joint-best of the window at the time, on its lowest-volume day. NDM printed PKR 4.42B (95 deals), 77% of it UBL. FIPI +$1.57M, the first foreign net-buying day since 18 Nov and the biggest since 13 Nov (+$0.65M). Individuals bought +$15.81M (BMA: +$16.13M), the biggest single-day individual print of the window; mutual funds sold −$16.14M equity, the heaviest MF equity selling of the window. Foreign buying concentrated in Power (+$1.46M). Per the system's rules this is still one day, not a signal — FYTD FIPI was −$71.04M. Sources: NCCPL UIN/NDM files + BMA FIPI/LIPI image, 3 Dec 2026.",
  "KseAlert UIN % now verified against NCCPL: on 2 Dec all 8 shared tickers matched within 0.4pp (FFC 68.61 vs 69, MEBL 63.95 vs 64, HUBC 74.16 vs 74, LUCK 67.07 vs 67, OGDC 63.38 vs 63, SYS 59.55 vs 60, PSO 54.73 vs 55, MARI 63.40 vs 63). On 3 Dec all 10 shared tickers matched within 0.5pp (MEBL 79.40 vs 79, HUBC 89.26 vs 89, EFERT 64.91 vs 65, OGDC 65.38 vs 65, LUCK 59.24 vs 59, FFC 66.29 vs 66, PSO 64.22 vs 64, SYS 52.93 vs 53, MARI 43.78 vs 44, SAZEW 69.57 vs 70). KseAlert can be trusted as the next-day UIN read until the NCCPL file lands. Source: KseAlert vs NCCPL UIN files, 2–3 Dec 2026.",
  "3 Dec KseAlert UIN % (top-30-by-value only): HUBC 89.26% (up from 74.16% on 2 Dec), MEBL 79.40% (up from 63.95%), FFC 66.29%, OGDC 65.38%, SAZEW 69.57%, PSO 64.22%, LUCK 59.24% (down from 67.07%), SYS 52.93%, MARI 43.78% (down from 63.40% — the sharpest one-day fall among the blue chips). Outside the 30 tickers: POL 96.37%, CHCC 94.84%, PAKT 94.42%, UBL 86.48%, BAHL 85.00% — high delivery, not system tickers, and delivery alone is not a buy. Source: KseAlert, 3 Dec 2026.",
  "4 Dec 2026 (web sources — no NCCPL file in the Drive folder yet): FIPI +$2.31M, the second consecutive foreign net-buying day. Mutual funds turned net equity buyers (+$3.81M, the biggest MF equity buying day of the window); Banks/DFIs net sellers (−$9.34M) after +$29.55M on 3 Dec. Foreign buying again concentrated in Power (+$1.44M). Per the system's rules this is still two days, not a signal — FYTD FIPI is −$68.77M and the index fell again (KSE-100 173,789.31, −0.26% on 4 Dec — corrected 8 Dec from the official close; the DPS market-watch snapshot of 172,840.65 was wrong). Sources: FinHisaab + KseAlert + SmartMoney, 4 Dec 2026.",
  "4 Dec KseAlert UIN % (top-30-by-value only): NATF 89.13%, MEBL 74.06%, HUBC 71.45% (down from 89.26% on 3 Dec), SYS 69.28% (up from 52.93%), FFC 67.98%, OGDC 63.11%, LUCK 60.87%, CNERGY 58.41%, PSO 54.87% (down from 64.22%), MARI 75.22% (up from 43.78% — the sharpest one-day rise). Outside the 30 tickers: POL 97.08%, BAHL 89.99%, UBL 85.75%, FATIMA 82.27% — high delivery, not system tickers. Source: KseAlert, 4 Dec 2026.",
  "7 Dec 2026 (web sources — no NCCPL file in the Drive folder yet): FIPI −$1.59M, foreign net sellers again after two buying days. Mutual funds stayed net equity buyers (+$1.49M) for a second consecutive day, the first back-to-back MF equity buying of the window; Banks/DFIs net equity sellers (−$4.61M) for a second day. Individuals bought +$5.50M, their third straight buying day. Foreign buying still concentrated in Power (+$0.43M, third straight day); foreign selling concentrated in Banks (−$1.12M) and Tech (−$0.69M). KSE-100 closed 171,835.65 (−1,953.65, −1.12%) after opening at 168,976.34 (−2.77%) on the Reko Diq attack — the third straight down session. Per the system's rules this is still not a signal — MTD FIPI is +$2.18M but FYTD is −$70.43M. Sources: FinHisaab + KseAlert + SmartMoney, 7 Dec 2026; KSE-100 close via UrduPoint / ARY / Dawn / Profit.",
  "7 Dec KseAlert UIN % (top-30-by-value only): SYS 77.68% (up from 69.28% on 4 Dec), MEBL 71.25%, SAZEW 71.30%, FFC 70.37%, MARI 66.46% (down from 75.22%), CNERGY 63.94%, HUBC 63.39% (down from 71.45%), LUCK 61.51%, PSO 59.98%, OGDC 59.81%. Rolling MA4 (2, 3, 4, 7 Dec): OGDC 65.5 → 62.7 and CNERGY 69.0 → 60.8 have slipped below the 65% scanner gate — both are in the $100K paper fund (OGDC core, CNERGY satellite). SYS improved 63.8 → 65.0, exactly at the gate — a marginal pass within the KseAlert proxy error (±0.5pp). SAZEW 65.4 → 67.2 and FFC 65.2 → 68.3 stay above the gate; LUCK 62.1, PSO 58.5 and PIBTL 64.2 (no print) stay below. Outside the 30 tickers: KEL 85.81% (Strict Avoid), THCCL 82.08%, FATIMA 77.79%. Source: KseAlert, 7 Dec 2026; MA4s computed in ~/workspace/trading/fipi-lipi-uin-2026-12-07.md.",
  "WTL was the most-traded penny on 30 Nov–1 Dec (24.8M and 32.4M shares, 77% and 70% settled) — high delivery, still a trap per the system. Volume and settlement do not override forensics.",
  "The 3–4 day UIN moving average is now live in this build (MA4 per stock, as of 3 Dec 2026). A daily ingest of the NCCPL files would keep it current — that job is not in this build yet.",
  "8 Dec 2026 (NCCPL files landed): FIPI −$0.96M, the third straight foreign net-selling day after +$1.57M / +$2.31M — but the selling size shrank. Mutual funds stayed net equity buyers (+$3.73M) for a third consecutive day, the first three-day MF equity buying streak of the window; individuals bought +$3.40M for a fourth straight day. MTD FIPI still +$1.22M, FYTD −$71.32M. Per the system's rules this is still not a signal — three days of MF buying against a −$71M FYTD hole. KSE-100 closed 171,657.91 (−0.10%), the fourth straight down session. Sources: FinHisaab + KseAlert + SmartMoney, 8 Dec 2026; BMA FIPI/LIPI images for 4/7/8 Dec cross-check the web numbers exactly.",
  "8 Dec NCCPL UIN % (volume): MEBL 83%, MARI 80%, HUBC 76%, ENGROH 78%, CNERGY 81% — but SYS 47%, the lowest SYS print of the window (was 78% on 7 Dec). Rolling MA4 (3, 4, 7, 8 Dec): SYS 65.8 → 61.8 falls below the 65% scanner gate — SYS was held in the $100K paper fund only because its MA4 sat exactly at 65.0; MARI 56.8 → 66.2 passes the gate for the first time and is the nearest gated name not held; SAZEW 65.2 is a marginal pass. OGDC 64.0, CNERGY 64.2, LUCK 61.2, PSO 61.0 and PIBTL 58.2 stay below (all five exited the fund on 7 Dec's close). KEL passes the MA4 at 65.5 but stays Strict Avoid. Source: NCCPL UIN files, 4/7/8 Dec 2026.",
  "NCCPL market totals, 4 / 7 / 8 Dec: 493.2M / 544.8M / 580.9M shares; PKR 67.76B / 70.08B / 51.23B; settled 59.7% / 64.1% / 56.2% by volume and 82.8% / 80.6% / 84.1% by value. 7 Dec is the best settlement-by-volume day of the window (64.1% — first day above 60%) and 8 Dec the best by value (84.1%), so the '46–60% band' in earlier notes no longer holds. Totals include government securities (GHS/GIS), same method as prior days. NDM: 7 Dec 35 deals / PKR 810.1M (GHNI PKR 209.2M largest); 8 Dec 46 deals / PKR 1,598.0M (TBL PKR 313.1M, KEL PKR 204.0M). All NDM rows reconcile price × volume = printed value on both days. Sources: NCCPL UIN/NDM files, 4/7/8 Dec 2026.",
  "KseAlert UIN % now verified against NCCPL a third day: on 8 Dec all shared tickers matched within 0.5pp (SYS 47.00 vs 47, MEBL 83.33 vs 83, HUBC 75.81 vs 76, MARI 80.27 vs 80, OGDC 68.45 vs 68, FFC 69.33 vs 69, LUCK 63.22 vs 63, PSO 64.79 vs 65, NBP 52.41 vs 52, MLCF 58.16 vs 58). KseAlert can be trusted as the next-day UIN read until the NCCPL file lands. Source: KseAlert vs NCCPL UIN files, 8 Dec 2026.",
  "AHL Pakistan Strategy 2027 'Making Headways' (8 Dec 2026, REP-300): Dec-27 KSE-100 target 210,000 (+22% total return), CY27E EPS growth 11.3%, dividend yield 7.2%, P/E 6.6x on CY27E vs 10-year average 7.8x. Policy rate 12% to Jun-27, 11% by Dec-27; Brent ~USD 90/bbl FY27 easing to USD 80 FY28; PKR ~1% depreciation; remittances USD 45.3bn FY27E. M&A: PKR 88bn still pending; ~PKR 24.4bn of tender cash can float back into PSX in CY27; ENGROH buyback up to 60mn shares (~PKR 18bn), 29 Dec 26–22 Jun 27. Sector views: Banks, Fertilizer, E&P, Cement and Inv. Banking all OVERWEIGHT; OMC MARKET WEIGHT. Top picks (7 Dec price → Dec-27 TP): FFC 576→664, ENGROH 300→387, MEBL 547→664, OGDC 297→386, LUCK 415→559, NBP 176→225, PSO 352→594, MLCF 101→130, AKBL 113→149, DGKC 198→242. Alpha: PIBTL (Reko Diq gateway), PTC, GHNI, SLM, SGF. AHL's 7 Dec closing prices match the $100K fund's Day 5 exit prices almost exactly (LUCK 415, OGDC 297, PSO 352, PIBTL 12.72) — the exits were at fair value. Broker targets do not change any verdict: the system buys on its own gates. Source: AHL Pakistan Strategy 2027, Drive folder, 8 Dec 2026.",
  "9 Dec 2026 (NCCPL files landed): FIPI +$0.13M (KseAlert +$129,547) — foreigners small net buyers after three selling days, a pause not a reversal (WTD −$2.39M, FYTD −$71.39M as reported; the FYTD print does not reconcile with 8 Dec's −$71.32M + $0.13M, a $0.20M gap). Mutual funds −$0.06M — the three-day MF equity buying streak ended flat; Banks/DFIs sold equity heavily (−$3.51M), Other Orgs bought +$4.47M, individuals +$1.35M. Foreign buying in Fertilizer (+$0.51M) and Banks (+$0.46M); foreign selling in Power (−$0.61M) and Tech (−$0.36M) — the early-Dec Power buying has fully reversed. Debt column clean on 9 Dec (0.00 for every class). KSE-100 closed 171,935 (+277pts, +0.16%, BMA) — first up session after four down, on volume −18%. Per the system's rules this is still not a signal. Sources: FinHisaab + KseAlert + SmartMoney + BMA FIPI/LIPI image, 9 Dec 2026.",
  "9 Dec NCCPL UIN % (volume): MEBL 87%, ILP 93%, FFC 73%, MARI 71%, HUBC 70%, SAZEW 70% — but CNERGY 42%, AIRLINK 42%, HUMNL 42%, ANL 38% (was 89% on 8 Dec). Rolling MA4 (4, 7, 8, 9 Dec): OGDC 64.0 → 65.0 returns to exactly the 65% scanner gate — a marginal pass; SYS 61.8 → 62.5 stays below; MARI 66.2 → 73.0 strengthens; SAZEW 65.3 marginal pass; KEL 65.5 → 62.0 falls below the gate but stays Strict Avoid; CNERGY 64.2 → 61.3, LUCK 63.3, PSO 60.3, PIBTL 58.5 stay below. Market totals 9 Dec: 504.0M shares / PKR 28.65B, settled 58.0% by volume / 67.7% by value; NDM 44 deals / PKR 1,111.2M (PTC PKR 440.0M, BAPL PKR 290.2M), all rows reconcile. Source: NCCPL UIN/NDM files, 9 Dec 2026.",
  "KseAlert UIN % verified against NCCPL a fourth day: on 9 Dec all shared tickers matched within 0.5pp (UBL 53.06 vs 53, HUBC 70.31 vs 70, PTC 87.80 vs 88, SYS 56.43 vs 56, FFC 73.44 vs 73, MEBL 86.88 vs 87, PSO 60.65 vs 61, OGDC 68.57 vs 69, EFERT 93.82 vs 94, MARI 71.34 vs 71, LUCK 67.48 vs 67). KseAlert remains a reliable next-day UIN read until the NCCPL file lands. Source: KseAlert vs NCCPL UIN file, 9 Dec 2026.",
  "10 Dec 2026 (NCCPL files landed): FIPI +$2.31M (KseAlert +$2,312,012; FinHisaab +$2.28M) — the biggest foreign buying day since 4 Dec and the second straight buying day, bought into a −0.80% down day (KSE-100 170,561, −1,374pts, BMA; fifth down session in six). Foreign Corps +$2.37M (Power/IPPs +$3.02M) vs Overseas −$0.05M (Fertilizer +$1.54M, Power −$2.76M). Mutual funds sold a second straight day (−$2.69M) and Banks/DFIs sold heaviest again (−$3.41M); individuals absorbed it (+$3.21M). WTD −$0.11M, MTD +$3.63M, FYTD −$69.13M as reported. Debt column essentially clean. Per the system's rules (10–30 day cumulative, never 1–2 day prints) two foreign buying days against selling local institutions is still not an accumulation signal. Sources: FinHisaab + KseAlert + SmartMoney + BMA FIPI/LIPI image, 10 Dec 2026.",
  "10 Dec NCCPL UIN % (volume): ASC 98%, ILP 88%, HUBC 86%, HALEON 86%, NATF 84%, MEBL 81%, ATLH 81% — but KEL 38%, UNITY 50%, PSO 52%, CNERGY 53%, PIBTL 54%. Rolling MA4 (7, 8, 9, 10 Dec): OGDC 65.0 → 64.8 falls back below the 65% scanner gate one day after the $100K paper fund re-bought it at reduced size on the exact-gate pass — the pass did not confirm; LUCK 63.3 → 67.0 passes for the first time since 3 Dec and is the nearest gated name not held; SAZEW 65.3 stays a marginal pass; SYS 61.3, CNERGY 60.0, PSO 59.5, PIBTL 56.8 stay below; MARI 71.8, FFC 71.5, HUBC 73.8 pass. Market totals 10 Dec: 508.0M shares / PKR 20.46B, settled 55.8% by volume / 63.4% by value; NDM 22 deals / PKR 283.7M (TREET PKR 74.1M largest), all rows reconcile — quietest NDM day since 2 Dec. Source: NCCPL UIN/NDM files, 10 Dec 2026.",
  "KseAlert UIN % verified against NCCPL a fifth day: on 10 Dec all shared tickers matched within 0.5pp (UBL 65.94 vs 66, HUBC 86.04 vs 86, EFERT 91.19 vs 91, AKBL 95.19 vs 95, OGDC 62.45 vs 62, ENGROH 77.08 vs 77, MARI 70.13 vs 70, PSO 52.32 vs 52, FFC 74.12 vs 74, MEBL 80.66 vs 81, LUCK 76.15 vs 76, SYS 64.37 vs 64, CNERGY 53.10 vs 53). KseAlert remains a reliable next-day UIN read until the NCCPL file lands. Source: KseAlert vs NCCPL UIN file, 10 Dec 2026.",
  "AKD Market View — Technical, 9 Dec 2026 (filed 10 Dec; the 10 Dec-dated sheet describes the 9 Dec session, +277pts to 171,935, RSI 41.53, 50-SMA 171,255): support 171,300 / 170,500 / 169,800, resistance 172,500 / 173,800 / 174,500; RSI 40.30 on 8 Dec. The 10 Dec close (170,561) breached the 171,300 first support and the 50-SMA, sitting just above 170,500 second support — AKD's own frame says a breach extends toward 170,500/169,800. Cautious, accumulate on dips only. Source: AKD Market View — Technical, 9–10 Dec 2026, Drive folder.",
  "UBL / FinCEN (AKD, 3 Dec 2026): US FinCEN proposed special measures on UBL's UAE branches only (7 branches; UAE = 30% of advances, 18% of deposits, 20% of equity, 17% of profit, Dec'25) — proposed, not final, Pakistan operations expressly excluded; AKD placed UBL Under Review. The proposal drove the week to 4 Dec: KSE-100 −2.2% WoW to 173,789, UBL −19.7% WoW dragging 2,665 of the 3,875pts lost (AKD weekly, 4 Dec). Separately UBL took Khushhali Microfinance Bank to 98.62% (rights at PKR 2.00, incl. underwriter take-up; subsidiary from 8 Dec — UBL material disclosure, 9 Dec). UBL is not one of the 30 tickers; noted as the bank-sector overhang behind Banks/DFI equity selling. Sources: AKD FinCEN note 3 Dec, AKD weekly 4 Dec, UBL disclosure 9 Dec 2026.",
  "Cement + rates (AKD, 2–9 Dec 2026): Nov'26 offtakes +2.3% YoY to 4.3mn tons (5-year November high; local +2.8%, exports −1.0% with North exports suspended on the Pak-Afghan border closure; utilisation 61%); AKD Overweight, FY27 local growth ~8% expected. Punjab 6% limestone/clay royalty upheld by the Federal Constitutional Court (4 Dec) — AKD: neutral, already in base case since Aug'24, no pre-Aug-2024 recovery (payables: FCCL PKR 7,608mn, MLCF 4,276mn, DGKC 3,013mn). T-bill auction 9 Dec: SBP raised PKR 972bn vs PKR 950bn target on PKR 2.4tn bids, but cut-offs rose 19/35/22/12bps (1M 11.89%, 3M 12.35%, 6M 12.52%, 12M 12.64%) — yields rising into the 14 Dec MPC at 12% policy rate argues against pricing in a cut. Cotton arrivals +5.8% YoY to 5.4mn bales at 30 Nov (PCGA/AKD, 3 Dec). Sources: AKD cement 2 Dec, royalty 4 Dec, T-bill image 9 Dec, cotton image 3 Dec 2026.",
  "11 Dec 2026 (web sources — no NCCPL file in the Drive folder yet): FIPI +$0.07M (KseAlert +$70,214; FinHisaab +$0.07M) — a third straight foreign net-buying day, but faded to flat after +$0.13M / +$2.31M. Overseas Pakistanis +$1.02M vs Foreign Corps −$0.93M; foreign buying back in Power (+$1.26M), Fertilizer buying stopped (+$1.54M on 10 Dec → +$0.01M). Mutual funds turned net equity buyers again (+$0.94M) after two selling days; Banks/DFIs were the heaviest equity sellers a third straight day (−$4.03M); individuals bought a sixth straight day (+$2.12M). WTD −$0.05M, MTD +$3.71M, FYTD −$69.28M as reported. Debt prints small — no phantom-flow day. Per the system's rules (10–30 day cumulative) three buying days totalling ~+$2.5M against a −$69M FYTD hole is still not an accumulation signal. Sources: FinHisaab + KseAlert + SmartMoney, 11 Dec 2026.",
  "11 Dec KseAlert UIN % (top-30-by-value only, provisional until the NCCPL file lands): MARI 79.94%, MEBL 79.53%, SAZEW 78.74%, HUBC 71.61%, OGDC 68.11%, FFC 64.48%, PSO 54.21%, LUCK 49.26% (down from 76% NCCPL on 10 Dec). Provisional MA4 (8, 9, 10 Dec NCCPL + 11 Dec KseAlert): OGDC 66.8 back above the 65% scanner gate, LUCK 63.8 back below it one day after passing, SAZEW 67.2, MEBL 82.6, HUBC 75.9, MARI 75.2, FFC 70.1, PSO 58.1. Official MA4 stays on 10 Dec NCCPL data; no verdict changed on a proxy print. Outside the 30: BAHL 95.32%, SGF 93.53%, EFERT 89.65%, UBL 62.00% (PKR 2.88B delivered, heaviest value). Source: KseAlert, 11 Dec 2026.",
  "14 Dec 2026 (web sources — no NCCPL file in the Drive folder yet; SmartMoney still on 11 Dec): FIPI +$0.37M (KseAlert +$366,806; FinHisaab +$0.36M) — a fourth straight foreign net-buying day (~+$2.9M over 9–14 Dec), on total market volume down to $73.49M from $90.86M. Overseas Pakistanis +$2.04M vs Foreign Corps −$1.67M; foreign buying in Other sectors (+$1.46M) and Power (+$0.81M, second day), foreign selling in E&P (−$0.85M) and Cement (−$0.50M). Individuals turned net sellers (−$1.37M) after six straight buying days; Banks/DFIs sold a fourth straight day but easing (−$1.14M after −$4.03M); mutual funds back to selling (−$0.54M); Other Orgs absorbed it (+$2.35M). WTD +$0.36M, MTD +$4.07M, FYTD −$68.92M as reported. No SmartMoney 14 Dec print yet, so no debt-column split to verify. Per the system's rules (10–30 day cumulative) four buying days driven by Overseas Pakistanis against Foreign Corps selling is still not an accumulation signal. Sources: FinHisaab + KseAlert, 14 Dec 2026.",
  "14 Dec KseAlert UIN % (top-30-by-value only, provisional until the NCCPL file lands): PIBTL 88.77%, MEBL 76.39%, HUBC 71.72%, SAZEW 70.30%, LUCK 70.24%, FFC 67.20%, MARI 65.59%, OGDC 64.71%, PSO 42.46%. Provisional MA4 (9, 10 Dec NCCPL + 11, 14 Dec KseAlert): MEBL 81.0, HUBC 74.8, MARI 71.6, SAZEW 70.3, FFC 69.7, OGDC 66.0 (stays above the 65% scanner gate), LUCK 65.6 (back above it after 63.8 on 11 Dec), PSO 52.4. Official MA4 stays on 10 Dec NCCPL data; no verdict changed on proxy prints. Outside the 30: DSIL 97.30%, MCB 95.31%, BAPL 91.08%, UBL 57.63% (PKR 1.40B delivered, heaviest value), MLCF 39.78%. Source: KseAlert, 14 Dec 2026.",
  "15 Dec 2026 (web sources — no NCCPL file in the Drive folder yet; all four sources on 15 Dec, SmartMoney caught up): FIPI −$1.61M (KseAlert −$1,608,035; FinHisaab −$1.60M; SmartMoney −$1.61M) — the four-day foreign buying streak ended, and one selling day wiped out over half of it (~+$2.9M over 9–14 Dec, ~+$1.3M net over 9–15 Dec), on total market volume down again to $63.67M from $73.49M. Foreign Corps −$1.82M; Overseas Pakistanis faded to +$0.21M from +$2.04M. Foreign selling in Other sectors (−$0.94M), E&P (−$0.41M) and Power (−$0.21M, reversing two buying days); only Tech (+$0.07M) and Cement (+$0.04M) bought. Mutual funds absorbed it (+$3.53M equity) while Companies sold (−$1.54M), Banks/DFIs sold a fifth straight day but easing (−$0.47M) and individuals sold a second day (−$0.22M). Debt column (SmartMoney): Mutual Funds −$31.92M vs Banks/DFI +$30.00M — a large debt rotation sitting outside the equity nets. WTD −$1.23M, MTD +$2.48M, FYTD −$70.50M as reported. Per the system's rules (10–30 day cumulative) this confirms the four buying days were not an accumulation signal. Sources: FinHisaab + KseAlert + SmartMoney, 15 Dec 2026.",
  "15 Dec KseAlert UIN % (top-30-by-value only, provisional until the NCCPL file lands): only FFC 69.52% and HUBC 61.98% of the system names printed, plus CNERGY 63.97% and KEL 77.92% (Strict Avoid — high delivery is not a buy). Provisional MA4 (10 Dec NCCPL + 11, 14, 15 Dec KseAlert): FFC 68.8, HUBC 72.8 — both stay above the 65% scanner gate provisionally; no like-for-like MA4 for the other names without a 15 Dec print. Official MA4 stays on 10 Dec NCCPL data; no verdict changed on proxy prints. Outside the 30: ENGROH 81.23% (PKR 371.22M delivered, heaviest value), EFERT 69.83%, BAHL 87.94%, HALEON 98.54%, KOHC 85.99%, BAPL 57.42% on 83.50M shares, HBL 48.07%. Source: KseAlert, 15 Dec 2026.",
  "16 Dec 2026 (web sources — no NCCPL file in the Drive folder yet; all four sources on 16 Dec): FIPI −$0.22M (KseAlert −$218,360; FinHisaab −$0.22M; SmartMoney −$0.22M) — a second straight foreign net-selling day after 15 Dec's −$1.61M, but much smaller, on total market volume up to $89.12M from $63.67M. Foreign Corps −$1.32M (selling every day 14–16 Dec) vs Overseas Pakistanis +$1.11M. Foreign selling in E&P (−$0.31M), Tech (−$0.26M) and Power (−$0.16M); foreign buying in Banks (+$0.29M), Cement (+$0.14M) and OMC (+$0.10M). Banks/DFIs bought +$1.89M after five straight selling days and individuals +$1.74M after two selling days, while Insurance sold −$2.41M and mutual funds −$1.27M. Debt column small (Banks/DFI +$0.36M, Mutual Funds −$0.32M) — no phantom-flow day. WTD −$1.45M, MTD +$2.26M, FYTD −$70.73M as reported. Per the system's rules (10–30 day cumulative) this is still not an accumulation signal. Sources: FinHisaab + KseAlert + SmartMoney, 16 Dec 2026.",
  "16 Dec KseAlert UIN % (top-30-by-value only, provisional until the NCCPL file lands): FFC 89.60%, MEBL 78.91%, SAZEW 73.65%, OGDC 71.65%, LUCK 68.83%, MARI 59.12%, HUBC 58.62%, PSO 54.07%, KEL 38.03% (Strict Avoid), WAVESAPP 36.50%. Provisional MA4 (11, 14, 15, 16 Dec KseAlert) only where all four prints exist: FFC 72.7, HUBC 66.0 — both stay above the 65% scanner gate provisionally, HUBC narrowing; no like-for-like MA4 for the other names without a 15 Dec print. Official MA4 stays on 10 Dec NCCPL data; no verdict changed on proxy prints. Outside the 30: MTL 98.51%, POL 91.86%, BAPL 88.42%, EFERT 73.95%, ENGROH 67.25%, UBL 39.79% (PKR 1.12B delivered, heaviest value). Source: KseAlert, 16 Dec 2026.",
  "17 Dec 2026 (NCCPL files for 11/14/15/16/17 Dec landed in Drive 18 Dec, plus BMA FIPI/LIPI images for all five days): FIPI +$0.25M (KseAlert +$251,527; FinHisaab +$0.24M; SmartMoney +$0.24M; BMA +$0.25M) — foreigners small net buyers again after two selling days, on total market volume $77.09M (FinHisaab) and KSE-100 168,899 (−912pts, −0.54%, BMA), the fifth straight down session. Overseas Pakistanis +$1.05M (BMA) vs Foreign Corps −$0.80M — Foreign Corps have now sold every day 14–17 Dec (−1.68, −1.83, −1.34, −0.80, BMA). Foreign buying in Other sectors (+$0.20M), Power (+$0.14M) and Banks (+$0.13M); foreign selling in E&P (−$0.20M) and Tech (−$0.12M). Individuals sold −$1.64M and mutual funds −$1.30M equity; Companies bought +$1.18M and Other Orgs +$0.90M. Debt column (SmartMoney): Banks/DFI +$15.02M vs Mutual Funds −$15.34M — another large debt rotation outside the equity nets; KseAlert's investor table folds it in (Banks/DFI +$15.28M, Mutual Funds −$16.64M), so strip debt before reading either. WTD (14–17 Dec) −$1.21M, MTD +$2.50M, FYTD −$70.51M as reported. Per the system's rules (10–30 day cumulative) overseas-led buying against Foreign Corps selling is still not an accumulation signal. Sources: FinHisaab + KseAlert + SmartMoney + BMA FIPI/LIPI image, 17 Dec 2026.",
  "Official MA4 (14, 15, 16, 17 Dec NCCPL) — the provisional era ends: MARI 71.8 (10 Dec) → 59.5 falls below the 65% scanner gate (66, 56, 59, 57 — four straight sub-70 prints; MARI is held in the $100K paper fund, whose daily run decides any rotation). OGDC 64.8 → 69.0 and SYS 61.2 → 68.8 pass the gate on confirmed data after a week of provisional-only reads; SAZEW 66.5 stays a pass, LUCK 67.0, FFC 73.0, HUBC 66.2 (narrowing from 73.8), MEBL 77.8. PIBTL 56.8 → 70.5 passes (89, 93, 46, 54 — violent swings; score 62, satellite rules still govern) and TELE 65.8 is a marginal pass. WAVESAPP 77.0 → 44.8 collapses below the gate; PSO 47.8, CNERGY 59.2, KEL 48.0 (Strict Avoid), AIRLINK 64.0 stay below. Highest MA4: ASC 98.2, GGGL 92.5, HALEON 90.8. KseAlert's 11/14/15/16 Dec provisional tables all verified within 0.5pp of the official files — nine verified days. No verdict changed on tape alone. Source: NCCPL UIN files, 11/14/15/16/17 Dec 2026.",
  "NCCPL market totals, 11 / 14 / 15 / 16 / 17 Dec: 441.8M / 533.4M / 538.1M / 730.7M / 509.3M shares; PKR 22.99B / 19.62B / 16.31B / 22.07B / 19.04B; settled 54.0% / 68.9% / 59.5% / 51.3% / 53.1% by volume and 58.4% / 64.5% / 60.8% / 56.6% / 55.6% by value. 14 Dec's 68.9% is the best settlement-by-volume day of the 25-day window, driven by BAPL (74.6M shares, 91% settled) and DSL (32.5M, ~100%) — two names, not broad accumulation. 16 Dec was the heaviest volume since 27 Nov (730.7M) with only 51.3% settled — churn. NDM: 11 Dec 20 deals / PKR 421.7M (NETSOL PKR 245.9M); 14 Dec 50 deals / 147.94M shares / PKR 2,188.7M (PTC 435.0M, BAPL 582.4M, DSIL 275.0M); 15 Dec 55 / PKR 1,085.5M; 16 Dec 78 / PKR 1,010.7M; 17 Dec 73 / PKR 951.6M (CSIL 102.3M largest). All NDM rows reconcile price × volume = printed value on all five days. Sources: NCCPL UIN/NDM files, 11–17 Dec 2026.",
  "BMA batch, 12–17 Dec 2026: IMF 4th EFF + 3rd RSF reviews concluded 12 Dec — ~USD 1.0bn EFF + USD 205mn RSF unlocked (~USD 6.0bn total disbursed), waiver on the missed tax-returns criterion, FY26 GDP 3.7%, Nov inflation ~9.7%, reserves USD 21.5bn end-Sep, SBP told to stand ready to tighten (BMA flashnote, 12 Dec). SBP MPC held the policy rate at 12% on 14 Dec (BMA + Bloomberg images) — 150bps of tightening this year, inflation above the 5–7% target since March. SBP liquid FX reserves USD 21,848mn at 11 Dec (+230.7 WoW, +1.1%; total liquid USD 26,936mn) — BMA weekly image, 17 Dec. Auto sales Nov-26: PV −6% YoY to 11,709 units (policy uncertainty; SAZEW undisclosed Oct–Nov), 5MFY27 PV +36% YoY to 75,216; tractors +23% YoY to 4,505; trucks +73% YoY (BMA flashnote + PAMA table, 12–14 Dec). SAZEW detailed report (BMA, 16 Dec): BUY maintained, Dec-27 TP PKR 1,957 vs PKR 1,259.5 on 15 Dec (+55%, FY27F yield 4.2%); FY27F EPS PKR 263.9 (−32% YoY, earnings bottom), 4.8x FY27F P/E, net cash PKR 10.2bn; hybrid sales tax reverted 8.5% → 25% after AIDEP lapsed 30 Jun, Auto Policy 2026–31 unveiled Nov but not notified (proposes 9% PHEV / 6% REEV / 1% BEV sales tax; SAZEW already cut PHEV prices up to PKR 3.8mn). Broker target does not change the verdict — SAZEW stays Trade, MA4 66.5. Sources: BMA Capital, 12–17 Dec 2026, Drive folder.",
  "18 Dec 2026: KSE-100 169,086 (+186pts, +0.11%; BMA) on value USD 23mn (−42%) and volume 75mn (−41%) — a thin bounce after five down sessions. FIPI −$0.17M (KseAlert −$168,907; FinHisaab/SmartMoney/BMA −$0.17M): Overseas Pakistanis +$0.54M vs Foreign Corps −$0.71M, selling every day 14–18 Dec. Individuals +$1.39M were the main buyers; mutual funds −$0.39M equity, brokers −$0.60M. Debt column the largest of the window (Banks/DFI −203.64 vs Mutual Funds +202.59, SmartMoney/BMA) — strip it before reading KseAlert's investor table. WTD (14–18 Dec) −$1.38M, MTD +$2.33M, FYTD −$70.67M as reported. Official NCCPL UIN: 491 symbols, 397.1M shares, PKR 68.12B incl. government securities (ex-govt 385.6M / PKR 11.13B, settled 56.7% by volume); KseAlert matches the file exactly — ten verified days. Official MA4 (15–18 Dec): LUCK 63.5, HUBC 64.0, SAZEW 62.5, PIBTL 60.5, TELE 62.8, UNITY 62.5 and WAVES 56.5 fall below the 65% gate; SYS 65.2 marginal pass, OGDC 66.2, FFC 74.5, MEBL 78.8 pass, MARI 58.5 stays below. NDM: 42 deals, 15.25M shares, PKR 440.6M (SELECT PKR 172.8M across 5 rows), all rows reconcile. Sources: NCCPL UIN/NDM files + BMA image, 18 Dec 2026; FinHisaab/KseAlert/SmartMoney, 18 Dec 2026.",
  "21 Dec 2026 (official NCCPL + BMA landed 22 Dec evening): KSE-100 167,273 (−1,812pts, −1.07%; BMA) on value USD 27mn (+18%) and volume 91mn (+21%). FIPI −$0.44M (KseAlert −$443,980; FinHisaab/SmartMoney/BMA −$0.44M): Overseas Pakistanis +$0.66M vs Foreign Corps −$1.11M, selling every day 14–18 Dec and again 21 Dec. Insurance sold −$4.94M equity (Banks sector −$3.85M), absorbed by Banks/DFI +$1.57M and individuals +$2.48M. Debt column: Banks/DFI +193.78 vs Mutual Funds −194.68 — strip it. Official UIN: 491 symbols, 406.3M shares, PKR 67.73B incl. government securities (ex-govt 395.4M / PKR 13.99B, settled 57.4% by volume); KseAlert matches within 0.5pp — eleven verified days. NDM: 29 deals, 20.85M shares, PKR 719.1M (HASCOL PKR 157.6M, FFC PKR 118.8M), all rows reconcile. Sources: NCCPL UIN/NDM files + BMA image, 21 Dec 2026; FinHisaab/KseAlert/SmartMoney, 21 Dec 2026.",
  "22 Dec 2026 (official NCCPL + BMA landed same evening): KSE-100 167,508 (+234pts, +0.14%; BMA) on value USD 32mn (+17%) and volume 132mn (+45%) — a small bounce, not a reversal. FIPI −$0.57M (KseAlert −$574,178; FinHisaab/SmartMoney/BMA −$0.57M) on total market volume $130.87M (FinHisaab): Overseas Pakistanis +$0.64M vs Foreign Corps −$1.22M — Foreign Corps have sold every day 14–18 Dec and again 21–22 Dec (seven straight sessions). Foreign selling in E&P (−$0.67M) and Banks (−$0.41M); foreign buying in Power (+$0.30M) and Textile (+$0.18M). Individuals bought +$6.06M and insurance +$1.15M equity; Companies sold −$4.26M (mostly Banks sector −$4.79M), mutual funds −$0.94M equity. Debt column (SmartMoney): Banks/DFI +25.12 vs Mutual Funds −25.12 — strip it before reading KseAlert's investor table. WTD (21–22 Dec) −$1.01M, MTD +$1.33M, FYTD −$71.68M as reported — still no accumulation signal. Official UIN: 491 symbols, 377.7M shares, PKR 26.00B incl. government securities (ex-govt 375.9M / PKR 16.84B, settled 59.1% by volume); KseAlert matches within 0.5pp — twelve verified days. Official MA4 (17, 18, 21, 22 Dec): HUBC 68.2 back above the 65% gate, OGDC 64.2 falls below it, LUCK 64.0 still below (the 21 Dec provisional flip did not confirm), SYS 65.5 marginal pass, MEBL 79.2, FFC 69.5, TELE 66.5 and WAVESAPP 73.0 pass, MARI 61.5, SAZEW 58.5, NML 54.5, PIBTL 57.2, CNERGY 49.5 below. NDM: 35 deals, 16.19M shares, PKR 2,133.7M — MCB PKR 1,304.5M client-to-client is 61% of it; negotiated, not demand. AHL note 22 Dec (Invest in the Company, Not the Chart): 26 of the 34 best-performing KSE-All stocks are loss-making or 30x+ PE, 16 with no disclosed reason, 14 trading under 200k shares/day; 18 of 21 past rally names fell 40%+ from peak — earnings, valuation, disclosures, liquidity and position size before any rally buy. No verdict changed on tape alone. Sources: NCCPL UIN/NDM files + BMA image + AHL note, 22 Dec 2026; FinHisaab/KseAlert/SmartMoney, 22 Dec 2026.",
  "23 Dec 2026 (web sources — no NCCPL file or BMA image in Drive yet; SmartMoney still on 22 Dec): FIPI −$1.32M (KseAlert −$1,321,297; FinHisaab −$1.31M) on total market volume $106.18M (FinHisaab). Foreign Corporates −$1.12M — selling every session 14–18 Dec and 21–23 Dec, eight straight — and Overseas Pakistanis turned seller too (−$0.20M after +$0.66M/+$0.64M). Foreign selling in E&P (−$0.86M) and Banks (−$0.49M); foreign buying only in Power (+$0.20M). Insurance absorbed it (+$1.15M), with Other Orgs +$0.41M and individuals +$0.29M; Banks/DFI −$0.54M, mutual funds −$0.07M equity (no SmartMoney debt split yet — strip debt when it lands). WTD (21–23 Dec) −$2.32M, MTD flat at +$0.01M, FYTD −$72.99M as reported — still no accumulation signal. KseAlert UIN (provisional): market 56.6% by volume (160.22M of 283.23M shares), 74.1% by value (PKR 14.16B of 19.11B), 505 symbols; MEBL 78.36%, HUBC 76.19%, LUCK 68.09%, FFC 65.52%, OGDC 58.77%, MARI 57.02%, SAZEW 56.04%, PSO 58.90%. Provisional MA4 (18, 21, 22 Dec NCCPL + 23 Dec KseAlert): MEBL 78.8, FFC 69.6, HUBC 69.3, LUCK 67.0 back above the 65% gate on proxy prints, OGDC 65.4 marginal proxy pass, MARI 60.3, SAZEW 59.0, PSO 53.7 below. Official MA4 stays on 22 Dec NCCPL; no verdict changed on proxy prints — the 21 Dec LUCK provisional flip (66.0) did not confirm (official 64.0). Sources: FinHisaab + KseAlert, 23 Dec 2026.",
  "24 Dec 2026 (official NCCPL UIN/NDM + BMA image in Drive; all four web sources on 24 Dec): FIPI +$0.96M (KseAlert +$962,494; FinHisaab +$0.96M) — first foreign net-buying day after three selling days, but it is Overseas Pakistanis (+$1.00M) doing the buying while Foreign Corporates still sold (−$0.03M, ninth straight selling session). Foreign buying in Banks (+$0.36M), Power (+$0.27M) and E&P (+$0.12M). Locally Companies sold −$2.12M and mutual funds −$1.01M equity (debt −$200.99M stripped; Banks/DFI debt +$198.94M vs equity −$0.06M — the classic phantom pair); insurance +$0.89M equity, individuals +$0.94M. WTD (21–24 Dec) −$1.36M, MTD +$0.97M, FYTD −$72.05M as reported (FinHisaab). Official UIN MA4 (21–24 Dec NCCPL): LUCK 68.5 clears the 65% gate (68% on 23 Dec, 79% on 24 Dec), MEBL 77.8, HUBC 69.8, FFC 67.2, SYS 66.2; OGDC 63.5 still below despite the provisional proxy pass, MARI 63.5, SAZEW 60.8, PSO 53.5. KSE-100 167,227 (−0.15%, BMA; PSX closing summary 167,226.66). Strategy 2027: BMA target 215,000 (+29%), AKD 254,500 (+50.5%, priced 18 Dec) — wide broker dispersion, targets stay non-binding; no verdict changed on broker views. Sources: NCCPL UIN/NDM files, BMA image, FinHisaab, KseAlert, SmartMoney, 24 Dec 2026.",
  "28 Dec 2026 (FinHisaab only — KseAlert FIPI/LIPI, SmartMoney and KseAlert UIN still on 24 Dec at the 29 Dec check; no new Drive files, no 28 Dec NCCPL file yet): FIPI +$0.39M on total market volume just $43.10M (vs $130.67M on 24 Dec) — a second straight foreign net-buying session, again overseas-led: Overseas Pakistanis +$0.61M vs Foreign Corporates −$0.22M, their tenth straight selling session. Foreign buying in Fertilizer (+$0.14M), Banks (+$0.13M) and Power (+$0.11M); foreign selling only in E&P (−$0.04M) and Other sectors (−$0.06M). Locally individuals bought +$0.90M, Other Orgs +$0.22M, brokers +$0.16M; Banks/DFI sold −$0.69M, Companies −$0.62M, mutual funds −$0.33M, insurance −$0.05M. WTD (28 Dec only) +$0.39M, MTD (1–28 Dec) +$1.36M (Overseas Pakistanis +$13.26M vs Foreign Corporates −$11.84M; individuals +$52.22M vs Banks/DFI −$31.25M, mutual funds −$19.86M, insurance −$12.97M), FYTD (1 Jul–28 Dec) −$71.65M as reported. No debt-column split available (SmartMoney lagging), so Banks/MF prints are quoted as FinHisaab reports them. Official UIN MA4 stays on 24 Dec NCCPL; no verdict changed — thin-volume, overseas-led buying against Foreign Corps selling is still not an accumulation signal. Source: FinHisaab, 28 Dec 2026.",
  "29 Dec 2026 (FinHisaab + KseAlert; SmartMoney still on 24 Dec; no new Drive files): FIPI −$0.05M headline (KseAlert −$48,232 incl. debt market −$18,006; FinHisaab equity-only −$0.03M) on total market volume $41.18M — another thin session, ending two foreign net-buying days. Overseas Pakistanis +$0.42M vs Foreign Corporates −$0.45M, their eleventh straight selling session (14–18, 21–24, 28–29 Dec). Foreign buying in Other sectors (+$0.25M), Power (+$0.20M) and OMC (+$0.07M); foreign selling in Banks (−$0.15M), Cement (−$0.14M), Tech (−$0.13M) and E&P (−$0.10M). Local equity: individuals +$1.12M, mutual funds +$0.51M, brokers +$0.43M bought; Banks/DFI −$1.52M and Companies −$0.79M sold. KseAlert's investor table folds in a ~$37–39M debt rotation (Banks/DFI +$35.80M, mutual funds −$38.04M headline) — strip it, equity nets above are FinHisaab's. WTD (28–29 Dec) +$0.36M, MTD (1–29 Dec) +$1.34M (Overseas Pakistanis +$13.68M vs Foreign Corporates −$12.29M; individuals +$53.35M vs Banks/DFI −$32.77M, mutual funds −$19.35M), FYTD (1 Jul–29 Dec) −$71.70M as reported. KseAlert UIN 29 Dec (provisional, top-30-by-value): market 61.9% by volume (216.89M of 350.60M shares), 84.9% by value (PKR 24.33B of 28.65B), 521 symbols, vs 58.4% by volume on 28 Dec; MARI 83.01%, SYS 80.62%, HUBC 73.43%, MEBL 72.21%, FFC 71.17%, LUCK 65.75%, OGDC 58.96%, SAZEW 58.26%, PSO 53.09%. No 28 Dec per-name UIN print, so no like-for-like provisional MA4; official MA4 stays on 24 Dec NCCPL. No verdict changed — overseas-led, thin-volume flow against eleven straight Foreign Corps selling sessions is not an accumulation signal. Sources: FinHisaab + KseAlert, 29 Dec 2026.",
  "30 Dec 2026 (official NCCPL UIN/NDM for 28/29/30 Dec + BMA FIPI/LIPI images for all three days landed in Drive; FinHisaab + KseAlert on 30 Dec, SmartMoney still on 24 Dec): FIPI −$0.66M (KseAlert −$659,094; FinHisaab equity-only −$0.65M; BMA −$0.66M) on total market volume $55.39M (FinHisaab) — Foreign Corporates −$0.08M, twelfth straight selling session (14–18, 21–24, 28–30 Dec), and Overseas Pakistanis turned seller too (−$0.57M after +$0.61M/+$0.42M). Foreign selling in Tech (−$0.46M), Other sectors (−$0.44M) and E&P (−$0.16M); foreign buying in Power (+$0.27M) and Banks (+$0.15M). Local equity: individuals +$0.78M, Others +$0.75M, Companies +$0.36M bought; Banks/DFI −$1.53M equity sold — KseAlert/BMA headline Banks +$84.45M / mutual funds −$87.16M are an ~$86–87M debt rotation (BMA debt column Banks +85.99, MF −87.06), stripped. WTD (28–30 Dec) −$0.29M, MTD (1–30 Dec) +$0.68M, FYTD (1 Jul–30 Dec) −$72.35M as reported (FinHisaab). Official UIN MA4 (24, 28, 29, 30 Dec NCCPL): MARI 76.0 NEW pass (80/83/71 prints), PIBTL 71.0 pass, MEBL 75.5, FFC 74.0, HUBC 69.0, LUCK 65.8 marginal pass; SYS 60.8 falls below the 65% gate (32% on 28 Dec), OGDC 60.2, SAZEW 61.0, PSO 61.5, NML 63.0 below. KSE-100 167,061 (+10pts, +0.01%, BMA) on value USD 26mn, volume 85mn. NDM 30 Dec: 121 deals, 122.08M shares, PKR 1,904.9M (WAVES PKR 301.8M, PIBTL 140.4M) — negotiated, not demand. No verdict changed on tape alone: MARI gate pass is not a buy without price direction and the full gates. Sources: NCCPL UIN/NDM files + BMA images, 28–30 Dec 2026; FinHisaab + KseAlert, 30 Dec 2026.",
  "31 Dec 2026 (web-only — no new Drive files, no 31 Dec NCCPL file yet; FinHisaab + KseAlert + SmartMoney all on 31 Dec): FIPI +$0.48M (KseAlert +$484,886) on $57.52M total volume — Overseas Pakistanis +$0.63M were the whole buying side while Foreign Corporates sold a thirteenth straight session (−$0.14M). Foreign buying in Banks (+$0.21M), Power (+$0.14M) and OMC (+$0.10M); selling in Tech and Fertilizer (−$0.04M each). Local equity: brokers +$2.42M and mutual funds +$2.41M bought; Banks/DFI −$3.43M equity and individuals −$1.72M sold — KseAlert headline Banks +$63.75M / mutual funds −$68.18M are a ~$67–71M debt rotation (SmartMoney debt column Banks +67.22, MF −70.62), stripped. WTD (28–31 Dec) +$0.19M, MTD (1–31 Dec) +$1.16M, FYTD (1 Jul–31 Dec) −$71.86M as reported (FinHisaab) — December's small positive is Overseas Pakistanis (+$13.73M) outweighing Foreign Corporates (−$12.51M), not institutional accumulation. KseAlert UIN 31 Dec (provisional, top-30-by-value): market 58.0% by volume, 85.4% by value; provisional MA4 (28/29/30 Dec NCCPL + 31 Dec KseAlert) FFC 77.2, MARI 75.8, MEBL 75.0, HUBC 67.3 pass, but LUCK 59.7 drops below the 65% gate on proxy prints (official MA4 to 30 Dec was a marginal 65.8), OGDC 64.9, SYS 63.2, PSO 63.9 below. Official MA4 stays on 30 Dec NCCPL; no verdict changed on proxy prints. Sources: FinHisaab + KseAlert + SmartMoney, 31 Dec 2026.",
  "1 Jan 2027 (web-only — no new Drive files, no 31 Dec or 1 Jan NCCPL file yet; FinHisaab + KseAlert on 1 Jan, SmartMoney still on 31 Dec): FIPI +$0.80M (KseAlert +$803,491) on $47.88M total volume — a second straight foreign net-buying day, again entirely Overseas Pakistanis (+$0.80M) while Foreign Corporates printed $0, ending their thirteen-session selling streak flat rather than with buying. Foreign buying in Tech (+$0.38M), Other sectors (+$0.21M), Banks (+$0.08M) and Cement (+$0.07M). Locally mutual funds +$1.31M, insurance +$0.37M and Others +$0.32M bought; brokers −$2.94M sold, unwinding 31 Dec broker buying. No SmartMoney 1 Jan debt split yet, but KseAlert investor nets match FinHisaab equity nets closely, so no large hidden debt rotation is apparent. WTD (28 Dec–1 Jan) +$0.98M, MTD (Jan) +$0.80M, FYTD (1 Jul–1 Jan) −$71.06M as reported (FinHisaab) — overseas-led buying with Foreign Corporates flat is a pause in selling, not institutional accumulation. KseAlert UIN 1 Jan (provisional, top-30-by-value): market 64.3% by volume, 62.1% by value; provisional MA4 (29/30 Dec NCCPL + 31 Dec/1 Jan KseAlert) MEBL 76.5, FFC 74.3, MARI 71.0, HUBC 67.2, ENGROH 66.1 pass and OGDC 68.5 flips back above the 65% gate on proxy prints, but LUCK 61.9 stays below despite a 70.99 print; no SYS print. Official MA4 stays on 30 Dec NCCPL; no verdict changed on proxy prints, and OGDC re-entry still needs official MA4 ≥70% under rule 13. Sources: FinHisaab + KseAlert, 1 Jan 2027.",
];
