"use client";
import { useState } from "react";
import { getAIComment } from "@/app/actions/ai-interpret";
import CalcShell from "@/app/components/CalcShell";

export default function DateCalcPage() {
  const [mode, setMode] = useState<"between" | "add">("between");
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [days, setDays] = useState("");
  const [result, setResult] = useState<null | { value: string; label: string }>(null);
  const [ai, setAi] = useState("");
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    if (mode === "between") {
      if (!date1 || !date2) return;
      const diff = Math.round((new Date(date2).getTime() - new Date(date1).getTime()) / 86400000);
      const weeks = Math.floor(Math.abs(diff) / 7);
      setResult({ value: `${Math.abs(diff)} days`, label: `${weeks} weeks ${Math.abs(diff) % 7} days` });
      setLoading(true); setAi("");
      const comment = await getAIComment("date difference calculator", { fromDate: date1, toDate: date2, totalDays: diff, weeks });
      setAi(comment); setLoading(false);
    } else {
      if (!date1 || !days) return;
      const d = new Date(date1);
      d.setDate(d.getDate() + parseInt(days));
      const result = d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      setResult({ value: result, label: `${days} days from ${date1}` });
      setLoading(true); setAi("");
      const comment = await getAIComment("date addition calculator", { startDate: date1, daysAdded: days, resultDate: result });
      setAi(comment); setLoading(false);
    }
  };

  return (
    <CalcShell title="Date Calculator" emoji="📅" cat="daily" desc="Days between two dates, or add/subtract days from a date.">
      <label>Mode
        <select value={mode} onChange={e => setMode(e.target.value as "between"|"add")}>
          <option value="between">Days between two dates</option>
          <option value="add">Add / subtract days</option>
        </select>
      </label>
      <label>{mode === "between" ? "Start Date" : "Date"}<input type="date" value={date1} onChange={e => setDate1(e.target.value)} /></label>
      {mode === "between"
        ? <label>End Date<input type="date" value={date2} onChange={e => setDate2(e.target.value)} /></label>
        : <label>Days to add (negative to subtract)<input type="number" value={days} onChange={e => setDays(e.target.value)} placeholder="e.g. 90" /></label>
      }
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
