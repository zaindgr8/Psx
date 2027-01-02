"use client";

import { RequireAuth } from "./SiteShell";
import { Section } from "./shared";

import { AlertTriangle } from "lucide-react";
import { TICKERS } from "@/data/tickers";
import {
  FIPI_CUMULATIVE,
  FIPI_CUMULATIVE_27NOV,
  FIPI_DAILY,
  FIPI_DEBT_WARNING,
  MARKET_TOTALS,
  NDM_FLAGS,
  TAPE_NOTES,
  UIN,
  UIN_KSEALERT_2DEC,
  UIN_KSEALERT_3DEC,
  UIN_KSEALERT_4DEC,
  UIN_KSEALERT_7DEC,
  UIN_KSEALERT_11DEC,
  UIN_KSEALERT_14DEC,
  UIN_KSEALERT_15DEC,
  UIN_KSEALERT_16DEC,
  UIN_KSEALERT_17DEC,
  UIN_KSEALERT_18DEC,
  UIN_KSEALERT_21DEC,
  UIN_KSEALERT_22DEC,
  UIN_KSEALERT_23DEC,
  UIN_KSEALERT_1JAN,
  uinLatest,
} from "@/data/tape";
import { VerdictPill } from "./shared";

export function TapeSection() {
  return (
    <div>
      <div className="rounded-2xl border border-red-300 bg-red-50 p-4">
        <p className="flex items-center gap-2 font-medium text-red-900">
          <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
          High UIN % alone is not a buy
        </p>
        <p className="mt-1 text-sm text-red-800">
          On 1 Dec 2026, WAVES settled 98%, PACE 91%, WAVESAPP 92%, UNITY 77%, FNEL 81% — all Avoid / Strict Avoid.
          On 27 Nov, UNITY settled 89.76% — still Strict Avoid. The quadrant needs price direction, which the NCCPL files
          do not carry. High settlement + price up = accumulation; high settlement + price down = distribution. The UIN
          file is half the quadrant. Judge the 3–4 day moving average (MA4), not one day.
        </p>
      </div>

      <h4 className="mt-5 font-medium">Market totals — 33 trading days, 13 Nov–30 Dec 2026</h4>
      <p className="text-xs text-zinc-500">
        Sums of all symbol rows (478–491 per file) in each NCCPL UIN file (via BMA Research). 30 Nov totals corrected vs the earlier
        2-day file: 660.9M shares / PKR 43.06B / 59.8% settled by volume — the old 635.1M / 62.2% excluded FLYNG and IMS.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Date</th>
              <th className="py-2 pr-2">Traded</th>
              <th className="py-2 pr-2">Settled (vol)</th>
              <th className="py-2 pr-2">Settled (val)</th>
              <th className="py-2">NDM deals</th>
            </tr>
          </thead>
          <tbody>
            {MARKET_TOTALS.map((d) => (
              <tr key={d.date} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{d.date}</td>
                <td className="py-1.5 pr-2">{d.tradeVolumeShares} · {d.tradeValue}</td>
                <td className="py-1.5 pr-2 font-semibold">{d.settledVolumePct}%</td>
                <td className="py-1.5 pr-2">{d.settledValuePct}%</td>
                <td className="py-1.5">
                  {d.ndmDeals == null ? "— (no file)" : `${d.ndmDeals} deals · ${d.ndmVolume} · ${d.ndmValue}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">Per-stock UIN % — 30 Dec and the 3–4 day moving average</h4>
      <p className="text-xs text-zinc-500">
        UIN % (volume) from the NCCPL daily files, 13 Nov–30 Dec 2026. MA4 = mean over 24 Dec, 28 Dec, 29 Dec, 30 Dec;
        MA3 = mean over 28 Dec, 29 Dec, 30 Dec. Highest MA4: ANL 95.2, ATLH 92.5, GGGL 89.5. Lowest MA4: HUMNL 47.2.
        Gate watch (official MA4 to 30 Dec): MARI 76.0 is a NEW pass (was 63.5 on 24 Dec) and PIBTL 71.0 passes; SYS 60.8 has fallen below the 65% gate (32% print on 28 Dec); LUCK 65.8 is a marginal pass; MEBL 75.5, FFC 74.0, HUBC 69.0 pass; OGDC 60.2, SAZEW 61.0, PSO 61.5, NML 63.0 stay below.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">30 Dec UIN</th>
              <th className="py-2 pr-2">MA4</th>
              <th className="py-2 pr-2">MA3</th>
              <th className="py-2 pr-2">Window mean</th>
              <th className="py-2 pr-2">Chg vs 13 Nov</th>
              <th className="py-2">System verdict</th>
            </tr>
          </thead>
          <tbody>
            {TICKERS.map((t) => {
              const u = UIN[t.symbol];
              return (
                <tr key={t.symbol} className="border-b border-stone-100">
                  <td className="py-1.5 pr-2 font-semibold">{t.symbol}</td>
                  <td className="py-1.5 pr-2">{uinLatest(t.symbol)}%</td>
                  <td className="py-1.5 pr-2">
                    <span className="mr-2 inline-block h-1.5 w-16 overflow-hidden rounded-sm bg-stone-200 align-middle">
                      <span
                        className={`block h-full rounded-sm ${u.ma4 >= 65 ? "bg-emerald-600" : "bg-amber-500"}`}
                        style={{ width: `${u.ma4}%` }}
                      />
                    </span>
                    {u.ma4}%
                  </td>
                  <td className="py-1.5 pr-2">{u.ma3}%</td>
                  <td className="py-1.5 pr-2">{u.windowMean}%</td>
                  <td className={`py-1.5 pr-2 font-semibold ${u.chg >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                    {u.chg >= 0 ? "+" : ""}{u.chg}pp
                  </td>
                  <td className="py-1.5">
                    <VerdictPill verdict={t.verdict} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 2 Dec 2026 UIN % (top-30-by-value only)</h4>
      <p className="text-xs text-zinc-500">
        KseAlert covers these 9 tickers on 2 Dec 2026 and publishes no market total for that day. EFERT is not one of
        the app&apos;s 39 tickers; it is shown because KseAlert covers it.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 2 Dec UIN %</th>
              <th className="py-2">NCCPL 2 Dec UIN % (volume)</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_2DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN[k.symbol] ? `${UIN[k.symbol].series[13]}%` : "— (not in the 30)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 3 Dec 2026 UIN % (top-30-by-value only)</h4>
      <p className="text-xs text-zinc-500">
        The 3 Dec NCCPL file has now landed, and KseAlert matched it within 0.5pp on all 10 shared tickers. Notable
        moves vs 2 Dec: HUBC 74.16 → 89.26, MEBL 63.95 → 79.40, MARI 63.40 → 43.78. EFERT is not one of the app&apos;s
        39 tickers; it is shown because KseAlert covers it.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 3 Dec UIN %</th>
              <th className="py-2">NCCPL 3 Dec UIN % (volume)</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_3DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN[k.symbol] ? `${UIN[k.symbol].series[14]}%` : "— (not in the 30)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 4 Dec 2026 UIN % (top-30-by-value only)</h4>
      <p className="text-xs text-zinc-500">
        The 4 Dec NCCPL file has now landed, and KseAlert matched it within 0.5pp on all 11 shared tickers.
        Notable moves vs 3 Dec: MARI 43.78 → 75.22, SYS 52.93 → 69.28, HUBC 89.26 → 71.45, PSO 64.22 → 54.87.
        EFERT is not one of the app&apos;s 39 tickers; it is shown because KseAlert covers it.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 4 Dec UIN %</th>
              <th className="py-2">NCCPL 4 Dec UIN % (volume)</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_4DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN[k.symbol] ? `${UIN[k.symbol].series[15]}%` : "— (not in the 30)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 7 Dec 2026 UIN % (top-30-by-value only)</h4>
      <p className="text-xs text-zinc-500">
        The 7 Dec NCCPL file has now landed, and KseAlert matched it within 0.5pp on all 10 shared tickers.
        Notable moves vs 4 Dec: SYS 69.28 → 77.68, MARI 75.22 → 66.46, HUBC 71.45 → 63.39, PSO 54.87 → 59.98.
        KEL is Strict Avoid — high delivery, not a buy.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 7 Dec UIN %</th>
              <th className="py-2">NCCPL 7 Dec UIN % (volume)</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_7DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN[k.symbol] ? `${UIN[k.symbol].series[16]}%` : "— (not in the 30)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <h4 className="mt-5 font-medium">KseAlert — 11 Dec 2026 UIN % (top-30-by-value only, provisional)</h4>
      <p className="text-xs text-zinc-500">
        No 11 Dec NCCPL file in the Drive folder yet — KseAlert matched NCCPL within 0.5pp on 2, 3, 8, 9 and 10 Dec,
        so this is the next-day read until the file lands. Provisional MA4 (8–10 Dec NCCPL + 11 Dec KseAlert):
        OGDC 66.8 back above the 65% gate, LUCK 63.8 back below it. EFERT is not one of the app&apos;s 39 tickers.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 11 Dec UIN %</th>
              <th className="py-2">NCCPL 10 Dec UIN % (volume)</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_11DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN[k.symbol] ? `${UIN[k.symbol].series[19]}%` : "— (not in the 30)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 14 Dec 2026 UIN % (top-30-by-value only, provisional)</h4>
      <p className="text-xs text-zinc-500">
        No 11 or 14 Dec NCCPL file in the Drive folder yet — KseAlert matched NCCPL within 0.5pp on 2, 3, 8, 9 and 10 Dec,
        so this is the next-day read until the files land. Provisional MA4 (9–10 Dec NCCPL + 11, 14 Dec KseAlert):
        OGDC 66.0 stays above the 65% gate, LUCK 65.6 back above it after 63.8, PSO 52.4.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 14 Dec UIN %</th>
              <th className="py-2">KseAlert 11 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_14DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_11DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 11 Dec print)"}{UIN_KSEALERT_11DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 15 Dec 2026 UIN % (top-30-by-value only, provisional)</h4>
      <p className="text-xs text-zinc-500">
        No 11, 14 or 15 Dec NCCPL file in the Drive folder yet — KseAlert matched NCCPL within 0.5pp on 2, 3, 8, 9 and 10 Dec,
        so this is the next-day read until the files land. Only FFC and HUBC of the system names printed in the top 30
        (plus CNERGY and KEL). Provisional MA4 (10 Dec NCCPL + 11, 14, 15 Dec KseAlert): FFC 68.8, HUBC 72.8 — both stay
        above the 65% gate provisionally.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 15 Dec UIN %</th>
              <th className="py-2">KseAlert 14 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_15DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_14DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 14 Dec print)"}{UIN_KSEALERT_14DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 16 Dec 2026 UIN % (top-30-by-value only, provisional)</h4>
      <p className="text-xs text-zinc-500">
        No 11, 14, 15 or 16 Dec NCCPL file in the Drive folder yet — KseAlert matched NCCPL within 0.5pp on 2, 3, 8, 9 and 10 Dec,
        so this is the next-day read until the files land. Provisional MA4 (11, 14, 15, 16 Dec KseAlert) only where all
        four prints exist: FFC 72.7, HUBC 66.0 — both stay above the 65% gate provisionally, HUBC narrowing.
        KEL is Strict Avoid — high or low delivery alone is not a buy.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 16 Dec UIN %</th>
              <th className="py-2">KseAlert 15 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_16DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_15DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 15 Dec print)"}{UIN_KSEALERT_15DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 17 Dec 2026 UIN % (top-30-by-value only, verification record)</h4>
      <p className="text-xs text-zinc-500">
        The official NCCPL files for 11, 14, 15, 16 and 17 Dec landed in Drive on 18 Dec, ending the provisional era.
        KseAlert&apos;s 11/14/15/16 Dec provisional tables and this 17 Dec table all match NCCPL within 0.5pp — nine verified
        days. Official MA4 (14–17 Dec NCCPL): MARI 59.5 below the 65% gate; OGDC 69.0, SYS 68.8, LUCK 67.0, SAZEW 66.5,
        HUBC 66.2, FFC 73.0, MEBL 77.8 pass; PSO 47.8 stays below.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 17 Dec UIN %</th>
              <th className="py-2">KseAlert 16 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_17DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_16DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 16 Dec print)"}{UIN_KSEALERT_16DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 18 Dec 2026 UIN % (top-30-by-value only, verification record)</h4>
      <p className="text-xs text-zinc-500">
        The official NCCPL 18 Dec file landed in Drive on 19 Dec; KseAlert&apos;s 18 Dec table matches it within 0.5pp on every
        shared ticker and its market line (57.9% of 397.14M shares, 93.0% of PKR 68.12B) matches exactly — ten verified
        days. Official MA4 (15–18 Dec NCCPL): LUCK 63.5, HUBC 64.0, SAZEW 62.5, PIBTL 60.5 below the 65% gate; SYS 65.2
        marginal pass; OGDC 66.2, FFC 74.5, MEBL 78.8 pass; MARI 58.5 stays below.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 18 Dec UIN %</th>
              <th className="py-2">KseAlert 17 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_18DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_17DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 17 Dec print)"}{UIN_KSEALERT_17DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 21 Dec 2026 UIN % (top-30-by-value only, verification record)</h4>
      <p className="text-xs text-zinc-500">
        The official NCCPL 21 Dec file landed in Drive on 22 Dec evening; KseAlert matches it within 0.5pp — eleven
        verified days. Market settlement 58.5% by volume (237.81M of 406.25M shares), 92.0% by value
        (PKR 62.32B of 67.73B, incl. government securities). Official MA4 to 22 Dec is in the 22 Dec section below.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 21 Dec UIN %</th>
              <th className="py-2">KseAlert 18 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_21DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_18DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 18 Dec print)"}{UIN_KSEALERT_18DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">KseAlert — 22 Dec 2026 UIN % (top-30-by-value only, verification record)</h4>
      <p className="text-xs text-zinc-500">
        The official NCCPL 22 Dec file landed in Drive the same evening; KseAlert matches it within 0.5pp — twelve
        verified days. Market settlement 59.2% by volume (223.68M of 377.74M shares), 70.7% by value
        (PKR 18.38B of 26.00B). Official MA4 (17, 18, 21, 22 Dec NCCPL): HUBC 68.2 back above the 65% gate,
        OGDC 64.2 falls below, LUCK 64.0 still below, SYS 65.5 marginal pass, MEBL 79.2, FFC 69.5, MARI 61.5,
        SAZEW 58.5, NML 54.5. No verdict changed on tape alone.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 22 Dec UIN %</th>
              <th className="py-2">KseAlert 21 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_22DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_21DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 21 Dec print)"}{UIN_KSEALERT_21DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <h4 className="mt-5 font-medium">KseAlert — 23 Dec 2026 UIN % (verification record; official NCCPL 23–24 Dec now in series)</h4>
      <p className="text-xs text-zinc-500">
        Official NCCPL 23 and 24 Dec files landed in Drive 24 Dec and are now in the series above (30 trading days). Official MA4 (21–24 Dec): LUCK 68.5 clears the 65% gate, MEBL 77.8, HUBC 69.8, FFC 67.2, SYS 66.2; OGDC 63.5, MARI 63.5, SAZEW 60.8, PSO 53.5 below. The table below is the 23 Dec KseAlert verification record.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 23 Dec UIN %</th>
              <th className="py-2">KseAlert 22 Dec UIN %</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_23DEC.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN_KSEALERT_22DEC.find((x) => x.symbol === k.symbol)?.uinPct ?? "— (no 22 Dec print)"}{UIN_KSEALERT_22DEC.find((x) => x.symbol === k.symbol) ? "%" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <h4 className="mt-5 font-medium">KseAlert — 1 Jan 2027 UIN % (provisional; no NCCPL file in Drive yet)</h4>
      <p className="text-xs text-zinc-500">
        Top-30-by-delivered-value only. Market: 64.3% settled by volume (282.30M of 439.17M shares), 62.1% by value
        (PKR 7.43B of 11.98B), 493 symbols. Provisional MA4 (29/30 Dec official NCCPL + 31 Dec/1 Jan KseAlert): MEBL 76.5,
        FFC 74.3, UBL 71.3, MARI 71.0, OGDC 68.5 back above the 65% gate on proxy prints, HUBC 67.2, ENGROH 66.1 pass;
        PSO 63.5, KEL 63.3, NBP 63.0, LUCK 61.9 still below despite a 70.99 print, PPL 61.7, MLCF 57.6 below; no SYS
        print. Official MA4 stays on 30 Dec NCCPL; no verdict changed on proxy prints.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Ticker</th>
              <th className="py-2 pr-2">KseAlert 1 Jan UIN %</th>
              <th className="py-2">Official 30 Dec UIN % (NCCPL)</th>
            </tr>
          </thead>
          <tbody>
            {UIN_KSEALERT_1JAN.map((k) => (
              <tr key={k.symbol} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{k.symbol}</td>
                <td className="py-1.5 pr-2">{k.uinPct}%</td>
                <td className="py-1.5">{UIN[k.symbol] ? `${UIN[k.symbol].series[UIN[k.symbol].series.length - 1]}%` : "— (not a system ticker)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-medium">FIPI / LIPI — foreign flows, 13 Nov 2026–1 Jan 2027</h4>
      <p className="text-xs text-zinc-500">
        Daily FIPI net (USD mn) from the BMA Capital daily investor-flow tables (NCCPL data) to 2 Dec; 3 Dec from
        KseAlert (+$1,567,977 — FinHisaab +$1.54M); 4 Dec from KseAlert (+$2,310,414 — FinHisaab +$2.27M);
        7 Dec from KseAlert (−$1,585,615 — FinHisaab −$1.56M);
        8 Dec from KseAlert (−$964,961 — FinHisaab −$0.96M); 9 Dec from KseAlert (+$129,547 — FinHisaab +$0.13M); 10 Dec from KseAlert (+$2,312,012 — FinHisaab +$2.28M); 11 Dec from KseAlert (+$70,214 — FinHisaab +$0.07M); 14 Dec from KseAlert (+$366,806 — FinHisaab +$0.36M); 15 Dec from KseAlert (−$1,608,035 — FinHisaab −$1.60M, SmartMoney −$1.61M); 16 Dec from KseAlert (−$218,360 — FinHisaab −$0.22M, SmartMoney −$0.22M); 17 Dec from KseAlert (+$251,527 — FinHisaab +$0.24M, SmartMoney +$0.24M, BMA image +$0.25M); 18 Dec from KseAlert (−$168,907 — FinHisaab −$0.17M, SmartMoney −$0.17M, BMA image −$0.17M); 21 Dec from KseAlert (−$443,980 — FinHisaab −$0.44M, SmartMoney −$0.44M, BMA image −$0.44M); 22 Dec from KseAlert (−$574,178 — FinHisaab −$0.57M, SmartMoney −$0.57M, BMA image −$0.57M); 23 Dec from KseAlert (−$1,321,297 — FinHisaab −$1.31M, BMA image −$1.32M); 24 Dec from KseAlert (+$962,494 — FinHisaab +$0.96M, SmartMoney +$0.96M, BMA image +$0.96M); 28 Dec from FinHisaab (+$0.39M — KseAlert confirms +$396,874, BMA image +$0.40M); 29 Dec from KseAlert (−$48,232 incl. debt — FinHisaab equity-only −$0.03M, BMA image −$0.05M); 30 Dec from KseAlert (−$659,094 — FinHisaab equity-only −$0.65M, BMA image −$0.66M); 31 Dec from KseAlert (+$484,886 — FinHisaab +$0.48M, SmartMoney +$0.48M); 1 Jan from KseAlert (+$803,491 — FinHisaab +$0.80M, SmartMoney still on 31 Dec).
        Positive = net foreign buying that day. Cumulative figures:{" "}
        {FIPI_CUMULATIVE.source}.
      </p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-zinc-500">
              <th className="py-2 pr-2">Date</th>
              <th className="py-2">FIPI net (USD mn)</th>
            </tr>
          </thead>
          <tbody>
            {FIPI_DAILY.map((f) => (
              <tr key={f.date} className="border-b border-stone-100">
                <td className="py-1.5 pr-2 font-semibold">{f.date}</td>
                <td className={`py-1.5 font-semibold ${f.netUsdMn >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                  {f.netUsdMn >= 0 ? "+" : ""}{f.netUsdMn.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 rounded-xl border border-zinc-200 p-3 text-sm">
        <p className="font-semibold">Cumulative FIPI — {FIPI_CUMULATIVE.source}</p>
        <p className="mt-1">
          1 Jan: <span className="font-medium">{FIPI_CUMULATIVE.day1Jan}</span> · 31 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day31Dec}</span> · 30 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day30Dec}</span> · 29 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day29Dec}</span> · 28 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day28Dec}</span> · 24 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day24Dec}</span> · 23 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day23Dec}</span> · 22 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day22Dec}</span> · 21 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day21Dec}</span> · 18 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day18Dec}</span> · 17 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day17Dec}</span> · 16 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day16Dec}</span> · 15 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day15Dec}</span> · 14 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day14Dec}</span> · 11 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day11Dec}</span> · 10 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day10Dec}</span> · 9 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day9Dec}</span> · 8 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day8Dec}</span> · 7 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day7Dec}</span> · 4 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day4Dec}</span> · 3 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day3Dec}</span> · 2 Dec: <span className="font-medium">{FIPI_CUMULATIVE.day2Dec}</span> · 1 Dec: <span className="font-medium">{FIPI_CUMULATIVE.dec1}</span> · 30 Nov:{" "}
          <span className="font-medium">{FIPI_CUMULATIVE.nov30}</span>
        </p>
        <p className="mt-1">
          WTD (28 Dec–1 Jan): <span className="font-medium">{FIPI_CUMULATIVE.wtd7Dec}</span> · MTD (Jan):{" "}
          <span className="font-medium">{FIPI_CUMULATIVE.mtd1To8Dec}</span> · FYTD (1 Jul–1 Jan):{" "}
          <span className="font-medium">{FIPI_CUMULATIVE.fytd1JulTo8Dec}</span>
        </p>
        <p className="mt-1 text-xs text-zinc-600">{FIPI_CUMULATIVE_27NOV.note} Source: {FIPI_CUMULATIVE_27NOV.source} — FIPI CYTD {FIPI_CUMULATIVE_27NOV.cytd}, MTD {FIPI_CUMULATIVE_27NOV.mtdNov}.</p>
      </div>
      <p className="mt-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">{FIPI_DEBT_WARNING}</p>

      <h4 className="mt-5 font-medium">NDM off-market flags</h4>
      <p className="text-xs text-zinc-500">Negotiated deals, not order-book demand. Information, not a buy signal.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {NDM_FLAGS.map((f) => (
          <div key={f.symbol} className="rounded-xl border border-zinc-200 p-3 text-sm">
            <p className="font-semibold">{f.symbol} · {f.date}</p>
            <p>{f.volume} at {f.price} · {f.value}</p>
            <p className="mt-1 text-xs text-zinc-600">{f.note}</p>
          </div>
        ))}
      </div>

      <h4 className="mt-5 font-medium">What the tape teaches</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700">
        {TAPE_NOTES.map((n) => (
          <li key={n.slice(0, 40)}>{n}</li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-zinc-500">
        The system wants a 3–4 day UIN moving average and 10–30 day cumulative FIPI/LIPI flows. The MA4 is now live in
        this build (official NCCPL files to 30 Dec 2026); the daily Drive ingest keeps it current. All figures are labelled with their source and date; nothing here is real-time.
      </p>
    </div>
  );
}

/** /tape — the NCCPL tape tool, gated behind log-in. */
export function TapeRoute() {
  return (
    <RequireAuth target="/tape">
      <Section
        id="tape"
        kicker="Step 2 · Tape"
        title="Tape tool — real NCCPL data"
        sub="UIN settlement from the NCCPL daily files, 13 Nov–30 Dec 2026 (33 trading days), with the 3–4 day moving average, FIPI/LIPI flows to 1 Jan 2027 and provisional KseAlert UIN for 1 Jan (FinHisaab + KseAlert; SmartMoney still on 31 Dec; no 31 Dec or 1 Jan NCCPL file in Drive yet). Daily snapshot, published ~5 PM — not real-time."
      >
        <TapeSection />
      </Section>
    </RequireAuth>
  );
}
