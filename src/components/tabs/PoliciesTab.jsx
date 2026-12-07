import { POLICIES } from "../../data/data";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const impactColor = (i) => {
  if (i === "High") return "red";
  if (i === "Medium") return "amber";
  return "muted";
};

const catColor = (c) => {
  if (c === "Policy Update") return "blue";
  if (c === "Rule Optimization") return "amber";
  return "purple";
};

export default function PoliciesTab() {
  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Policies
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Policy updates, rule optimizations, and infrastructure changes
        </p>
      </div>

      <div className="nc-card p-5">
        <div className="flex flex-col">
          {POLICIES.map((p, i) => (
            <div key={p.id} className="flex gap-4">
              {/* Timeline marker */}
              <div className="flex flex-col items-center shrink-0">
                <div
                  className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
                  style={{ background: "var(--nc-accent)", boxShadow: "0 0 0 3px rgba(59,79,168,0.15)" }}
                />
                {i < POLICIES.length - 1 && (
                  <div
                    className="flex-1 w-px mt-1"
                    style={{ background: "var(--nc-border)", minHeight: 28 }}
                  />
                )}
              </div>

              {/* Content */}
              <div className="pb-5 flex-1 min-w-0">
                <div className="nc-card p-3.5">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[13px] font-semibold" style={{ color: "var(--nc-text)" }}>{p.title}</span>
                        <Tag type={catColor(p.category)}>{p.category}</Tag>
                        <Tag type={impactColor(p.impact)}>{p.impact} impact</Tag>
                      </div>
                      <div className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>{p.desc}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="nc-mono">{p.id}</div>
                      <div className="text-[11px] mt-0.5" style={{ color: "var(--nc-muted)" }}>{p.ts}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
