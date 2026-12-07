import { useState } from "react";
import { EXPLANATIONS } from "../../data/data";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const outcomeType = (o) => {
  if (o === "Approved") return "green";
  if (o === "Rejected") return "red";
  return "amber";
};

const impactColor = (i) => {
  if (i === "positive") return "#34D399";
  if (i === "negative") return "#F87171";
  return "#94A3B8";
};

export default function ExplanationsTab() {
  const [selected, setSelected] = useState(EXPLANATIONS[0]);
  const [tab, setTab] = useState("Summary");
  const tabs = ["Summary", "Factors", "Context"];

  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Explanations
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Decision-level explainability with factor breakdowns and reasoning traces
        </p>
      </div>

      <div className="flex gap-4">
        {/* Left: decision list */}
        <div className="w-72 shrink-0">
          <div className="nc-card p-2 flex flex-col gap-1">
            {EXPLANATIONS.map((e) => (
              <div
                key={e.id}
                onClick={() => { setSelected(e); setTab("Summary"); }}
                className="p-3 rounded-xl cursor-pointer transition-colors"
                style={{
                  background: selected?.id === e.id ? "var(--nc-accent-lt)" : "transparent",
                  border: selected?.id === e.id ? "1px solid var(--nc-accent-mid)" : "1px solid transparent",
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="nc-mono">{e.decisionId}</span>
                  <Tag type={outcomeType(e.outcome)}>{e.outcome}</Tag>
                </div>
                <div className="text-[12px] font-medium" style={{ color: "var(--nc-text)" }}>{e.client}</div>
                <div className="text-[11px] mt-0.5" style={{ color: "var(--nc-muted)" }}>{e.ts}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: detail panel */}
        {selected && (
          <div className="flex-1 nc-card p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-display text-[15px] font-bold" style={{ color: "var(--nc-text)" }}>
                  {selected.decisionId}
                </div>
                <div className="text-[12px] mt-0.5" style={{ color: "var(--nc-muted)" }}>
                  {selected.client} · {selected.ts}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Tag type={outcomeType(selected.outcome)}>{selected.outcome}</Tag>
                <span
                  className="text-[12px] font-semibold"
                  style={{
                    color: selected.confidence >= 0.85 ? "#15803D"
                      : selected.confidence >= 0.65 ? "#B45309"
                      : "#B91C1C",
                  }}
                >
                  {Math.round(selected.confidence * 100)}% confidence
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-5" style={{ borderBottom: "1px solid var(--nc-border)" }}>
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="px-3 py-2 text-[12.5px] font-medium transition-colors"
                  style={{
                    color: tab === t ? "var(--nc-accent)" : "var(--nc-secondary)",
                    borderBottom: tab === t ? "2px solid var(--nc-accent)" : "2px solid transparent",
                    marginBottom: -1,
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Tab content */}
            {tab === "Summary" && (
              <div>
                <div
                  className="p-4 rounded-xl text-[13px] mb-4"
                  style={{ background: "var(--nc-surface-alt)", color: "var(--nc-text)", lineHeight: 1.7 }}
                >
                  {selected.summary}
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "var(--nc-accent-lt)" }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <span className="text-[12px]" style={{ color: "var(--nc-accent)" }}>
                    Policy version {selected.policyVersion} applied
                  </span>
                </div>
              </div>
            )}

            {tab === "Factors" && (
              <div className="flex flex-col gap-3">
                {selected.factors.map((f) => (
                  <div key={f.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[12.5px] font-medium" style={{ color: "var(--nc-text)" }}>{f.name}</span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`nc-tag ${
                            f.impact === "positive" ? "nc-tag-green"
                            : f.impact === "negative" ? "nc-tag-red"
                            : "nc-tag-muted"
                          }`}
                        >
                          {f.impact}
                        </span>
                        <span className="nc-mono">{Math.round(f.weight * 100)}%</span>
                      </div>
                    </div>
                    <div className="nc-progress-track">
                      <div
                        className="nc-progress-fill"
                        style={{ width: `${f.weight * 100}%`, background: impactColor(f.impact) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "Context" && (
              <div className="flex flex-col gap-3">
                <div
                  className="p-4 rounded-xl text-[12.5px]"
                  style={{ background: "var(--nc-surface-alt)", color: "var(--nc-secondary)", lineHeight: 1.7 }}
                >
                  {selected.context}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Confidence", `${Math.round(selected.confidence * 100)}%`],
                    ["Policy Version", selected.policyVersion],
                    ["Client", selected.client],
                    ["Decision ID", selected.decisionId],
                  ].map(([k, v]) => (
                    <div key={k} className="nc-surface-card p-3">
                      <div className="stat-label">{k}</div>
                      <div className="text-[12.5px] font-medium mt-1" style={{ color: "var(--nc-text)" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
