"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function CompoundPage() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [monthly, setMonthly] = useState("");
  const [result, setResult] = useState<null | { final: number; contributed: number; gain: number }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    const m = parseFloat(monthly) || 0;
    if (!r || !n) return;
    const final = +(p * Math.pow(1 + r, n) + m * (Math.pow(1 + r, n) - 1) / r).toFixed(2);
    const contributed = +(p + m * n).toFixed(2);
    const gain = +(final - contributed).toFixed(2);
    setResult({ final, contributed, gain });
    setLoading(true); setAi("");
    const comment = await getAIComment("compound interest calculator", { initialInvestment: p, monthlyContribution: m, annualRatePct: rate, years, finalValue: final, totalGain: gain });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="Compound Interest Calculator" emoji="📈" cat="finance" desc="See how your money grows with compound interest over time.">
      <label>Initial Investment ($)<input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} placeholder="e.g. 5000" /></label>
      <label>Monthly Contribution ($)<input type="number" value={monthly} onChange={e => setMonthly(e.target.value)} placeholder="e.g. 200 (optional)" /></label>
      <label>Annual Interest Rate (%)<input type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="e.g. 7" /></label>
      <label>Years<input type="number" value={years} onChange={e => setYears(e.target.value)} placeholder="e.g. 20" /></label>
      <button onClick={calculate}>Calculate Growth</button>
      {result && (
        <div className="result-block">
          <div className="result-main">${result.final.toLocaleString()} <span className="result-unit">final value</span></div>
          <div className="result-row"><span className="result-row-label">Total contributed</span><span className="result-row-value">${result.contributed.toLocaleString()}</span></div>
          <div className="result-row"><span className="result-row-label">Interest earned</span><span className="result-row-value">${result.gain.toLocaleString()}</span></div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
