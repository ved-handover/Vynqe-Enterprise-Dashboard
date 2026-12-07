import { useState } from "react";
import { SIGNALS } from "../../data/data";
import { sevBorder } from "../../utils/helpers";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const sevTag = (s) => {
  if (s === "High") return <Tag type="red">High</Tag>;
  if (s === "Medium") return <Tag type="amber">Medium</Tag>;
  return <Tag type="blue">Low</Tag>;
};

const statusTag = (s) => {
  if (s === "open") return <Tag type="red">Open</Tag>;
  if (s === "reviewing") return <Tag type="amber">Reviewing</Tag>;
  return <Tag type="green">Resolved</Tag>;
};

export default function SignalsTab() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "open", "reviewing", "resolved"];

  const visible = filter === "All" ? SIGNALS : SIGNALS.filter((s) => s.status === filter);

  return (
    <div className="flex flex-col gap-5 appear">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
            Signals
          </h1>
          <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
            Operational alert stream — anomalies, drift, and interruptions
          </p>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-pill ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "All" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {visible.map((s) => (
          <div
            key={s.id}
            className="signal-row"
            style={{ borderLeftColor: sevBorder(s.sev) }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-[13px] font-semibold" style={{ color: "var(--nc-text)" }}>{s.type}</span>
                  {sevTag(s.sev)}
                  {statusTag(s.status)}
                </div>
                <div className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>{s.desc}</div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="nc-mono">{s.id}</span>
                  <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>{s.client}</span>
                  <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>{s.time}</span>
                </div>
              </div>
              {s.status === "open" && (
                <button className="nc-btn-ghost shrink-0 !text-[11.5px]">Review</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="flex items-center justify-center py-16 text-[12px]" style={{ color: "var(--nc-muted)" }}>
          No signals match this filter
        </div>
      )}
    </div>
  );
}
