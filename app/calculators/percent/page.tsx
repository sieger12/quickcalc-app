"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function PercentPage() {
  const [mode, setMode] = useState<"of" | "change" | "ratio">("of");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<null | { value: string; label: string }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    const x = parseFloat(a), y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) return;
    let value = "", label = "";
    if (mode === "of")     { value = `${+(x / 100 * y).toFixed(4)}`; label = `${x}% of ${y}`; }
    if (mode === "change") { value = `${+((y - x) / Math.abs(x) * 100).toFixed(2)}%`; label = `Change from ${x} to ${y}`; }
    if (mode === "ratio")  { value = `${+(x / y * 100).toFixed(2)}%`; label = `${x} is what % of ${y}`; }
    setResult({ value, label });
    setLoading(true); setAi("");
    const comment = await getAIComment("percentage calculator", { mode, inputA: x, inputB: y, result: value });
    setAi(comment); setLoading(false);
  };

  const labels: Record<string, [string, string]> = {
    of:     ["Percentage", "Total number"],
    change: ["Original value", "New value"],
    ratio:  ["Part", "Whole"],
  };

  return (
    <CalcShell title="Percentage Calculator" emoji="%" cat="daily" desc="Percent of, percentage change, and ratio calculations.">
      <label>Mode
        <select value={mode} onChange={e => setMode(e.target.value as "of"|"change"|"ratio")}>
          <option value="of">What is X% of Y?</option>
          <option value="change">Percentage change from X to Y</option>
          <option value="ratio">X is what % of Y?</option>
        </select>
      </label>
      <label>{labels[mode][0]}<input type="number" value={a} onChange={e => setA(e.target.value)} placeholder="e.g. 25" /></label>
      <label>{labels[mode][1]}<input type="number" value={b} onChange={e => setB(e.target.value)} placeholder="e.g. 200" /></label>
      <button onClick={calculate}>Calculate</button>
      {result && (
        <div className="result-block">
          <div className="result-main">{result.value}</div>
          <div className="result-label">{result.label}</div>
          {(loading || ai) && <div className="ai-block"><span className="ai-label">✦ AI Insight</span><p>{loading ? "Analyzing..." : ai}</p></div>}
        </div>
      )}
    </CalcShell>
  );
}
