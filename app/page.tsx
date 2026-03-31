import Link from "next/link";

const CALCULATORS = [
  { href: "/calculators/bmi",          label: "BMI Calculator",          desc: "Body mass index from height & weight",      cat: "health",  emoji: "⚖️" },
  { href: "/calculators/bmr",          label: "BMR Calculator",           desc: "Basal metabolic rate & daily calories",     cat: "health",  emoji: "🔥" },
  { href: "/calculators/calorie",      label: "Calorie Calculator",       desc: "Daily calorie needs by activity level",     cat: "health",  emoji: "🥗" },
  { href: "/calculators/weight-loss",  label: "Weight Loss Calculator",   desc: "Target calorie deficit to reach goal",      cat: "health",  emoji: "🎯" },
  { href: "/calculators/loan",         label: "Loan Calculator",          desc: "Monthly payment & total interest",          cat: "finance", emoji: "🏦" },
  { href: "/calculators/compound",     label: "Compound Interest",        desc: "Growth over time with compound rates",      cat: "finance", emoji: "📈" },
  { href: "/calculators/roi",          label: "ROI Calculator",           desc: "Return on investment percentage",           cat: "finance", emoji: "💹" },
  { href: "/calculators/percent",      label: "Percentage Calculator",    desc: "Percent of, change, and ratio",             cat: "daily",   emoji: "%" },
  { href: "/calculators/date-calc",    label: "Date Calculator",          desc: "Days between dates or add/subtract",        cat: "daily",   emoji: "📅" },
  { href: "/calculators/hourly-wage",  label: "Hourly Wage Calculator",   desc: "Annual, monthly, weekly from hourly",       cat: "daily",   emoji: "⏱️" },
];

const CAT: Record<string, { color: string; bg: string; label: string }> = {
  health:  { color: "var(--health)",   bg: "var(--health-dim)",  label: "Health" },
  finance: { color: "var(--finance)",  bg: "var(--finance-dim)", label: "Finance" },
  daily:   { color: "var(--daily)",    bg: "var(--daily-dim)",   label: "Daily" },
};

export default function HomePage() {
  return (
    <>
      <div style={{ textAlign: "center", padding: "2.5rem 0 2rem" }}>
        <span style={{
          fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
          color: "var(--accent)", background: "var(--accent-dim)", padding: "4px 12px", borderRadius: "999px",
        }}>
          Free · No signup · AI-powered
        </span>
        <h1 style={{ fontSize: "2.4rem", fontWeight: 800, marginTop: "1rem", lineHeight: 1.2, color: "var(--text-primary)" }}>
          Calculators that<br />
          <span style={{ color: "var(--accent)" }}>actually explain results</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "1rem" }}>
          Formula-accurate calculations + AI interpretation. Health, finance, and daily life.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "1rem",
        marginTop: "0.5rem",
      }}>
        {CALCULATORS.map((c) => {
          const s = CAT[c.cat];
          return (
            <Link key={c.href} href={c.href} style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
            }}>
              <div style={{ fontSize: "1.75rem" }}>{c.emoji}</div>
              <span style={{
                fontSize: "0.68rem", fontWeight: 700,
                color: s.color, background: s.bg,
                padding: "2px 8px", borderRadius: "999px",
                alignSelf: "flex-start",
              }}>
                {s.label}
              </span>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)", marginTop: "0.1rem" }}>
                {c.label}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{c.desc}</div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
