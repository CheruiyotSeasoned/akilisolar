"use client";

import { useMemo, useState } from "react";
import { financing } from "@/lib/content";

// Formatted with an explicit "KES" prefix rather than Intl currency style: the
// currency display varies between Node and browser ICU ("Ksh" vs "KES"), which
// would produce a hydration mismatch.
const amount = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

const kes = (value: number) => `KES ${amount.format(value)}`;

const TERMS = [
  { id: "day", label: "day", perYear: 365, noun: "day" },
  { id: "week", label: "week", perYear: 52, noun: "week" },
  { id: "month", label: "month", perYear: 12, noun: "month" },
] as const;

type TermId = (typeof TERMS)[number]["id"];

/** Standard amortising payment: P·r / (1 − (1+r)^−n). */
function installment(principal: number, periodRate: number, periods: number) {
  if (periods <= 0) return 0;
  if (periodRate === 0) return principal / periods;
  return (principal * periodRate) / (1 - Math.pow(1 + periodRate, -periods));
}

const MAX_ROWS = 240;

export default function LoanCalculator() {
  const [principal, setPrincipal] = useState(financing.defaultPrincipal);
  const [rate, setRate] = useState(financing.rate);
  const [months, setMonths] = useState(financing.defaultMonths);
  const [term, setTerm] = useState<TermId>("month");
  const [showSchedule, setShowSchedule] = useState(false);

  const active = TERMS.find((t) => t.id === term) ?? TERMS[2];

  const { payment, periods, total, interest, schedule } = useMemo(() => {
    const n = Math.max(1, Math.round((months / 12) * active.perYear));
    const r = rate / 100 / active.perYear;
    const pay = installment(principal, r, n);

    const rows: {
      i: number;
      interest: number;
      principal: number;
      balance: number;
    }[] = [];
    let balance = principal;
    for (let i = 1; i <= n; i++) {
      const int = balance * r;
      const prin = Math.min(pay - int, balance);
      balance = Math.max(0, balance - prin);
      if (rows.length < MAX_ROWS) {
        rows.push({ i, interest: int, principal: prin, balance });
      }
    }

    const t = pay * n;
    return {
      payment: pay,
      periods: n,
      total: t,
      interest: t - principal,
      schedule: rows,
    };
  }, [principal, rate, months, active]);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Controls */}
      <div className="rounded-card bg-white p-8 ring-1 ring-forest-800/5 sm:p-10">
        <h3 className="text-xl font-bold tracking-tight text-ink">
          Advanced Loan Calculator
        </h3>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="principal"
              className="mb-2 block text-sm font-semibold text-ink"
            >
              Principal (KES)
            </label>
            <input
              id="principal"
              type="number"
              min={50_000}
              max={20_000_000}
              step={10_000}
              value={principal}
              onChange={(e) =>
                setPrincipal(Math.max(0, Number(e.target.value) || 0))
              }
              className="w-full rounded-2xl border border-forest-800/12 bg-white px-4 py-3 text-sm font-semibold text-ink focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="rate"
              className="mb-2 block text-sm font-semibold text-ink"
            >
              Annual Rate (%)
            </label>
            <div className="relative">
              <input
                id="rate"
                type="number"
                min={0}
                max={40}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-2xl border border-forest-800/12 bg-white px-4 py-3 pr-10 text-sm font-semibold text-ink focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-forest-800/40">
                %
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-baseline justify-between">
            <label htmlFor="balance" className="text-sm font-semibold text-ink">
              Adjust Balance
            </label>
            <span className="display text-xl text-brand-600">
              KES {whole.format(principal)}
            </span>
          </div>
          <input
            id="balance"
            type="range"
            min={50_000}
            max={5_000_000}
            step={10_000}
            value={Math.min(principal, 5_000_000)}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="mt-4 w-full accent-brand-500"
          />
          <div className="mt-1.5 flex justify-between text-xs text-forest-800/45">
            <span>KES 50,000</span>
            <span>KES 5,000,000</span>
          </div>
        </div>

        <div className="mt-8">
          <span className="mb-3 block text-sm font-semibold text-ink">
            Payment Term
          </span>
          <div
            role="radiogroup"
            aria-label="Payment term"
            className="inline-flex rounded-full bg-mint-100 p-1"
          >
            {TERMS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={term === t.id}
                onClick={() => setTerm(t.id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors ${
                  term === t.id
                    ? "bg-forest-800 text-white"
                    : "text-forest-800/60 hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-baseline justify-between">
            <label htmlFor="months" className="text-sm font-semibold text-ink">
              Duration (Months)
            </label>
            <span className="display text-xl text-brand-600">
              {months} Months
            </span>
          </div>
          <input
            id="months"
            type="range"
            min={financing.minMonths}
            max={financing.maxMonths}
            step={1}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="mt-4 w-full accent-brand-500"
          />
          <div className="mt-1.5 flex justify-between text-xs text-forest-800/45">
            <span>{financing.minMonths} months</span>
            <span>{financing.maxMonths} months</span>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="flex flex-col rounded-card bg-forest-800 p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime-accent">
          Calculated Installment Plan
        </p>
        <p className="display mt-4 text-4xl text-white sm:text-[2.75rem]">
          {kes(payment)}
        </p>
        <p className="mt-2 text-sm text-white/55">per {active.noun}</p>

        <dl className="mt-9 space-y-4 border-t border-white/12 pt-7">
          <div className="flex items-center justify-between">
            <dt className="text-sm text-white/60">Payments</dt>
            <dd className="text-sm font-semibold text-white">
              {whole.format(periods)} × {active.noun}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-sm text-white/60">Interest rate</dt>
            <dd className="text-sm font-semibold text-white">{rate}% p.a.</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-sm text-white/60">Total interest</dt>
            <dd className="text-sm font-semibold text-white">{kes(interest)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-sm text-white/60">Total repayable</dt>
            <dd className="text-sm font-semibold text-lime-accent">
              {kes(total)}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => setShowSchedule((v) => !v)}
            aria-expanded={showSchedule}
            className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/15"
          >
            {showSchedule ? "Hide Schedule" : "Inspect Schedule"}
          </button>
          <a
            href="#apply"
            className="rounded-full bg-lime-accent px-5 py-3 text-center text-sm font-semibold text-forest-900 transition-colors hover:bg-white"
          >
            Skip to Apply
          </a>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-white/40">
          Indicative only. Final terms are set by KCB on approval.
        </p>
      </div>

      {/* Amortisation schedule */}
      {showSchedule && (
        <div className="rounded-card bg-white p-6 ring-1 ring-forest-800/5 sm:p-8 lg:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h4 className="text-lg font-bold tracking-tight text-ink">
              Repayment Schedule
            </h4>
            <p className="text-xs text-forest-800/50">
              {periods > MAX_ROWS
                ? `Showing the first ${MAX_ROWS} of ${whole.format(periods)} payments`
                : `${whole.format(periods)} payments`}
            </p>
          </div>

          <div className="mt-5 max-h-96 overflow-auto rounded-2xl ring-1 ring-forest-800/8">
            <table className="w-full min-w-125 border-collapse text-sm">
              <thead className="sticky top-0 bg-mint-200 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-forest-800">#</th>
                  <th className="px-4 py-3 font-semibold text-forest-800">
                    Payment
                  </th>
                  <th className="px-4 py-3 font-semibold text-forest-800">
                    Interest
                  </th>
                  <th className="px-4 py-3 font-semibold text-forest-800">
                    Principal
                  </th>
                  <th className="px-4 py-3 font-semibold text-forest-800">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr
                    key={row.i}
                    className="border-t border-forest-800/8 odd:bg-mint-50"
                  >
                    <td className="px-4 py-2.5 text-forest-800/55">{row.i}</td>
                    <td className="px-4 py-2.5 font-medium text-ink">
                      {amount.format(payment)}
                    </td>
                    <td className="px-4 py-2.5 text-forest-800/70">
                      {amount.format(row.interest)}
                    </td>
                    <td className="px-4 py-2.5 text-forest-800/70">
                      {amount.format(row.principal)}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-brand-700">
                      {amount.format(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
