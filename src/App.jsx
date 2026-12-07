import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import OverviewTab      from "./components/tabs/OverviewTab";
import ClientsTab       from "./components/tabs/ClientsTab";
import DecisionsTab     from "./components/tabs/DecisionsTab";
import SignalsTab       from "./components/tabs/SignalsTab";
import IntegrationsTab  from "./components/tabs/IntegrationsTab";
import ReportsTab       from "./components/tabs/ReportsTab";
import AIUsageTab       from "./components/tabs/AIUsageTab";
import ConsistencyTab   from "./components/tabs/ConsistencyTab";
import ExplanationsTab  from "./components/tabs/ExplanationsTab";
import PoliciesTab      from "./components/tabs/PoliciesTab";

// ─── Settings inline page ────────────────────────────────────────────────────
function SettingsPage() {
  const [sec, setSec]   = useState("Access Control");
  const [saved, setSaved] = useState(false);
  const secs = ["Access Control", "Preferences", "Notification Rules"];

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div className="flex flex-col gap-4 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Settings
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Platform configuration, access control, and notification preferences
        </p>
      </div>

      <div className="flex gap-5">
        <div className="w-44 shrink-0">
          <div className="nc-card p-1.5">
            {secs.map((s) => (
              <div
                key={s}
                onClick={() => setSec(s)}
                className="px-3 py-2 rounded-lg cursor-pointer text-[12.5px] transition-colors duration-100"
                style={{
                  background: sec === s ? "var(--nc-accent-lt)" : "transparent",
                  color: sec === s ? "var(--nc-accent)" : "var(--nc-text)",
                  fontWeight: sec === s ? 500 : 400,
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1">
          {sec === "Access Control" && (
            <div className="nc-card p-5">
              <div className="font-display text-[15px] font-bold mb-5" style={{ color: "var(--nc-text)" }}>Access Control</div>
              <div className="text-[10.5px] font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--nc-muted)" }}>Team Members</div>
              <table className="mb-5">
                <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Last Active</th><th /></tr></thead>
                <tbody>
                  {[
                    ["Vynqe Admin", "admin@vynqe.io",  "Administrator", "Now"],
                    ["Ayesha K.",   "ayesha@vynqe.io", "Analyst",       "2h ago"],
                    ["Rohit M.",    "rohit@vynqe.io",  "Viewer",        "1d ago"],
                  ].map(([n, e, r, a]) => (
                    <tr key={e}>
                      <td className="font-medium">{n}</td>
                      <td style={{ color: "var(--nc-secondary)", fontSize: 12 }}>{e}</td>
                      <td>
                        <span className={`nc-tag ${r === "Administrator" ? "nc-tag-blue" : r === "Analyst" ? "nc-tag-amber" : "nc-tag-muted"}`}>{r}</span>
                      </td>
                      <td style={{ color: "var(--nc-muted)", fontSize: 12 }}>{a}</td>
                      <td><button className="nc-btn-ghost" style={{ fontSize: 11.5, border: 0 }}>Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="text-[10.5px] font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--nc-muted)" }}>Permissions</div>
              {[
                ["Export Decision Data", "Allow analysts to export raw decision records",  true ],
                ["Modify Policy Rules",  "Allow analysts to adjust policy thresholds",     false],
                ["Access Audit Log",     "Allow viewers to access the decision audit log", true ],
              ].map(([p, d, en]) => (
                <div key={p} className="flex justify-between items-center p-3 mb-2 rounded-lg" style={{ border: "1px solid var(--nc-border)" }}>
                  <div>
                    <div className="text-[12.5px] font-medium" style={{ color: "var(--nc-text)" }}>{p}</div>
                    <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>{d}</div>
                  </div>
                  <div className="w-9 h-5 rounded-full relative cursor-pointer shrink-0" style={{ background: en ? "var(--nc-accent)" : "var(--nc-border)" }}>
                    <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow" style={{ left: en ? 18 : 2 }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {sec === "Preferences" && (
            <div className="nc-card p-5">
              <div className="font-display text-[15px] font-bold mb-5" style={{ color: "var(--nc-text)" }}>Preferences</div>
              <div className="flex flex-col gap-4">
                {[
                  { l: "Organisation Name",  type: "text",   val: "Vynqe Operations" },
                  { l: "Default Date Range", type: "select", opts: ["Last 7 days", "Last 30 days", "Last 8 weeks"] },
                  { l: "Baseline Window",    type: "select", opts: ["7 days", "14 days", "28 days", "90 days"] },
                  { l: "Timezone",           type: "select", opts: ["UTC", "Asia/Kolkata", "America/New_York"] },
                ].map(({ l, type, val, opts }) => (
                  <div key={l}>
                    <label className="block text-[12px] font-medium mb-1.5" style={{ color: "var(--nc-text)" }}>{l}</label>
                    {type === "text"
                      ? <input className="nc-input max-w-xs" defaultValue={val} />
                      : <select className="nc-select max-w-xs">{opts.map((o) => <option key={o}>{o}</option>)}</select>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {sec === "Notification Rules" && (
            <div className="nc-card p-5">
              <div className="font-display text-[15px] font-bold mb-5" style={{ color: "var(--nc-text)" }}>Notification Rules</div>
              <div className="flex flex-col gap-2">
                {[
                  ["Completion Rate Below Threshold", "Notify when completion rate drops below 85%", true,  "Email, Slack"     ],
                  ["High Severity Alert",             "Notify immediately on High severity signals", true,  "Email, Slack, SMS"],
                  ["Policy Change",                   "Notify all admins on policy changes",          true,  "Email"            ],
                  ["Integration Degraded",            "Notify when integration health degrades",     false, "Email"            ],
                  ["Daily Summary",                   "Send daily summary of decisions and signals",  true,  "Email"            ],
                ].map(([n, d, en, ch]) => (
                  <div key={n} className="flex justify-between items-center p-3 rounded-lg" style={{ border: "1px solid var(--nc-border)" }}>
                    <div className="flex-1">
                      <div className="text-[12.5px] font-medium" style={{ color: "var(--nc-text)" }}>{n}</div>
                      <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>{d}</div>
                      <div className="text-[11px] mt-0.5" style={{ color: "var(--nc-muted)" }}>via {ch}</div>
                    </div>
                    <div className="w-9 h-5 rounded-full relative cursor-pointer shrink-0 ml-4" style={{ background: en ? "var(--nc-accent)" : "var(--nc-border)" }}>
                      <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow" style={{ left: en ? 18 : 2 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-1.5 mt-3.5">
            <button className="nc-btn-solid min-w-[96px] justify-center" onClick={save}>
              {saved ? "✓ Saved" : "Save Changes"}
            </button>
            <button className="nc-btn-ghost">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page registry ────────────────────────────────────────────────────────────
const PAGE_MAP = {
  Overview:       OverviewTab,
  Clients:        ClientsTab,
  Decisions:      DecisionsTab,
  Consistency:    ConsistencyTab,
  Explanations:   ExplanationsTab,
  Signals:        SignalsTab,
  Integrations:   IntegrationsTab,
  Reports:        ReportsTab,
  Policies:       PoliciesTab,
  "AI Usage":     AIUsageTab,
  Settings:       SettingsPage,
};

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]           = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);

  const PageComponent = PAGE_MAP[page] ?? OverviewTab;

  return (
    <div className="flex overflow-hidden h-screen bg-nc-bg">
      <Sidebar active={page} setActive={setPage} collapsed={collapsed} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar active={page} setCollapsed={setCollapsed} />
        <main className="flex-1 overflow-y-auto p-6">
          <PageComponent key={page} />
        </main>
      </div>
    </div>
  );
}
