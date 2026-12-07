import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DECISIONS } from "../data/data.js";
import Drawer from "./Drawer";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const statusType = (s) => {
  if (s === "Verified") return "green";
  if (s === "Interrupted") return "red";
  return "muted";
};

const outcomeType = (o) => {
  if (o === "Approved") return "green";
  if (o === "Rejected") return "red";
  if (o === "Escalated") return "amber";
  return "muted";
};

function DecisionDrawer({ d, onClose }) {
  if (!d) return null;
  const conf = Math.round(d.confidence * 100);
  return (
    <Drawer open title={`Decision ${d.id}`} onClose={onClose}>
      <div className="flex flex-col gap-4">
        {/* Header badges */}
        <div className="flex gap-2 flex-wrap">
          <Tag type={outcomeType(d.outcome)}>{d.outcome}</Tag>
          <Tag type={statusType(d.status)}>{d.status}</Tag>
          <Tag type="muted">{d.type}</Tag>
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Client", d.client],
            ["Segment", d.segment],
            ["Workflow", d.type],
            ["Timestamp", d.ts],
            ["Marker", d.marker],
          ].map(([k, v]) => (
            <div key={k} className="nc-surface-card p-3">
              <div className="stat-label">{k}</div>
              <div className="text-[12.5px] font-medium mt-1" style={{ color: "var(--nc-text)" }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Confidence */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="stat-label">Confidence</span>
            <span className="text-[12px] font-semibold" style={{ color: conf >= 80 ? "#15803D" : conf >= 60 ? "#B45309" : "#B91C1C" }}>
              {conf}%
            </span>
          </div>
          <div className="nc-progress-track">
            <div
              className="nc-progress-fill"
              style={{
                width: `${conf}%`,
                background: conf >= 80 ? "#34D399" : conf >= 60 ? "#FBBF24" : "#F87171",
              }}
            />
          </div>
        </div>

        {/* Reasoning trace */}
        <div>
          <div className="stat-label mb-2">Reasoning Trace</div>
          <div
            className="rounded-xl p-3 text-[11.5px]"
            style={{ background: "var(--nc-surface-alt)", color: "var(--nc-secondary)", lineHeight: 1.7 }}
          >
            Decision processed through standard evaluation pipeline. Confidence score of {conf}% derived from segment baseline, historical decision patterns, and real-time context payload. {d.status === "Interrupted" ? "Flow was interrupted at validation checkpoint — manual review recommended." : "All validation checkpoints passed successfully."}
          </div>
        </div>

        {/* Token consumption */}
        <div>
          <div className="stat-label mb-2">Token Consumption</div>
          <div className="grid grid-cols-3 gap-2">
            {[["Prompt", "1,240"], ["Completion", "380"], ["Total", "1,620"]].map(([k, v]) => (
              <div key={k} className="nc-surface-card p-2.5 text-center">
                <div className="nc-mono text-center">{v}</div>
                <div className="stat-label text-center mt-1">{k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* System status */}
        <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "var(--nc-surface-alt)" }}>
          <div className={`w-2 h-2 rounded-full ${d.status === "Verified" ? "bg-emerald-400" : "bg-red-400"}`} />
          <span className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>
            System status: {d.status === "Verified" ? "All checks passed" : "Interruption detected — review required"}
          </span>
        </div>
      </div>
    </Drawer>
  );
}

export default function DecisionTable({ limit }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const statuses = ["All", "Verified", "Interrupted"];

  const filtered = useMemo(() => {
    let rows = DECISIONS;
    if (statusFilter !== "All") rows = rows.filter((d) => d.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (d) =>
          d.id.toLowerCase().includes(q) ||
          d.client.toLowerCase().includes(q) ||
          d.type.toLowerCase().includes(q) ||
          d.outcome.toLowerCase().includes(q)
      );
    }
    return limit ? rows.slice(0, limit) : rows;
  }, [search, statusFilter, limit]);

  return (
    <>
      <DecisionDrawer d={selected} onClose={() => setSelected(null)} />

      {/* Controls */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <div className="relative flex-1 min-w-[160px] max-w-[260px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--nc-muted)" }} />
          <input
            className="nc-input !pl-8"
            placeholder="Search decisions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5">
          {statuses.map((s) => (
            <button
              key={s}
              className={`filter-pill ${statusFilter === s ? "active" : ""}`}
              onClick={() => setStatusFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid var(--nc-border)" }}>
        <table>
          <thead>
            <tr>
              <th>Decision ID</th>
              <th>Client</th>
              <th>Type</th>
              <th>Outcome</th>
              <th>Status</th>
              <th>Confidence</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => (
              <tr key={d.id} onClick={() => setSelected(d)} style={{ cursor: "pointer" }}>
                <td className="nc-mono">{d.id}</td>
                <td className="font-medium">{d.client}</td>
                <td style={{ color: "var(--nc-secondary)" }}>{d.type}</td>
                <td><Tag type={outcomeType(d.outcome)}>{d.outcome}</Tag></td>
                <td><Tag type={statusType(d.status)}>{d.status}</Tag></td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="nc-progress-track w-16">
                      <div
                        className="nc-progress-fill"
                        style={{
                          width: `${Math.round(d.confidence * 100)}%`,
                          background: d.confidence >= 0.8 ? "#34D399" : d.confidence >= 0.6 ? "#FBBF24" : "#F87171",
                        }}
                      />
                    </div>
                    <span className="nc-mono">{Math.round(d.confidence * 100)}%</span>
                  </div>
                </td>
                <td className="nc-mono">{d.ts}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex items-center justify-center py-10 text-[12px]" style={{ color: "var(--nc-muted)" }}>
            No decisions match your filters
          </div>
        )}
      </div>
    </>
  );
}
