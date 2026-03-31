"use client";
import Link from "next/link";

const CAT_COLOR: Record<string, string> = {
  health: "var(--health)",
  finance: "var(--finance)",
  daily: "var(--daily)",
};

type Props = {
  title: string;
  emoji: string;
  cat: string;
  desc: string;
  children: React.ReactNode;
};

export default function CalcShell({ title, emoji, cat, desc, children }: Props) {
  const color = CAT_COLOR[cat] ?? "var(--accent)";
  return (
    <div>
      <Link href="/" style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem", display: "inline-block" }}>
        ← All calculators
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
        <span style={{ fontSize: "2rem" }}>{emoji}</span>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)" }}>{title}</h1>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{desc}</p>
        </div>
      </div>

      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "20px",
        padding: "1.75rem",
        marginTop: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}>
        <style>{`
          label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); }
          input, select { padding: 0.65rem 0.9rem; border-radius: 10px; border: 1px solid var(--border); background: var(--bg); color: var(--text-primary); font-size: 0.95rem; outline: none; width: 100%; }
          input:focus, select:focus { border-color: ${color}; box-shadow: 0 0 0 3px ${color}22; }
          button { padding: 0.75rem 1.5rem; background: ${color}; color: #fff; font-weight: 700; border: none; border-radius: 12px; cursor: pointer; font-size: 0.95rem; margin-top: 0.25rem; }
          button:hover { opacity: 0.9; }
          .result-block { background: var(--bg); border-radius: 14px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; border: 1px solid var(--border); }
          .result-main { font-size: 2.5rem; font-weight: 800; color: ${color}; line-height: 1; }
          .result-unit { font-size: 1.1rem; font-weight: 600; color: var(--text-secondary); }
          .result-label { font-size: 0.9rem; color: var(--text-secondary); }
          .result-row { display: flex; justify-content: space-between; font-size: 0.85rem; padding: 0.4rem 0; border-bottom: 1px solid var(--border); }
          .result-row:last-child { border-bottom: none; }
          .result-row-label { color: var(--text-muted); }
          .result-row-value { font-weight: 700; color: var(--text-primary); }
          .ai-block { background: ${color}11; border-left: 3px solid ${color}; border-radius: 0 10px 10px 0; padding: 0.75rem 1rem; margin-top: 0.5rem; }
          .ai-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: ${color}; display: block; margin-bottom: 0.35rem; }
          .ai-block p { font-size: 0.88rem; color: var(--text-secondary); line-height: 1.6; margin: 0; }
        `}</style>
        {children}
      </div>
    </div>
  );
}
