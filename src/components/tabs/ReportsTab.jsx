import { Download } from "lucide-react";
import { REPORTS } from "../../data/data";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const typeColor = (t) => {
  if (t === "compliance") return "blue";
  if (t === "analytical") return "purple";
  if (t === "operational") return "green";
  return "muted";
};

export default function ReportsTab() {
  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Reports
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Generated compliance, operational, and analytical reports
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {REPORTS.map((r) => (
          <div key={r.id} className="nc-card p-4 flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-[13px] font-semibold" style={{ color: "var(--nc-text)" }}>{r.name}</span>
                <Tag type={typeColor(r.type)}>{r.type}</Tag>
                <Tag type="muted">{r.format}</Tag>
              </div>
              <div className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>{r.desc}</div>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="nc-mono">{r.id}</span>
                <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>Generated {r.generated}</span>
                <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>{r.size}</span>
              </div>
            </div>
            <button className="nc-btn-ghost shrink-0 !text-[11.5px]">
              <Download size={13} />
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
