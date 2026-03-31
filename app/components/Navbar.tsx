"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      background: "var(--bg-card)",
      borderBottom: "1px solid var(--border)",
      padding: "0 1.5rem",
      height: "56px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <Link href="/" style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--accent)" }}>
        QuickCalc
      </Link>
      <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        <Link href="/calculators/bmi">Health</Link>
        <Link href="/calculators/loan">Finance</Link>
        <Link href="/calculators/percent">Daily</Link>
      </div>
    </nav>
  );
}
