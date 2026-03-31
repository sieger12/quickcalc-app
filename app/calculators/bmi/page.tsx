"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function BMIPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<null | { bmi: number; category: string }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) return;
    const bmi = +(w / (h * h)).toFixed(1);
    const category =
      bmi < 18.5 ? "Underweight" :
      bmi < 25   ? "Normal weight" :
      bmi < 30   ? "Overweight" : "Obese";
    setResult({ bmi, category });
    setLoading(true);
    setAi("");
    const comment = await getAIComment("BMI calculator", { bmi, category, heightCm: height, weightKg: weight });
    setAi(comment);
    setLoading(false);
  };

  return (
    <CalcShell title="BMI Calculator" emoji="⚖️" cat="health" desc="Calculate your Body Mass Index from height and weight.">
      <label>Height (cm)
        <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 172" />
      </label>
      <label>Weight (kg)
        <input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 68" />
      </label>
      <button onClick={calculate}>Calculate BMI</button>

      {result && (
        <div className="result-block">
          <div className="result-main">{result.bmi} <span className="result-unit">BMI</span></div>
          <div className="result-label">{result.category}</div>
          {(loading || ai) && (
            <div className="ai-block">
              <span className="ai-label">✦ AI Insight</span>
              <p>{loading ? "Analyzing..." : ai}</p>
            </div>
          )}
        </div>
      )}
    </CalcShell>
  );
}
