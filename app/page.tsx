"use client";

import { useState } from "react";

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function calculateSIP(monthlyAmount: number, annualRate: number, years: number) {
  const n = years * 12;
  const r = annualRate / 12 / 100;
  const totalInvested = monthlyAmount * n;

  let futureValue: number;
  if (r === 0) {
    futureValue = totalInvested;
  } else {
    futureValue = monthlyAmount * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
  }

  const estimatedReturns = futureValue - totalInvested;
  return { futureValue, totalInvested, estimatedReturns };
}

export default function Home() {
  const [sipAmount, setSipAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<ReturnType<typeof calculateSIP> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!sipAmount || Number(sipAmount) <= 0) errs.sipAmount = "Enter a valid monthly SIP amount";
    if (!rate || Number(rate) <= 0 || Number(rate) > 100) errs.rate = "Enter a rate between 0.1 and 100";
    if (!years || Number(years) <= 0 || Number(years) > 50) errs.years = "Enter duration between 1 and 50 years";
    return errs;
  }

  function handleCalculate() {
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setResult(calculateSIP(Number(sipAmount), Number(rate), Number(years)));
  }

  function handleReset() {
    setSipAmount("");
    setRate("");
    setYears("");
    setResult(null);
    setErrors({});
  }

  const returnsPercent =
    result && result.totalInvested > 0
      ? ((result.estimatedReturns / result.totalInvested) * 100).toFixed(1)
      : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">SIP Returns Calculator</h1>
          <p className="text-indigo-600">Systematic Investment Plan</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Monthly SIP Amount (₹)
              </label>
              <input
                type="number"
                min="1"
                value={sipAmount}
                onChange={(e) => setSipAmount(e.target.value)}
                placeholder="e.g. 5000"
                className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                  errors.sipAmount ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.sipAmount && (
                <p className="text-red-500 text-xs mt-1">{errors.sipAmount}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Expected Rate of Return (% per annum)
              </label>
              <input
                type="number"
                min="0.1"
                max="100"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                placeholder="e.g. 12"
                className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                  errors.rate ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.rate && (
                <p className="text-red-500 text-xs mt-1">{errors.rate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Duration (Years)
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                placeholder="e.g. 10"
                className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                  errors.years ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.years && (
                <p className="text-red-500 text-xs mt-1">{errors.years}</p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleCalculate}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Calculate
              </button>
              {result && (
                <button
                  onClick={handleReset}
                  className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {result && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Results</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-600 text-sm">Total Amount Invested</span>
                  <span className="font-semibold text-gray-900">{formatINR(result.totalInvested)}</span>
                </div>
                <div className="flex justify-between items-center py-3 px-4 bg-green-50 rounded-lg">
                  <span className="text-green-700 text-sm">Estimated Returns</span>
                  <span className="font-semibold text-green-700">
                    {formatINR(result.estimatedReturns)}
                    {returnsPercent && (
                      <span className="text-xs font-normal ml-1">({returnsPercent}%)</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center py-4 px-4 bg-indigo-600 rounded-xl">
                  <span className="text-indigo-100 font-medium">Total Corpus Value</span>
                  <span className="text-white text-xl font-bold">{formatINR(result.futureValue)}</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4 text-center">
                * Calculations are indicative. Actual returns may vary based on market conditions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
