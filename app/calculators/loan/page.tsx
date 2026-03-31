"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function LoanPage() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<null | { monthly: number; total: number; interest: number }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const p = parseFloat(principal), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12;
    if (!p || !r || !n) return;
    const monthly = +(p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)).toFixed(2);
    const total = +(monthly * n).toFixed(2);
    const interest = +(total - p).toFixed(2);
    setResult({ monthly, total, interest });
    setLoading(true); setAi("");
    const comment = await getAIComment("loan calculator", { principalUSD: p, annualRatePct: rate, years, monthlyPayment: monthly, totalInterest: interest });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="Loan Calculator" emoji="🏦" cat="finance" desc="Monthly payment and total interest for any loan.">
      <label>Loan Amount ($)<input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} placeholder="e.g. 20000" /></label>
      <label>Annual Interest Rate (%)<input type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="e.g. 5.5" /></label>
      <label>Loan Term (years)<input type="number" value={years} onChange={e => setYears(e.target.value)} placeholder="e.g. 5" /></label>
      <button onClick={calculate}>Calculate</button>
      {result && (
        <div className="result-block">
          <div className="result-main">${result.monthly.toLocaleString()} <span className="result-unit">/ month</span></div>
          <div className="result-row"><span className="result-row-label">Total repayment</span><span className="result-row-value">${result.total.toLocaleString()}</span></div>
          <div className="result-row"><span className="result-row-label">Total interest paid</span><span className="result-row-value">${result.interest.toLocaleString()}</span></div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
