"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function WeightLossPage() {
  const [current, setCurrent] = useState("");
  const [target, setTarget] = useState("");
  const [weeks, setWeeks] = useState("");
  const [result, setResult] = useState<null | { deficit: number; weekly: number; dailyCalories: number }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const c = parseFloat(current), t = parseFloat(target), w = parseFloat(weeks);
    if (!c || !t || !w || c <= t) return;
    const totalLoss = c - t;
    const weekly = +(totalLoss / w).toFixed(2);
    const deficit = +(weekly * 7700 / 7).toFixed(0);
    const dailyCalories = 2000 - deficit;
    setResult({ deficit, weekly, dailyCalories });
    setLoading(true); setAi("");
    const comment = await getAIComment("weight loss calculator", { currentWeightKg: c, targetWeightKg: t, weeks: w, weeklyLossKg: weekly, dailyDeficitKcal: deficit });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="Weight Loss Calculator" emoji="🎯" cat="health" desc="Calorie deficit needed to reach your goal weight.">
      <label>Current Weight (kg)<input type="number" value={current} onChange={e => setCurrent(e.target.value)} placeholder="e.g. 80" /></label>
      <label>Target Weight (kg)<input type="number" value={target} onChange={e => setTarget(e.target.value)} placeholder="e.g. 70" /></label>
      <label>Timeline (weeks)<input type="number" value={weeks} onChange={e => setWeeks(e.target.value)} placeholder="e.g. 12" /></label>
      <button onClick={calculate}>Calculate Plan</button>
      {result && (
        <div className="result-block">
          <div className="result-main">{result.deficit.toLocaleString()} <span className="result-unit">kcal deficit / day</span></div>
          <div className="result-row"><span className="result-row-label">Weekly loss target</span><span className="result-row-value">{result.weekly} kg / week</span></div>
          <div className="result-row"><span className="result-row-label">Estimated daily intake</span><span className="result-row-value">~{result.dailyCalories.toLocaleString()} kcal</span></div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
