"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function ROIPage() {
  const [invested, setInvested] = useState("");
  const [returned, setReturned] = useState("");
  const [result, setResult] = useState<null | { roi: number; gain: number }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const i = parseFloat(invested), r = parseFloat(returned);
    if (!i || !r) return;
    const gain = +(r - i).toFixed(2);
    const roi = +((gain / i) * 100).toFixed(2);
    setResult({ roi, gain });
    setLoading(true); setAi("");
    const comment = await getAIComment("ROI (Return on Investment) calculator", { amountInvested: i, amountReturned: r, roi: `${roi}%`, netGain: gain });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="ROI Calculator" emoji="💹" cat="finance" desc="Calculate your return on investment as a percentage.">
      <label>Amount Invested ($)<input type="number" value={invested} onChange={e => setInvested(e.target.value)} placeholder="e.g. 10000" /></label>
      <label>Amount Returned ($)<input type="number" value={returned} onChange={e => setReturned(e.target.value)} placeholder="e.g. 13500" /></label>
      <button onClick={calculate}>Calculate ROI</button>
      {result && (
        <div className="result-block">
          <div className="result-main">{result.roi}% <span className="result-unit">ROI</span></div>
          <div className="result-row"><span className="result-row-label">Net gain / loss</span><span className="result-row-value">${result.gain.toLocaleString()}</span></div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
