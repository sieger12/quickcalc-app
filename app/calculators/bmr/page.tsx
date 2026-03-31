"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function BMRPage() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<null | { bmr: number; sedentary: number; active: number }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const a = parseFloat(age), h = parseFloat(height), w = parseFloat(weight);
    if (!a || !h || !w) return;
    const bmr = gender === "male"
      ? +(10 * w + 6.25 * h - 5 * a + 5).toFixed(0)
      : +(10 * w + 6.25 * h - 5 * a - 161).toFixed(0);
    const sedentary = +(bmr * 1.2).toFixed(0);
    const active = +(bmr * 1.55).toFixed(0);
    setResult({ bmr, sedentary, active });
    setLoading(true); setAi("");
    const comment = await getAIComment("BMR (Basal Metabolic Rate) calculator", { bmr, sedentaryCalories: sedentary, moderatelyActiveCalories: active, gender, age, heightCm: height, weightKg: weight });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="BMR Calculator" emoji="🔥" cat="health" desc="Your basal metabolic rate — calories burned at rest.">
      <label>Gender
        <select value={gender} onChange={e => setGender(e.target.value)}>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </label>
      <label>Age (years)<input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 28" /></label>
      <label>Height (cm)<input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 172" /></label>
      <label>Weight (kg)<input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 68" /></label>
      <button onClick={calculate}>Calculate BMR</button>
      {result && (
        <div className="result-block">
          <div className="result-main">{result.bmr.toLocaleString()} <span className="result-unit">kcal / day</span></div>
          <div className="result-label">Basal Metabolic Rate</div>
          <div className="result-row"><span className="result-row-label">Sedentary (little exercise)</span><span className="result-row-value">{result.sedentary.toLocaleString()} kcal</span></div>
          <div className="result-row"><span className="result-row-label">Moderately active</span><span className="result-row-value">{result.active.toLocaleString()} kcal</span></div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
