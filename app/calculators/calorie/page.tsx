"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

const ACTIVITY = [
  { label: "Sedentary (little/no exercise)", factor: 1.2 },
  { label: "Lightly active (1–3 days/week)", factor: 1.375 },
  { label: "Moderately active (3–5 days/week)", factor: 1.55 },
  { label: "Very active (6–7 days/week)", factor: 1.725 },
  { label: "Super active (physical job)", factor: 1.9 },
];

export default function CaloriePage() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState(1.55);
  const [result, setResult] = useState<null | { tdee: number; label: string }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const a = parseFloat(age), h = parseFloat(height), w = parseFloat(weight);
    if (!a || !h || !w) return;
    const bmr = gender === "male" ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
    const tdee = +(bmr * activity).toFixed(0);
    const label = ACTIVITY.find(a => a.factor === activity)?.label ?? "";
    setResult({ tdee, label });
    setLoading(true); setAi("");
    const comment = await getAIComment("daily calorie needs (TDEE) calculator", { dailyCalories: tdee, activityLevel: label });
    setAi(comment); setLoading(false);
  };

  return (
    <CalcShell title="Calorie Calculator" emoji="🥗" cat="health" desc="Your total daily energy expenditure based on activity level.">
      <label>Gender<select value={gender} onChange={e => setGender(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></label>
      <label>Age (years)<input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 30" /></label>
      <label>Height (cm)<input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 170" /></label>
      <label>Weight (kg)<input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 70" /></label>
      <label>Activity Level
        <select value={activity} onChange={e => setActivity(parseFloat(e.target.value))}>
          {ACTIVITY.map(a => <option key={a.factor} value={a.factor}>{a.label}</option>)}
        </select>
      </label>
      <button onClick={calculate}>Calculate Calories</button>
      {result && (
        <div className="result-block">
          <div className="result-main">{result.tdee.toLocaleString()} <span className="result-unit">kcal / day</span></div>
          <div className="result-label">{result.label}</div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
