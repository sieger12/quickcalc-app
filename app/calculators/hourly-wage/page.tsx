"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function HourlyWagePage() {
  const [hourly, setHourly] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [result, setResult] = useState<null | { daily: number; weekly: number; monthly: number; annual: number }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const h = parseFloat(hourly), w = parseFloat(hoursPerWeek);
    if (!h || !w) return;
    const daily = +(h * (w / 5)).toFixed(2);
    const weekly = +(h * w).toFixed(2);
    const monthly = +(weekly * 52 / 12).toFixed(2);
    const annual = +(weekly * 52).toFixed(2);
    setResult({ daily, weekly, monthly, annual });
    setLoading(true); setAi("");
    const comment = await getAIComment("hourly wage calculator", { hourlyRate: h, hoursPerWeek: w, annualSalary: annual, monthlySalary: monthly });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="Hourly Wage Calculator" emoji="⏱️" cat="daily" desc="Convert hourly pay to daily, weekly, monthly, and annual salary.">
      <label>Hourly Rate ($)<input type="number" value={hourly} onChange={e => setHourly(e.target.value)} placeholder="e.g. 25" /></label>
      <label>Hours per Week<input type="number" value={hoursPerWeek} onChange={e => setHoursPerWeek(e.target.value)} placeholder="e.g. 40" /></label>
      <button onClick={calculate}>Calculate</button>
      {result && (
        <div className="result-block">
          <div className="result-main">${result.annual.toLocaleString()} <span className="result-unit">/ year</span></div>
          <div className="result-row"><span className="result-row-label">Monthly</span><span className="result-row-value">${result.monthly.toLocaleString()}</span></div>
          <div className="result-row"><span className="result-row-label">Weekly</span><span className="result-row-value">${result.weekly.toLocaleString()}</span></div>
          <div className="result-row"><span className="result-row-label">Daily</span><span className="result-row-value">${result.daily.toLocaleString()}</span></div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
