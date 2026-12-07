import { useState } from "react";
import { CLIENTS } from "../../data/data";
import { fmtM, progressColor } from "../../utils/helpers";
import Drawer from "../../components/Drawer";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const statusType = (s) => {
  if (s === "stable") return "green";
  if (s === "drifting") return "amber";
  return "red";
};

function ClientDrawer({ client, onClose }) {
  if (!client) return null;
  const budgetPct = Math.round((client.tokensUsed / client.tokenBudget) * 100);
  return (
    <Drawer open title={client.name} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 flex-wrap">
          <Tag type={statusType(client.status)}>{client.status}</Tag>
          <Tag type="muted">{client.tier}</Tag>
          <Tag type="blue">{client.segment}</Tag>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            ["Stability", `${client.stability}%`],
            ["Verification", `${client.verification}%`],
            ["Avg Confidence", `${Math.round(client.avgConfidence * 100)}%`],
            ["Risk Profile", client.riskProfile],
            ["Compliance Score", `${client.complianceScore}%`],
            ["Last Audit", client.lastAudit],
          ].map(([k, v]) => (
            <div key={k} className="nc-surface-card p-3">
              <div className="stat-label">{k}</div>
              <div className="text-[12.5px] font-medium mt-1" style={{ color: "var(--nc-text)" }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Token budget */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="stat-label">Token Budget</span>
            <span className="nc-mono">{fmtM(client.tokensUsed)} / {fmtM(client.tokenBudget)}</span>
          </div>
          <div className="nc-progress-track">
            <div
              className="nc-progress-fill"
              style={{
                width: `${budgetPct}%`,
                background: budgetPct >= 90 ? "#F87171" : budgetPct >= 70 ? "#FBBF24" : "#3B4FA8",
              }}
            />
          </div>
          <div className="text-[11px] mt-1" style={{ color: "var(--nc-muted)" }}>{budgetPct}% used</div>
        </div>

        {/* Top decision types */}
        <div>
          <div className="stat-label mb-2">Decision Types</div>
          <div className="flex flex-col gap-2">
            {client.topDecisionTypes.map(([type, pct]) => (
              <div key={type}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px]" style={{ color: "var(--nc-text)" }}>{type}</span>
                  <span className="nc-mono">{pct}%</span>
                </div>
                <div className="nc-progress-track">
                  <div className="nc-progress-fill bg-nc-accent" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Integrations */}
        <div>
          <div className="stat-label mb-2">Integrations</div>
          <div className="flex flex-wrap gap-1.5">
            {client.integrations.map((i) => (
              <Tag key={i} type="muted">{i}</Tag>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="stat-label mb-2">Primary Contact</div>
          {client.contacts.map((c) => (
            <div key={c.email} className="nc-surface-card p-3">
              <div className="text-[12.5px] font-medium" style={{ color: "var(--nc-text)" }}>{c.name}</div>
              <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>{c.role}</div>
              <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-muted)" }}>{c.email}</div>
            </div>
          ))}
        </div>
      </div>
    </Drawer>
  );
}

export default function ClientsTab() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="flex flex-col gap-5 appear">
      <ClientDrawer client={selected} onClose={() => setSelected(null)} />

      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Clients
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          All client environments with stability, compliance, and token metrics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {CLIENTS.map((c) => (
          <div
            key={c.id}
            className="nc-card p-4 cursor-pointer"
            onClick={() => setSelected(c)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-display text-[13.5px] font-bold" style={{ color: "var(--nc-text)" }}>
                  {c.name}
                </div>
                <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-muted)" }}>
                  {c.segment} · {c.tier}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Tag type={statusType(c.status)}>{c.status}</Tag>
                <span className="text-[10.5px]" style={{ color: "var(--nc-muted)" }}>{c.lastSeen}</span>
              </div>
            </div>

            {/* Stability */}
            <div className="mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="stat-label">Stability</span>
                <span className="nc-mono">{c.stability}%</span>
              </div>
              <div className="nc-progress-track">
                <div className={`nc-progress-fill ${progressColor(c.stability)}`} style={{ width: `${c.stability}%` }} />
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mt-3">
              {[
                ["Flows", c.flows.toLocaleString()],
                ["Signals", c.signals],
                ["Confidence", `${Math.round(c.avgConfidence * 100)}%`],
              ].map(([k, v]) => (
                <div key={k} className="nc-surface-card p-2 text-center">
                  <div className="nc-mono text-center" style={{ fontSize: 13 }}>{v}</div>
                  <div className="stat-label text-center mt-0.5">{k}</div>
                </div>
              ))}
            </div>

            {/* Token bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1">
                <span className="stat-label">Token Budget</span>
                <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>
                  {fmtM(c.tokensUsed)} / {fmtM(c.tokenBudget)}
                </span>
              </div>
              <div className="nc-progress-track">
                <div
                  className="nc-progress-fill"
                  style={{
                    width: `${Math.round((c.tokensUsed / c.tokenBudget) * 100)}%`,
                    background: "var(--nc-accent)",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
