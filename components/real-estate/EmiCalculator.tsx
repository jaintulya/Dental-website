'use client';

import { useMemo, useState } from 'react';
import { formatINR, formatShortINR } from '@/data/real-estate';

interface EmiCalculatorProps {
  propertyPriceInr: number;
  propertyTitle: string;
}

export function EmiCalculator({
  propertyPriceInr,
  propertyTitle,
}: EmiCalculatorProps) {
  const maxLoan = Math.max(Math.round(propertyPriceInr * 0.9), 2_000_000);
  const minLoan = Math.min(2_000_000, Math.round(propertyPriceInr * 0.25));
  const defaultLoan = Math.round((propertyPriceInr * 0.8) / 100_000) * 100_000;

  const [loanAmount, setLoanAmount] = useState<number>(defaultLoan);
  const [interestRate, setInterestRate] = useState<number>(8.65);
  const [tenureYears, setTenureYears] = useState<number>(20);

  const metrics = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (monthlyRate === 0) {
      const emi = loanAmount / months;
      return {
        monthlyEmi: emi,
        totalPayable: loanAmount,
        totalInterest: 0,
        principalPercent: 100,
      };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyEmi = (loanAmount * monthlyRate * factor) / (factor - 1);
    const totalPayable = monthlyEmi * months;
    const totalInterest = totalPayable - loanAmount;
    const principalPercent = Math.round((loanAmount / totalPayable) * 100);
    return {
      monthlyEmi,
      totalPayable,
      totalInterest,
      principalPercent,
    };
  }, [loanAmount, interestRate, tenureYears]);

  const downPayment = Math.max(propertyPriceInr - loanAmount, 0);

  return (
    <section
      aria-labelledby="emi-calculator-heading"
      className="border border-[#D9D9D4] bg-[#F3F3F0] p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-2 border-b border-[#D9D9D4] pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183A2C]">
            Financial Planning Desk
          </p>
          <h2
            id="emi-calculator-heading"
            className="mt-1.5 text-2xl font-normal text-[#111615]"
            style={{ fontFamily: 'var(--font-realty-display), Georgia, serif' }}
          >
            Home Loan EMI Estimator
          </h2>
        </div>
        <p className="text-xs text-[#505957]">
          Indicative schedule for {propertyTitle}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* Loan Amount */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="emi-loan-amount"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#505957]"
              >
                Loan Principal (Up to 90%)
              </label>
              <span className="text-base font-semibold tabular-nums text-[#111615]">
                {formatShortINR(loanAmount)}
              </span>
            </div>
            <input
              id="emi-loan-amount"
              type="range"
              min={minLoan}
              max={maxLoan}
              step={100_000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-[#D9D9D4] accent-[#183A2C]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#505957]">
              <span>{formatShortINR(minLoan)}</span>
              <span>Est. Down Payment: {formatShortINR(downPayment)}</span>
              <span>{formatShortINR(maxLoan)}</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="emi-interest-rate"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#505957]"
              >
                Annual Interest Rate
              </label>
              <span className="text-base font-semibold tabular-nums text-[#111615]">
                {interestRate.toFixed(2)}% p.a.
              </span>
            </div>
            <input
              id="emi-interest-rate"
              type="range"
              min={7.5}
              max={11.5}
              step={0.05}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-[#D9D9D4] accent-[#183A2C]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#505957]">
              <span>7.50%</span>
              <span>SBI / HDFC / ICICI indicative band</span>
              <span>11.50%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="emi-tenure"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#505957]"
              >
                Repayment Tenure
              </label>
              <span className="text-base font-semibold tabular-nums text-[#111615]">
                {tenureYears} Years
              </span>
            </div>
            <input
              id="emi-tenure"
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-[#D9D9D4] accent-[#183A2C]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#505957]">
              <span>5 Years</span>
              <span>{tenureYears * 12} Monthly Installments</span>
              <span>30 Years</span>
            </div>
          </div>
        </div>

        {/* Live Output Ledger */}
        <div className="flex flex-col justify-between border border-[#D9D9D4] bg-[#FFFFFF] p-6 lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#505957]">
              Estimated Monthly EMI
            </p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-[#183A2C]">
              {formatINR(metrics.monthlyEmi)}
            </p>

            {/* Principal vs Interest Ratio Bar */}
            <div className="mt-5">
              <div className="flex h-2 w-full overflow-hidden bg-[#D9D9D4]">
                <div
                  style={{ width: `${metrics.principalPercent}%` }}
                  className="bg-[#183A2C]"
                />
                <div
                  style={{ width: `${100 - metrics.principalPercent}%` }}
                  className="bg-[#111615]/35"
                />
              </div>
              <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#505957]">
                <span>Principal ({metrics.principalPercent}%)</span>
                <span>Interest ({100 - metrics.principalPercent}%)</span>
              </div>
            </div>
          </div>

          <dl className="mt-6 space-y-2.5 border-t border-[#D9D9D4] pt-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-[#505957]">Loan Amount</dt>
              <dd className="font-medium tabular-nums text-[#111615]">
                {formatINR(loanAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#505957]">Total Interest</dt>
              <dd className="font-medium tabular-nums text-[#111615]">
                {formatINR(metrics.totalInterest)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-[#D9D9D4] pt-2.5">
              <dt className="font-semibold text-[#111615]">Total Payable</dt>
              <dd className="font-semibold tabular-nums text-[#111615]">
                {formatINR(metrics.totalPayable)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
