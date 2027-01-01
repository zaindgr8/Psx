// PSX Copilot — ticker universe (39 researched names: 30 from the learned
// system + batch 2 added 1 Jan 2027 at Zain's approval of Mehwish's
// 30 Dec comment — UBL, NBP, MCB, HBL, ENGROH, DGKC, MLCF, PPL, TRG;
// evidence in ~/workspace/trading/batch2-research-2027-01-01.md).
// Source: ~/workspace/trading/psx-trading-system.md and
// ~/workspace/trading/pasted-6-tab-csv.txt (authoritative pasted version:
// core 60-70% / satellite 30-40%, ROE > 20% for compounders).
//
// SCORES: the 0-100 score per ticker is THIS APP's own derivation from the
// system's checks (verdict strength, kill-switch, tape, valuation). It is
// NOT a figure from the lessons and NOT a live price. Verdicts and kill
// signals follow the system notes exactly.

export type Verdict =
  | "Accumulate"
  | "Trade"
  | "Monitor"
  | "Avoid"
  | "Strict Avoid";

export type KillStatus = "pass" | "watch" | "fail";

export interface KillCheck {
  label: string;
  status: KillStatus;
  note: string;
}

export interface Ticker {
  symbol: string;
  name: string;
  sector: string;
  group: "blue-chip" | "penny";
  /** core = long-term compounder; satellite = timed cyclical / turnaround */
  sleeve: "core" | "satellite";
  verdict: Verdict;
  classification: string;
  /** App-derived score, 0-100. See header note. */
  score: number;
  thesis: string;
  risks: string[];
  valuationMetric: string;
  entryIdea: string;
  /** Broker/research flag from the research folder — a note, never a verdict
   *  change. Tactical AKD daily calls are 1–3 day technical calls, not
   *  fundamental ratings, and do not override the system's verdict. */
  analystNote?: string;
  killSwitch: KillCheck[];
}

const kill = (
  label: string,
  status: KillStatus,
  note: string,
): KillCheck => ({ label, status, note });

const cleanKill: KillCheck[] = [
  kill("Auditor opinion", "pass", "No adverse / qualified opinion or resignation noted in the system notes."),
  kill("Interest coverage / debt", "pass", "No ICR < 1.5x or debt/assets > 37% flag in the system notes."),
  kill("Operating cash flow", "pass", "No multi-year negative OCF vs positive profit flag in the system notes."),
  kill("Earnings quality", "pass", "No one-off / revaluation-driven earnings flag in the system notes."),
  kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
  kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
];

export const TICKERS: Ticker[] = [
  // ---- Blue-chip watchlist (Tab 5) — core ----
  {
    symbol: "MEBL", name: "Meezan Bank", sector: "Islamic Banking", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Core compounder",
    score: 86,
    thesis: "Undisputed Islamic banking leader; massive low-cost CASA deposit base; ~32% ROE compounder.",
    risks: ["Rate-cut cycle compresses banking spreads", "Credit cycle risk"],
    valuationMetric: "P/B ratio + ROE (5-year average)",
    entryIdea: "Buy during rate-cut banking selloffs; accumulate for permanent compounding.",
    killSwitch: cleanKill,
  },
  {
    symbol: "MARI", name: "Mari Petroleum", sector: "Oil & Gas Exploration", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Core compounder",
    score: 84,
    thesis: "Lowest operational finding cost; massive gas reserves; high exploration success rate; USD revenue hedge.",
    risks: ["Gas pricing / policy changes", "Exploration dry holes"],
    valuationMetric: "Reserve-based DCF / NAV",
    entryIdea: "Accumulate on dips; reinvest massive regular bonus / cash distributions.",
    killSwitch: cleanKill,
  },
  {
    symbol: "LUCK", name: "Lucky Cement", sector: "Cement / Conglomerate", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Core anchor",
    score: 82,
    thesis: "Unlevered fortress balance sheet; international power, chemicals, auto (Kia/Samsung) and mobile investments.",
    risks: ["Cement cycle downturn", "Energy costs"],
    valuationMetric: "EV / EBITDA + sum-of-the-parts",
    entryIdea: "Core portfolio anchor. Buy when cyclical cement valuations drop.",
    killSwitch: cleanKill,
  },
  {
    symbol: "FFC", name: "Fauji Fertilizer Company", sector: "Fertilizer", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Defensive anchor",
    score: 84,
    thesis: "Massive domestic market share; predictable cash generation; subsidised sovereign gas pricing; high dividend payout.",
    risks: ["Gas price / subsidy policy", "Urea demand softness"],
    valuationMetric: "Dividend yield & free-cash-flow yield",
    entryIdea: "Prime defensive anchor. Buy when yield expands during market pullbacks.",
    killSwitch: cleanKill,
  },
  {
    symbol: "SYS", name: "Systems Limited", sector: "Technology", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Growth anchor",
    score: 80,
    thesis: "Pakistan's premier IT exporter; global Tier-1 enterprise clients; high ROE; pure USD revenue hedge. Systems Americas acquisition (AKD briefing, 7 Dec 2026): 25.3% of Systems West + management control for US$48mn, consolidating ~US$100–120mn revenue / US$12–15mn EBITDA from day one (management figures, 1QCY27 target, subject to approvals); stake can rise to 49% at a locked US$142mn valuation.",
    risks: ["Global tech spending slowdown", "PKR stabilisation reduces translation gains", "Systems West: 74.7% held by Visionet shareholders (NCI), regulatory approvals pending"],
    valuationMetric: "PEG ratio (< 1.2x)",
    entryIdea: "Growth anchor. Accumulate when global tech spending slows or rupee stabilises temporarily.",
    analystNote: "AKD reiterates BUY (7 Dec 2026 briefing takeaways) on IT exports, margin optimisation and MENA presence. Broker view only — verdict and the 65% UIN MA4 gate still govern; MA4 68.8 on 17 Dec (official NCCPL, 14–17 Dec) passed the gate after 61.2 on 10 Dec; 18 Dec update: MA4 65.2 (15–18 Dec) — marginal pass; 22 Dec update (official NCCPL): MA4 65.5 (17–22 Dec) — still marginal.",
    killSwitch: cleanKill,
  },
  {
    symbol: "OGDC", name: "Oil & Gas Development Co", sector: "Oil & Gas Exploration", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Deep value",
    score: 78,
    thesis: "Pakistan's largest exploration reserves; debt-free; massive cash generation masked by circular debt.",
    risks: ["Circular debt pile-up", "Oil price falls"],
    valuationMetric: "P/E & dividend yield",
    entryIdea: "Deep value asset. Buy when circular debt headlines cause market panics.",
    killSwitch: cleanKill,
  },
  {
    symbol: "ATLH", name: "Atlas Honda", sector: "Automobile Assembler", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Core compounder",
    score: 78,
    thesis: "Uncontested two-wheeler market dominance; debt-free; cash-rich; brand loyalty ensures steady pricing power.",
    risks: ["Purchasing-power contraction", "Import / input cost inflation"],
    valuationMetric: "P/E & dividend yield",
    entryIdea: "Buy at start of economic recovery cycles as purchasing power rebounds.",
    killSwitch: cleanKill,
  },
  {
    symbol: "NML", name: "Nishat Mills", sector: "Textile Composite", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Value / SOTP",
    score: 72,
    thesis: "Pakistan's largest composite textile exporter; highly diversified portfolio in power, banking and cement.",
    risks: ["Textile export contraction", "Energy costs"],
    valuationMetric: "Sum-of-the-parts / breakup value",
    entryIdea: "Buy at deep discounts to book value during textile export contractions.",
    analystNote:
      "Mixed evidence — do not present the AKD target as current without the caveat: AKD BUY, Dec-2026 TP 318 (AKD weekly, 9 Jan 2026; AKD Textile, 3 Feb 2026) sits alongside 2QFY26E earnings −73% YoY (EPS Rs 2.5) on lower dividend income from power associates, and FY26 NPAT −9% YoY to Rs 5.5bn (EPS Rs 15.6), gross margin 9.8%, final dividend Rs 2.0/sh (AKD weekly, 30 Nov 2026). JS Global: NML is a potential MSCI FM upgrade candidate (free-float mcap US$102mn / total mcap US$228mn). Verdict unchanged.",
    killSwitch: cleanKill,
  },
  {
    symbol: "NATF", name: "National Foods", sector: "Food & Personal Care", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Defensive compounder",
    score: 76,
    thesis: "Leading packaged food brand; expanding international ethnic diaspora exports; high pricing power.",
    risks: ["Input cost inflation", "Consumer down-trading"],
    valuationMetric: "P/E & ROCE",
    entryIdea: "Defensive compounder. Buy during consumer inflation dips.",
    killSwitch: cleanKill,
  },
  {
    symbol: "HUBC", name: "Hub Power Company", sector: "Power Generation", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "High-yield income",
    score: 76,
    thesis: "Largest private IPP; critical energy infrastructure; expanding into mining and EV ventures (BYD partnership).",
    risks: ["IPP contract renegotiation", "Circular debt"],
    valuationMetric: "Dividend yield & free-cash-flow yield",
    entryIdea: "High-yield cash cow. Buy for income stream; monitor IPP contract renegotiations.",
    analystNote:
      "Analyst flag — NOT a verdict change: AKD rates HUBC SELL, Dec-2026 TP 196 (AKD Stock Smart weekly, 9 Jan 2026, price then Rs 233) — the only SELL among AKD's covered app tickers. That call is from Jan 2026 and nothing later in the research folder updates it, so the system verdict is unchanged until fresher evidence arrives. AKD's Jan–Feb tactical daily calls were 1–3 day technical BUYs and do not override the SELL rating. Close Rs 210.75 on 2 Dec 2026 (AKD Technical Daily 02-12-26).",
    killSwitch: cleanKill,
  },
  {
    symbol: "ILP", name: "Interloop Limited", sector: "Textile Composite", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Export champion",
    score: 74,
    thesis: "World-class hosiery exporter; LEED certified plants; multi-year client ties (Nike, Adidas); expanding denim / apparel.",
    risks: ["Expansion capex execution", "Export demand swings"],
    valuationMetric: "P/E & revenue growth",
    entryIdea: "Core export champion. Accumulate during expansion capex cycles.",
    killSwitch: cleanKill,
  },
  {
    symbol: "PSO", name: "Pakistan State Oil", sector: "Oil Marketing Company", group: "blue-chip",
    sleeve: "satellite", verdict: "Trade", classification: "Turnaround trade",
    score: 68,
    thesis: "Dominant OMC market share (>50%); national fuel infrastructure and storage monopoly.",
    risks: ["Circular debt unwind is the whole thesis — no unwind, no upside", "Receivables pile-up"],
    valuationMetric: "P/B & circular debt unwind",
    entryIdea: "Trade turnarounds. Massive upside unlocked only when circular debt is settled.",
    killSwitch: cleanKill,
  },
  {
    symbol: "HALEON", name: "Haleon Pakistan", sector: "Consumer Health", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Defensive anchor",
    score: 78,
    thesis: "Global multinational OTC pharma brands (Panadol, Sensodyne); unmatched brand equity and pricing power.",
    risks: ["Regulatory pricing pressure", "Currency-driven input costs"],
    valuationMetric: "P/E & operating margins",
    entryIdea: "Defensive healthcare anchor. Impervious to economic recessions.",
    killSwitch: cleanKill,
  },
  {
    symbol: "SAZEW", name: "Sazgar Engineering", sector: "Automobile / EV", group: "blue-chip",
    sleeve: "satellite", verdict: "Trade", classification: "Momentum / growth cyclical",
    score: 70,
    thesis: "Pioneer in local hybrid / EV assembly (GWM Haval partnership); explosive earnings and margin growth.",
    risks: ["Auto policy changes", "Momentum reverses fast — cyclical, not core"],
    valuationMetric: "Forward P/E & order backlog",
    entryIdea: "Momentum / growth cyclical. Trade with auto policy and hybrid vehicle adoption.",
    analystNote: "BMA detailed report 16 Dec 2026: BUY maintained, Dec-27 TP PKR 1,957 vs PKR 1,259.5 on 15 Dec (+55%, FY27F yield 4.2%); FY27F EPS PKR 263.9 (−32% YoY, earnings bottom), 4.8x FY27F P/E, net cash PKR 10.2bn. Hybrid sales tax reverted 8.5% → 25% after AIDEP lapsed 30 Jun; Auto Policy 2026–31 unveiled Nov, not yet notified (proposes 9% PHEV / 6% REEV / 1% BEV). SAZEW did not disclose Oct–Nov sales (BMA auto flashnote, 14 Dec). Broker view only — verdict stays Trade; UIN MA4 66.5 on 17 Dec (official NCCPL), 62.5 on 18 Dec, 58.5 on 22 Dec — below the 65% gate.",
    killSwitch: cleanKill,
  },
  {
    symbol: "AIRLINK", name: "Air Link Communication", sector: "Technology / Mobile", group: "blue-chip",
    sleeve: "satellite", verdict: "Monitor", classification: "Growth play",
    score: 68,
    thesis: "Leading smartphone assembler and national distributor (Xiaomi, Tecno, iPhone partnership).",
    risks: ["Working capital and OCF conversion must be watched", "Import policy swings"],
    valuationMetric: "P/E & cash flow conversion",
    entryIdea: "Growth play. Must monitor working capital and OCF conversion.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "pass", "No ICR flag in the system notes."),
      kill("Operating cash flow", "watch", "Working capital and OCF conversion are the watch item for this name."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },


  // ---- Batch 2 (1 Jan 2027) — banks. Conventional banks are non-Shariah;
  // kill-switch uses bank metrics (CAR, infection, coverage) in place of
  // industrial ICR/OCF, disclosed per check. Prices 31 Dec 2026 close. ----
  {
    symbol: "UBL", name: "United Bank Limited", sector: "Commercial Banking", group: "blue-chip",
    sleeve: "satellite", verdict: "Monitor", classification: "Event-driven value watch",
    score: 64,
    thesis: "Cheapest big bank after a ~29% December fall: Rs 301.28, P/B 1.42-1.49x, ROE 27.8-31.5%, P/E 5.2x, DPS TTM Rs 32 (10.6% yield), float 35% (31 Dec 2026). Numbers alone are a core candidate — the unresolved FinCEN proposal is why it is Monitor, not Accumulate.",
    risks: ["FinCEN Section 311 proposal on 7 UAE branches only (Pakistan excluded), published 4 Dec 2026, comments to 4 Jan 2027, not final; UAE = 30% of advances / 20% of equity / 17% of CY25 profit", "9M earnings quality: securities gains Rs 47.9bn vs Rs 9.05bn, opex +50.5%", "Non-Shariah (conventional bank)"],
    valuationMetric: "P/B ratio + ROE (5-year average)",
    entryIdea: "No entry until the FinCEN final determination; then re-score. The system does not buy unresolved regulatory stories.",
    analystNote: "AKD Under Review (3 Dec 2026 FinCEN note); AHL Under Review (Strategy 2027, 8 Dec). Official UIN MA4 61.2 (24/28/29/30 Dec NCCPL) — below the 65% gate. CAR 18.71%, CET1 15.61%, NPL ~6.5% (Sep 2026 filings).",
    killSwitch: [
      kill("Auditor opinion", "pass", "Unqualified 2025 opinion (EY Ford Rhodes)."),
      kill("Interest coverage / debt", "watch", "Bank metric: CAR 18.71% falling; FinCEN compliance risk is the binding constraint."),
      kill("Operating cash flow", "watch", "Bank-adapted check: deposit/earnings quality watch, securities-gain heavy 9M."),
      kill("Earnings quality", "watch", "9M securities gains Rs 47.9bn vs Rs 9.05bn a year earlier."),
      kill("Free float 15-90%", "pass", "Float ~35% (31 Dec 2026)."),
      kill("Market-cap sanity", "pass", "Mcap ~Rs 754bn at Rs 301.28 (31 Dec 2026)."),
    ],
  },
  {
    symbol: "NBP", name: "National Bank of Pakistan", sector: "Commercial Banking", group: "blue-chip",
    sleeve: "satellite", verdict: "Accumulate", classification: "Deep-value income",
    score: 70,
    thesis: "0.7x book with a 13-14% forward yield and 21% CAR: Rs 172.40, P/B 0.68-0.77x, ROE 13.8-17.0%, P/E 5.38x, float 24% (31 Dec 2026). The discount prices in state control and the pension case. ROE below 20% keeps it satellite, not core.",
    risks: ["Pension case: FCC dismissed appeal 16 Sep 2026; Rs 57.5bn provisioned, AHL scenarios +Rs 5-20bn", "Trailing 20.3% yield is one-off (Rs 35 final on record CY25); no CY26 dividend yet, 9M PAT -26.1%", "Infection 14.7% (worst of the big banks), coverage ~112%; ~76% state-held; non-Shariah"],
    valuationMetric: "P/B ratio + ROE (5-year average)",
    entryIdea: "Accumulate pullbacks as satellite income; reinvest dividends. Core only if ROE >20% sustained — not forecast.",
    analystNote: "AHL top pick, Banks Overweight, TP Rs 225, DPS Rs 23/25 CY26E/27F (Strategy 2027, 8 Dec). Official UIN MA4 66.8 (24/28/29/30 Dec NCCPL) — above the 65% gate. CAR 21.12% (Sep-26 filing).",
    killSwitch: [
      kill("Auditor opinion", "pass", "Unqualified 2025 opinion (A.F. Ferguson + BDO joint)."),
      kill("Interest coverage / debt", "watch", "Bank metric: infection 14.7% worst of four, coverage ~112% cushions; CAR 21.12%."),
      kill("Operating cash flow", "watch", "Bank-adapted: deposits -9.4% vs Dec-25, borrowings +72.3%."),
      kill("Earnings quality", "watch", "CY25 PAT +227% is low-base; 9M aided by Rs 6.03bn reversal."),
      kill("Free float 15-90%", "pass", "Float ~24% — inside the band, below the 25-45% ideal."),
      kill("Market-cap sanity", "pass", "Mcap ~Rs 367bn at Rs 172.40 (31 Dec 2026)."),
    ],
  },
  {
    symbol: "MCB", name: "MCB Bank", sector: "Commercial Banking", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Income compounder (premium-priced)",
    score: 75,
    thesis: "Best cost discipline of the big banks (38.6% CIR) plus a Rs 9/quarter dividend metronome: Rs 391.21, P/B 1.38x, P/E 8.50x, DPS TTM Rs 36 (9.2% yield), float 35% (31 Dec 2026). The only batch-2 bank fit to sit beside MEBL in core — entry price does the work at 1.38x book.",
    risks: ["Premium multiple (P/E 8.50x vs 6.28 sector median) + two flat earnings years", "ROE definitions straddle the 20% bar (17.4-18.7% trailing vs 22.21% bank-reported 9M annualised)", "Non-Shariah (conventional bank); thin daily volume — ADTV cap binds sizing"],
    valuationMetric: "P/B ratio + ROE (5-year average)",
    entryIdea: "Core accumulate on pullbacks toward ~1.2x book, not chasing 1.38x; reinvest the quarterly dividend. Return is income, not re-rating.",
    analystNote: "BMA top dividend pick TP 441 (24 Dec); AHL Buy TP 431 (8 Dec); AKD Buy TP 489 (24 Dec). Official UIN MA4 86.5 (24/28/29/30 Dec NCCPL) — well above the 65% gate, on thin volume (67k-296k shares/day). CAR 18.99%, infection 5.99%, coverage 93.53% (22 Oct 2026 filing).",
    killSwitch: [
      kill("Auditor opinion", "pass", "Unqualified 2025 opinion (A.F. Ferguson)."),
      kill("Interest coverage / debt", "pass", "Bank metric: CAR 18.99%, CET1 14.80%, infection 5.99%, coverage 93.53%."),
      kill("Operating cash flow", "pass", "Bank-adapted: fee income +26% YoY, core-driven earnings."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag; DPS Rs 36 in CY24, CY25 and TTM."),
      kill("Free float 15-90%", "pass", "Float ~35% (31 Dec 2026)."),
      kill("Market-cap sanity", "pass", "Mcap Rs 463.6bn at Rs 391.21 (31 Dec 2026)."),
    ],
  },
  {
    symbol: "HBL", name: "Habib Bank Limited", sector: "Commercial Banking", group: "blue-chip",
    sleeve: "satellite", verdict: "Accumulate", classification: "Value re-rating play",
    score: 72,
    thesis: "0.84x book, 8.4% yield, CA mix 40.2%: Rs 285.96, P/B 0.84x, ROE 14.4-14.9%, P/E 6.28x, DPS TTM Rs 24, float 40% (31 Dec 2026). A ~57% cost-income ratio is why it is cheap. Satellite until ROE proves >20%.",
    risks: ["Thinnest capital buffer: CAR 16.09% (from 18.32%), CET1 12.15%; Rs 6bn gap to new minimum capital requirement (BMA)", "CIR 57-58% vs MCB/UBL ~38%", "Non-Shariah (conventional bank)"],
    valuationMetric: "P/B ratio + ROE (5-year average)",
    entryIdea: "Accumulate pullbacks, satellite-sized; promote to core after 2 years of ROE >20% on one definition.",
    analystNote: "BMA top capital-gain pick TP 406 (24 Dec); AHL Buy TP 343 (8 Dec); AKD Buy TP 439 (24 Dec) — TP dispersion = size for uncertainty. Official UIN MA4 54.5 (24/28/29/30 Dec NCCPL) — below the 65% gate.",
    killSwitch: [
      kill("Auditor opinion", "pass", "Unqualified 2025 opinion (KPMG Taseer Hadi)."),
      kill("Interest coverage / debt", "watch", "Bank metric: CAR 16.09% lowest/falling, above the 13% minimum."),
      kill("Operating cash flow", "watch", "Bank-adapted: deposits Rs 5.89trn; fixed-portfolio revaluation losses in CY26 (AKD 24 Dec)."),
      kill("Earnings quality", "pass", "9M PAT Rs 54.0bn +5.4%, Q3 +15.7% — no one-off flag."),
      kill("Free float 15-90%", "pass", "Float ~40% (31 Dec 2026)."),
      kill("Market-cap sanity", "pass", "Mcap Rs 419.5bn at Rs 285.96 (31 Dec 2026)."),
    ],
  },


  // ---- Batch 2 (1 Jan 2027) — holding / cement / E&P / tech holding ----
  {
    symbol: "ENGROH", name: "Engro Holdings", sector: "Holding Company", group: "blue-chip",
    sleeve: "core", verdict: "Accumulate", classification: "Holding-company SOTP",
    score: 73,
    thesis: "Diversified cash compounder via 100% of Engro Corp: 56.2% EFERT, Thar power/mining, ~15,000 towers, LNG/Vopak terminals, dairy associate. Rs 303.84 (31 Dec 2026), mcap PKR 354.9bn, float 75%, Shariah-compliant KMI-30. Core owners' profit +35.8% YoY in 9MCY26 once CY25 one-offs are stripped; AHL SOTP TP Rs 387 is a 21.5% discount at the close.",
    risks: ["Power/circular debt is 44.9% of owners' profit — tariff or payment-delay shock hits the largest earner", "No cash dividend CY25/CY26 — buybacks instead, second buyback held as treasury shares (can be re-sold)", "Price +28% in CY26 near the 52-week high Rs 314.89; SOTP discount disputed (independent range Rs 267-340)"],
    valuationMetric: "Sum-of-the-parts with holding discount (never standalone P/E — PSX 38.8x is unconsolidated)",
    entryIdea: "Accumulate pullbacks that widen the SOTP discount, not chasing near the high; official UIN MA4 68.5 (24/28/29/30 Dec NCCPL) passes the gate.",
    analystNote: "AHL top pick, SOTP TP Rs 387 Dec-27, +33% total return (Strategy 2027, 8 Dec). BMA Strategy 2027 does not list ENGROH in top picks (24 Dec). Consolidated P/E AHL 8.9x CY26E / 6.7x CY27F; ROE 22.32% TTM flattered by one-offs, annualised 9M 18.0% is the cleaner read.",
    killSwitch: [
      kill("Auditor opinion", "watch", "A.F. Ferguson; no qualification/resignation found, but CY25 opinion wording not read in full and 2025-26 restatements ongoing."),
      kill("Interest coverage / debt", "watch", "Consolidated D/E 1.20x, ICR 2.73x TTM — cautious band, above the 1.5x reject line; debt sits in operating subs, ENGROH standalone has no debt."),
      kill("Operating cash flow", "pass", "Group OCF PKR 98.9bn CY25, PKR 94.28bn TTM to Sep 2026; no multi-year negative OCF."),
      kill("Earnings quality", "watch", "CY25 EPS dominated by impairment reversal (46.20 reported vs 24.13 ex-one-off); core trend is the usable signal."),
      kill("Free float 15-90%", "pass", "Float 75.00% (PSX DPS, 31 Dec 2026) — inside the band, above the 25-45% ideal."),
      kill("Market-cap sanity", "pass", "PKR 354.9bn mcap vs AHL discounted SOTP PKR 457.7bn; listed stakes alone ~2/3 of price."),
    ],
  },
  {
    symbol: "DGKC", name: "D.G. Khan Cement", sector: "Cement", group: "blue-chip",
    sleeve: "satellite", verdict: "Trade", classification: "Cyclical value + SOTP investments",
    score: 67,
    thesis: "Cheap on every cement multiple with a real recovery: Rs 191.70 (31 Dec 2026), EV/EBITDA 4.6-4.72x, P/E 7.2-7.3x, P/B 0.68x, float 50%, Shariah KMI-30. Biggest power-tariff winner (+Rs 1.7/sh if USc9/kWh notified, AKD 29 Dec). ROE ~9.6-10.7% is why it is a Trade, not an Accumulate — cheap assets, mediocre returns, cyclical earnings.",
    risks: ["Mid-to-late recovery earnings (EPS -8.30 FY23 to Rs 26.98 FY26) — inverted-P/E discipline applies", "Debt-funded diversification: Rafhan Maize ~USD 101mn loan; two 11,000 tpd lines contemplated vs PKR 84.0bn mcap", "Dividend halved to Rs 1.00 (0.52% yield); stock in a CY26 downtrend"],
    valuationMetric: "EV / EBITDA + SOTP (inverted P/E cycle check)",
    entryIdea: "Satellite trade only, tranches on weakness while EV/EBITDA <5x and ICR >5x — official UIN MA4 53.2 (24/28/29/30 Dec NCCPL) is below the 65% gate, so no entry until tape confirms.",
    analystNote: "AHL top pick SOTP TP Rs 242 Dec-27 (8 Dec); AKD BUY TP Rs 389 (29 Dec) is an outlier vs AHL. BMA cement picks are CHCC/FCCL, not DGKC (24 Dec).",
    killSwitch: [
      kill("Auditor opinion", "watch", "KPMG Taseer Hadi (renamed Taseer Hadi Khalid 1 Nov 2026 — name change, not auditor change); FY25 unmodified, FY26 wording not directly verified."),
      kill("Interest coverage / debt", "pass", "ICR 6.80-8.4x, D/E 0.36x — pass today; borrowings jumped for Rafhan, re-check quarterly."),
      kill("Operating cash flow", "pass", "Consolidated OCF PKR 15.73bn FY26 (+47.8%), above PAT; 1QFY27 OCF 1.74x net profit."),
      kill("Earnings quality", "watch", "FY26 growth driven materially by finance-cost collapse; other income + associate = 46.4% of 1QFY27 pre-tax profit."),
      kill("Free float 15-90%", "pass", "Float 50.00% (PSX DPS, 31 Dec 2026)."),
      kill("Market-cap sanity", "pass", "PKR 84.0bn mcap vs AHL SOTP ~PKR 106bn implied; capacity math industry-sane."),
    ],
  },
  {
    symbol: "MLCF", name: "Maple Leaf Cement", sector: "Cement", group: "blue-chip",
    sleeve: "satellite", verdict: "Monitor", classification: "Consolidation cyclical, leverage watch",
    score: 63,
    thesis: "Good cement assets, questionable price paid: #3 producer post-Pioneer (capacity ~13.13mn tons), gross margin 37.1%, group EPS Rs 11.34 FY26, Rs 99.09 (31 Dec 2026), EV/EBITDA ~4.8-5.24x, float 45%. Pioneer bought at 105.57% above the 28-day average with PKR 36.6bn provisional goodwill — the system monitors that combination, it does not chase it.",
    risks: ["Loan covenants breached at 30 Jun 2026, lender waivers granted — caps the verdict at Monitor until a clean covenant period", "Loans PKR 80.3bn, net debt 76.5% of equity; no dividend since FY19, none forecast", "Capital allocation keeps spending: hospital USD 100-110mn, cleared to buy up to 29.9% of Faysal Bank; merger still before Lahore High Court"],
    valuationMetric: "EV / EBITDA + SOTP (consolidated EPS only — standalone misleads post-Pioneer)",
    entryIdea: "No paper entry yet. Upgrade to Trade only after merger sanctioned, a clean covenant period with falling net debt/equity, no Faysal stake increase, and UIN MA4 >=65% (official MA4 51.8, 24/28/29/30 Dec NCCPL — below gate).",
    analystNote: "AHL top pick TP Rs 131 (8 Dec); AKD BUY TP Rs 157 (29 Dec); broker consensus uniformly bullish — in this system a reason for more kill-switch discipline, not less. BMA cement picks CHCC/FCCL instead.",
    killSwitch: [
      kill("Auditor opinion", "watch", "A.F. Ferguson; no qualification/resignation found, FY26 wording not directly verified; covenant-breach disclosure is transparent, the breach itself negative."),
      kill("Interest coverage / debt", "watch", "ICR 4.0-5.4x, D/E 0.82-0.93x — under the 1x bar with no headroom; covenant breach + waivers is the binding watch item."),
      kill("Operating cash flow", "pass", "Consolidated OCF PKR 17.7-17.8bn FY26; FY22-26 FCF PKR 37.2bn vs profit PKR 40.6bn — cash-backed."),
      kill("Earnings quality", "watch", "Agritech equity-method swings unexplained; PKR 36.6bn provisional goodwill impairment overhang."),
      kill("Free float 15-90%", "pass", "Float 45.00% (PSX DPS, 31 Dec 2026) — top of ideal band."),
      kill("Market-cap sanity", "pass", "PKR 103.8bn mcap vs AHL SOTP PKR 137.1bn; post-merger share count +13% must be used in per-share math."),
    ],
  },
  {
    symbol: "PPL", name: "Pakistan Petroleum", sector: "Oil & Gas Exploration", group: "blue-chip",
    sleeve: "core", verdict: "Monitor", classification: "Deep value / circular-debt cash-conversion",
    score: 74,
    thesis: "Second E&P major priced as if receivables will never be paid, while collections, production and payout improve: Rs 197.09 (31 Dec 2026, near 52-week low 186.90), P/E ~5.2x, mcap ~Rs 536.3bn, float ~24.6%. Fundamentals argue Accumulate below OGDC's 78 — capped at Monitor because the FY26 auditor opinion wording could not be verified word-for-word. ROE ~11-13.5% is below the compounder bar: deep value, not compounder.",
    risks: ["Circular-debt receivables ~Rs 622bn, larger than market cap; ECL-exemption expiry", "Reko Diq slowed after Balochistan incidents; Phase-I commitment raised to US$715mn", "State control ~74.86%; mature-field decline (Sui -8% FY26)"],
    valuationMetric: "P/E & dividend yield + reserve-based DCF/NAV proxy (broker TPs Rs 257-265)",
    entryIdea: "Deep-value accumulation only after (a) auditor opinion page verified clean and (b) tape gate passes — official UIN MA4 51.5 (24/28/29/30 Dec NCCPL) is below the 65% gate. Buy circular-debt-headline panics toward the 52-week low.",
    analystNote: "AHL Buy TP Rs 257.2 (8 Dec); BMA top pick TP Rs 265 (24 Dec); AKD top pick Buy (24 Dec). All three houses constructive — none is evidence under the system by itself.",
    killSwitch: [
      kill("Auditor opinion", "watch", "KPMG Taseer Hadi; FY26 statements adopted unanimously 27 Oct 2026, re-appointed FY27, no adverse flag found — but opinion text not retrieved, so unverified. This gap caps the verdict at Monitor."),
      kill("Interest coverage / debt", "pass", "Debt ~Rs 2.5bn vs equity Rs 777.8bn (Jun 2026); debt/assets far below the 37% reject line."),
      kill("Operating cash flow", "pass", "OCF strongly positive FY26 and 1QFY27, above PAT in 1QFY27; watch item is the receivables stock, not the flow."),
      kill("Earnings quality", "watch", "FY26 growth tax-led, margins compressed; 1QFY27 core-led. Do not annualise FY26 PAT growth."),
      kill("Free float 15-90%", "pass", "Float 24.6-25% (Dec 2026) — inside the band, below ideal."),
      kill("Market-cap sanity", "pass", "Rs 536bn cap on 2,721mn shares; broker TPs imply Rs ~700-965bn — coherent for the asset base."),
    ],
  },
  {
    symbol: "TRG", name: "TRG Pakistan", sector: "Technology Holding", group: "blue-chip",
    sleeve: "satellite", verdict: "Avoid", classification: "Governance-trapped holding company",
    score: 34,
    thesis: "A real underlying asset (Ibex/Afiniti via Bermuda TRGIL) minorities cannot reach: six employees, one asset, voting capped at 45.3% despite 68.8% of TRGIL shares, no dividend since FY22, Rs 54.15 ~0.98x unadjusted book — no discount for the court overhang. Not Strict Avoid: no fraud finding, no interest-bearing debt, Ibex franchise healthy. Avoid until governance is implemented away, not merely ruled on.",
    risks: ["Auditor emphasis of matter on Greentree treasury-share judgment; FY22-FY26 accounts never adopted at an AGM, board elections court-blocked", "Earnings are pure equity-accounted mark-to-market; listed-level cash conversion effectively nil", "Treasury-share implementation overhang (~52.9mn excess shares vs 8.2mn traded 22 Dec); Afiniti value opaque post-restructuring"],
    valuationMetric: "SOTP at a holding discount to adjusted book — only after restated book is published",
    entryIdea: "None under this system today. Re-underwrite only after board election held, treasury shares recorded, backlog accounts adopted, and a credible cash-return mechanism exists. Official UIN MA4 62.5 (24/28/29/30 Dec NCCPL) is below gate in any case.",
    analystNote: "No broker recommendation in AHL/BMA/AKD Strategy 2027 files — absence of coverage noted, not filled.",
    killSwitch: [
      kill("Auditor opinion", "fail", "Emphasis of matter (Greentree treasury-share judgment), no management adjustment; FY22-FY26 accounts unadopted."),
      kill("Interest coverage / debt", "pass", "No interest-bearing debt — but also no operating earnings; expenses funded by the associate."),
      kill("Operating cash flow", "fail", "OCF Rs 1.60mn FY26 via related-party payables; the listed company cannot fund itself."),
      kill("Earnings quality", "fail", "Profit/loss entirely mark-to-market of TRGIL plus deferred-tax/FX — textbook revaluation-driven reject."),
      kill("Free float 15-90%", "pass", "Float 65.0% pre-implementation (31 Dec 2026); will change when treasury shares are recorded."),
      kill("Market-cap sanity", "pass", "Rs 29.5bn cap vs Rs 27.6-30.2bn reported equity — question is whether book survives implementation (-Rs 7.94bn estimated, unbooked)."),
    ],
  },

  // ---- Penny stock vault (Tab 4) — satellite ----
  {
    symbol: "PIBTL", name: "Pakistan International Bulk Terminal", sector: "Transport / Port Infrastructure", group: "penny",
    sleeve: "satellite", verdict: "Accumulate", classification: "Legitimate Turnaround",
    score: 62,
    thesis: "30-year BOT concession at Port Qasim; USD-linked coal / cement bulk terminal; Reko Diq export gateway ($150M RDMC capex). Profit turnaround Rs 3.37B.",
    risks: ["Reko Diq / Balochistan delays (gateway 2028)", "Coal import policy", "No dividends yet", "High historical debt"],
    valuationMetric: "EV / sales or P/B (turnaround — P/E misleading)",
    entryIdea: "Accumulate on pullbacks. Solid long-term fundamental asset.",
    analystNote:
      "Positive flag — NOT a verdict change: most frequent tactical BUY name in AKD's 2026 dailies (BUY calls on 6 and 30 Jan; 2, 13, 16, 17, 18, 19 and 20 Feb; 18 May; 12 Jun), and JS Global names PIBTL as the Reko Diq port handler (port handling awarded to PIBTL; Reko Diq beneficiary). Also a top weekly laggard, −2.9% WoW (AKD weekly, 30 Nov 2026), and UIN settlement fell 91% → 56% → 49% → 61% across 30 Nov–3 Dec, then 53% → 58% → 62% → 54% across 7/8/9/10 Dec (MA4 56.8, below the 65% scanner gate). AHL names PIBTL an alpha stock in Strategy 2027 (8 Dec): Reko Diq gateway, RDMC ~USD 140mn dedicated infrastructure, PKR 419mn advance received. Update 17 Dec (official NCCPL): UIN 89% / 93% / 46% / 54% across 14–17 Dec, MA4 70.5 — now above the 65% gate, but the swings are violent and score 62 keeps satellite rules in force; NDM printed PKR 96.0M on 14 Dec and PKR 97.5M on 15 Dec (negotiated, not demand). 18 Dec update (official NCCPL): UIN 49%, MA4 60.5 — back below the 65% gate; 22 Dec MA4 57.2, still below. The folder gives no fundamental rating — do not upgrade on this alone.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "watch", "High historical debt — watch ICR against the 1.5x reject line."),
      kill("Operating cash flow", "pass", "Profit turnaround; no multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "Turnaround is operational, not revaluation-driven, per the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },
  {
    symbol: "ASL", name: "Aisha Steel Mills", sector: "Engineering / Steel", group: "penny",
    sleeve: "satellite", verdict: "Trade", classification: "Cyclical Recovery Play",
    score: 58,
    thesis: "Cold-rolled and galvanised coils for auto / appliances; tariff protection (anti-dumping duties on China); export capability. Arif Habib backing.",
    risks: ["High balance sheet debt", "PKR depreciation / imported hot-rolled coil prices", "Cyclical auto demand", "Strong rival, convertible preference shares"],
    valuationMetric: "EV / EBITDA + EV / ton (cyclical — use inverted P/E)",
    entryIdea: "Trade cycles. Buy when auto / appliance demand accelerates and rates drop.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "watch", "High balance sheet debt — ICR is the swing factor."),
      kill("Operating cash flow", "pass", "No multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },
  {
    symbol: "CNERGY", name: "Cnergyico PK", sector: "Refinery", group: "penny",
    sleeve: "satellite", verdict: "Trade", classification: "Cyclical Turnaround",
    score: 55,
    thesis: "Pakistan's largest refining capacity (150k bpd); dedicated Single Point Mooring port; brownfield policy upgrades. Returned to profit.",
    risks: ["Massive share dilution (5B+ shares)", "Furnace oil phase-out taxes", "Complex offshore holding structure", "Zero dividends", "Policy / tax shifts"],
    valuationMetric: "EV / EBITDA (cyclical — use inverted P/E)",
    entryIdea: "Trade swings. Ride operational / policy waves; book profits aggressively into spikes.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "pass", "No ICR flag in the system notes."),
      kill("Operating cash flow", "pass", "Returned to profit; no multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "watch", "5B+ shares — market-cap math must be checked on every entry."),
    ],
  },
  {
    symbol: "HUMNL", name: "Hum Network", sector: "Technology & Communication", group: "penny",
    sleeve: "satellite", verdict: "Monitor", classification: "Economy-Linked Media Play",
    score: 52,
    thesis: "Leading entertainment content brands (Hum TV, Masala TV, Ten Sports); international broadcast network; asset-rich.",
    risks: ["Non-Shariah", "Ad revenues tied to GDP growth", "Media disruption from YouTube / digital platforms"],
    valuationMetric: "P/E (consolidated) — check consolidated earnings, not standalone",
    entryIdea: "Monitor consolidated earnings. Viable for trade only during economic / advertising booms.",
    analystNote:
      "Most frequent tactical SELL name in AKD's 2026 dailies — SELL calls on 6, 21, 22, 23 and 27 Jan; 10 Feb; 18, 19, 25 and 29 May; 2, 3, 8 and 12 Jun (targets mostly 10.10–13.60). Price fell from ~Rs 13.97 (6 Jan) to Rs 8.24 (2 Dec 2026). Consistent with the Monitor stance — noted, not a new verdict.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "pass", "No ICR flag in the system notes."),
      kill("Operating cash flow", "pass", "No multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "watch", "Check consolidated vs standalone earnings before any entry."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },
  {
    symbol: "GGGL", name: "Ghani Global Glass", sector: "Pharma Glass Packaging", group: "penny",
    sleeve: "satellite", verdict: "Accumulate", classification: "Decent Compounder",
    score: 60,
    thesis: "Market leader in neutral pharma glass tubing, ampoules and vials; 80+ institutional pharma clients; exports; Shariah-compliant.",
    risks: ["High P/E", "Weak dividends", "Frequent raises / capital dilution", "Family management concentration"],
    valuationMetric: "PEG / P/E vs 5-year history (avoid buying at elevated P/E)",
    entryIdea: "Selective accumulation. Legitimate business; avoid buying at elevated P/E multiples.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "pass", "No ICR flag in the system notes."),
      kill("Operating cash flow", "pass", "No multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },
  {
    symbol: "ANL", name: "Azgard Nine", sector: "Textile Composite", group: "penny",
    sleeve: "satellite", verdict: "Avoid", classification: "Court-Restructuring Bet",
    score: 38,
    thesis: "Massive industrial denim footprint (Rs 40B+ sales vs ~Rs 5B market cap); high operating leverage; export-oriented. Cheap P/E ~6.",
    risks: ["Longest court-supervised debt restructuring in PSX history", "Plant sale bidder delayed to 31 Dec 2026", "Zero dividends"],
    valuationMetric: "P/E ~6 looks cheap — verify it is trough earnings, not a value trap",
    entryIdea: "Speculative event play. Avoid until final legal clearance and debt settlement.",
    killSwitch: [
      kill("Auditor opinion", "watch", "Court-supervised restructuring — contingencies dominate the notes."),
      kill("Interest coverage / debt", "watch", "Debt restructuring in progress — ICR must be re-checked on settlement."),
      kill("Operating cash flow", "pass", "No multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "Sales vs market cap is the bull case, not a red flag."),
    ],
  },
  {
    symbol: "PACE", name: "Pace (Pakistan)", sector: "Real Estate / Property Development", group: "penny",
    sleeve: "satellite", verdict: "Monitor", classification: "Event-Driven Asset Play",
    score: 45,
    thesis: "First listed real estate company; Pace Circle mega-project integration; positive book value (+Rs 5.53). Debt halved.",
    risks: ["Negative working capital (-Rs 2.36B)", "Real estate project delays", "Pace Circle merger swap ratio dilution risk", "2022 fire unresolved, family disputes"],
    valuationMetric: "P/B vs book value — only after the swap ratio is disclosed",
    entryIdea: "Wait for swap ratio. Do not buy until merger dilution terms are fully disclosed.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "watch", "Negative working capital is a liquidity strain flag."),
      kill("Operating cash flow", "pass", "No multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },
  {
    symbol: "TELE", name: "Telecard Limited", sector: "Technology & Communication", group: "penny",
    sleeve: "satellite", verdict: "Avoid", classification: "High-Risk Restructuring",
    score: 35,
    thesis: "61.7% ownership in Supernet Technology (STL); enterprise tech and connectivity integration. Market cap below its STL stake value; returning to profit.",
    risks: ["96% free float — sponsors have no skin in the game", "Extreme P/E (~94x)", "Cash needed for STL right issue"],
    valuationMetric: "SOTP — value the STL stake, then apply the holding discount",
    entryIdea: "Avoid / wait & watch. Supernet asset is positive, but parent holding structure is weak.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "pass", "No ICR flag in the system notes."),
      kill("Operating cash flow", "pass", "Returning to profit; no multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "fail", "96% free float — above the 90% reject line. No sponsor skin in the game."),
      kill("Market-cap sanity", "pass", "Market cap below STL stake value is the bull case, not a red flag."),
    ],
  },
  {
    symbol: "KEL", name: "K-Electric", sector: "Power Generation & Distribution", group: "penny",
    sleeve: "satellite", verdict: "Avoid", classification: "Asset Gem / Structural Trap",
    score: 30,
    thesis: "Vertically integrated power utility monopoly in Karachi; approved NEPRA multi-year investment tariff; Shariah; returning to profit.",
    risks: ["27.6B shares (market-cap math cap)", "Rs 267B debt", "Failed Shanghai Electric acquisition", "Chronic circular debt", "Lawsuits", "Zero dividend", "9% free float"],
    valuationMetric: "EV / EBITDA — but the structure, not the multiple, is the problem",
    entryIdea: "Trap for retail. Avoid long-term holding until ownership litigation is legally resolved.",
    killSwitch: [
      kill("Auditor opinion", "watch", "Ownership litigation and contingencies dominate the notes."),
      kill("Interest coverage / debt", "fail", "Rs 267B debt — ICR is the binding constraint."),
      kill("Operating cash flow", "pass", "Returning to profit; no multi-year negative OCF flag in the system notes."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "fail", "9% free float — below the 15% reject line. Liquidity trap."),
      kill("Market-cap sanity", "fail", "27.6B shares caps the upside math — a Rs 10 target is mathematically absurd."),
    ],
  },
  {
    symbol: "WAVES", name: "Waves Corporation", sector: "Consumer Goods / Holding", group: "penny",
    sleeve: "satellite", verdict: "Avoid", classification: "Debt Trap",
    score: 15,
    thesis: "175-year brand legacy in refrigerators / appliances; valuable real estate development assets.",
    risks: ["Debt 3x market cap", "Negative operating cash flow", "70% retail float"],
    valuationMetric: "EV / EBITDA is meaningless under this debt load — the balance sheet is the verdict",
    entryIdea: "Avoid. Crushing debt load negates operational brand value.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "fail", "Debt 3x market cap — cannot service debt from operations."),
      kill("Operating cash flow", "fail", "Negative operating cash flow."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "70% float is inside the band — but it is retail float, not sponsor skin."),
      kill("Market-cap sanity", "fail", "Debt exceeds market cap 3x — the equity math does not work."),
    ],
  },
  {
    symbol: "WAVESAPP", name: "Waves Home Appliances", sector: "Consumer Electronics", group: "penny",
    sleeve: "satellite", verdict: "Avoid", classification: "Dilution Trap",
    score: 12,
    thesis: "Operational manufacturing arm; benefits from summer seasonality and lower interest rate cycles.",
    risks: ["Rs 7.1B debt vs Rs 1 crore cash", "56% right issue used to repay parent loan", "Non-Shariah"],
    valuationMetric: "Do not value on P/E — value the debt first",
    entryIdea: "Avoid. Severe debt service and equity dilution eliminate upside.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "fail", "Rs 7.1B debt vs Rs 1 crore cash."),
      kill("Operating cash flow", "watch", "Seasonal manufacturing cash flow — verify against the debt load."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "fail", "56% right issue to repay a parent loan is dilution, not growth capital."),
    ],
  },
  {
    symbol: "UNITY", name: "Unity Foods", sector: "Food & Personal Care", group: "penny",
    sleeve: "satellite", verdict: "Strict Avoid", classification: "Active Governance Fraud",
    score: 5,
    thesis: "Established consumer staples (Sunridge Flour, Dastak Oil); high-volume national distribution network.",
    risks: ["FIA FIR filed", "Rs 44B accounting discrepancy", "Misappropriation of right issue proceeds", "CEO / CFO resigned", "Wilmar $150M write-off"],
    valuationMetric: "No valuation applies — governance failure overrides every multiple",
    entryIdea: "Strict avoid / exit. Do not touch regardless of price until clean forensic audit.",
    killSwitch: [
      kill("Auditor opinion", "fail", "Active criminal investigation — FIA FIR, Rs 44B accounting gap."),
      kill("Interest coverage / debt", "pass", "Debt is not the binding issue — governance is."),
      kill("Operating cash flow", "fail", "Right issue proceeds misappropriated — cash flow cannot be trusted."),
      kill("Earnings quality", "fail", "Rs 44B accounting discrepancy — earnings are unverifiable."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "fail", "Any price is wrong until a clean forensic audit exists."),
    ],
  },
  {
    symbol: "ASC", name: "Al Shaheer Corporation", sector: "Food & Personal Care", group: "penny",
    sleeve: "satellite", verdict: "Strict Avoid", classification: "Capital Destruction Trap",
    score: 8,
    thesis: "Meat One retail brand; commercial meat export infrastructure; institutional supplier to fast-food chains.",
    risks: ["Burned Rs 39 crore operational cost to make Rs 19 crore revenue", "97% free float via endless rights", "Blocked suspicious takeover", "Non-Shariah despite halal meat"],
    valuationMetric: "No valuation applies — the business destroys capital",
    entryIdea: "Strict avoid. Pure speculative instrument with chronic cash burn.",
    analystNote:
      "AKD Sell on Strength 7.80 → 7.10 (stop 8.10) in BOTH the 27 Nov and 2 Dec 2026 Technical Dailies (closes 7.78 / 7.64) — the only app ticker in either day's call lists on 2 Dec. Consistent with Strict Avoid — noted, not a new verdict.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "fail", "Chronic cash burn — the model cannot service capital."),
      kill("Operating cash flow", "fail", "Spent Rs 39 crore to make Rs 19 crore."),
      kill("Earnings quality", "fail", "Revenue exists, profit does not — the economics are broken."),
      kill("Free float 15-90%", "fail", "97% free float — above the 90% reject line."),
      kill("Market-cap sanity", "pass", "No market-cap math flag in the system notes."),
    ],
  },
  {
    symbol: "FNEL", name: "First National Equities", sector: "Financial Services / Brokerage", group: "penny",
    sleeve: "satellite", verdict: "Strict Avoid", classification: "Speculative Shell",
    score: 10,
    thesis: "Restored broker licence under trading-only category.",
    risks: ["Only 6 full-time employees", "Non-Shariah", "Balance sheet distorted by real estate revaluations", "Zero dividends"],
    valuationMetric: "No valuation applies — no operating business to value",
    entryIdea: "Strict avoid. Pure speculative gambling vehicle with no fundamental investment thesis.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "pass", "Debt is not the binding issue — there is no business."),
      kill("Operating cash flow", "fail", "No operating business generating cash — 6 employees."),
      kill("Earnings quality", "fail", "Balance sheet distorted by real estate revaluations."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "fail", "A shell with revaluation gains is not a business."),
    ],
  },
  {
    symbol: "WTL", name: "WorldCall Telecom", sector: "Technology & Communication", group: "penny",
    sleeve: "satellite", verdict: "Strict Avoid", classification: "Retail Churn Trap",
    score: 12,
    thesis: "Fibre-optic network assets; dark fibre infrastructure.",
    risks: ["Legacy business model obsolete", "Rs 5.35B debt", "5 billion issued shares (Rs 10 price target is mathematically absurd)"],
    valuationMetric: "No valuation applies — the share count breaks the math",
    entryIdea: "Strict avoid. Broker commission engine driven by unsubstantiated retail rumours.",
    killSwitch: [
      kill("Auditor opinion", "pass", "No adverse opinion noted in the system notes."),
      kill("Interest coverage / debt", "fail", "Rs 5.35B debt on an obsolete business model."),
      kill("Operating cash flow", "fail", "Obsolete core — no cash-generating business left."),
      kill("Earnings quality", "pass", "No one-off-driven earnings flag in the system notes."),
      kill("Free float 15-90%", "pass", "No extreme float flag in the system notes."),
      kill("Market-cap sanity", "fail", "5B shares — a Rs 10 target implies an absurd market cap."),
    ],
  },
];

export const BLUE_CHIPS = TICKERS.filter((t) => t.group === "blue-chip");
export const PENNY_VAULT = TICKERS.filter((t) => t.group === "penny");

export function getTicker(symbol: string): Ticker | undefined {
  return TICKERS.find((t) => t.symbol === symbol.toUpperCase());
}

export function killSwitchFailed(t: Ticker): KillCheck[] {
  return t.killSwitch.filter((k) => k.status === "fail");
}

export function killSwitchPassed(t: Ticker): boolean {
  return killSwitchFailed(t).length === 0;
}
