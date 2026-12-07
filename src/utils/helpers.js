// Format a number with commas
export const fmt = (n) => n?.toLocaleString() ?? "—";

// Shorten large numbers: 1200000 → 1.2M
export const fmtM = (n) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
};

// Progress color based on score
export const progressColor = (v) =>
  v >= 90 ? "bg-emerald-400" : v >= 80 ? "bg-amber-400" : "bg-red-400";

// Status tag map
export const statusMap = {
  Verified:    ["green",  "Verified"],
  stable:      ["green",  "Stable"],
  healthy:     ["green",  "Healthy"],
  complete:    ["green",  "Complete"],
  Incomplete:  ["amber",  "Incomplete"],
  drifting:    ["amber",  "Drifting"],
  degraded:    ["amber",  "Degraded"],
  partial:     ["amber",  "Partial"],
  Interrupted: ["red",    "Interrupted"],
  alert:       ["red",    "Alert"],
  offline:     ["red",    "Offline"],
  incomplete:  ["red",    "Incomplete"],
  open:        ["red",    "Open"],
  reviewing:   ["amber",  "Reviewing"],
  resolved:    ["green",  "Resolved"],
};

// Token budget % used
export const budgetPct = (used, budget) => Math.round((used / budget) * 100);

// Clamp value between min and max
export const clamp = (v, min = 0, max = 100) => Math.min(max, Math.max(min, v));

// Signal severity border color
export const sevBorder = (sev) => {
  if (sev === "High")   return "#EF4444";
  if (sev === "Medium") return "#F59E0B";
  return "#6B85E0";
};

// Category colors for audit/policy
export const catColor = (cat) => {
  const m = { policy: "blue", rule: "amber", flow: "green", system: "purple" };
  return m[cat] || "muted";
};
