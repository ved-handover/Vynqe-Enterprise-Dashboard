import { SIGNALS } from "../data/data.js";
import { sevBorder } from "../utils/helpers.js";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const sevTag = (s) => {
  if (s === "High") return <Tag type="red">High</Tag>;
  if (s === "Medium") return <Tag type="amber">Medium</Tag>;
  return <Tag type="blue">Low</Tag>;
};

export default function SignalsPanel({ limit = 4 }) {
  const items = SIGNALS.filter((s) => s.status !== "resolved").slice(0, limit);
  return (
    <div className="flex flex-col gap-2">
      {items.map((s) => (
        <div
          key={s.id}
          className="signal-row"
          style={{ borderLeftColor: sevBorder(s.sev) }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <span className="text-[12px] font-semibold" style={{ color: "var(--nc-text)" }}>{s.type}</span>
                {sevTag(s.sev)}
                <span className="nc-mono ml-auto">{s.id}</span>
              </div>
              <div className="text-[11.5px]" style={{ color: "var(--nc-secondary)" }}>{s.desc}</div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>{s.client} · {s.time}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
