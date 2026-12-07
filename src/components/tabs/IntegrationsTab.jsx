import { INTEGRATIONS } from "../../data/data";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const healthType = (h) => {
  if (h === "healthy") return "green";
  if (h === "degraded") return "amber";
  return "red";
};

export default function IntegrationsTab() {
  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Integrations
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Connection health, sync status, and data pipeline monitoring
        </p>
      </div>

      <div className="nc-card overflow-hidden">
        <table>
          <thead>
            <tr>
              <th>Integration</th>
              <th>Type</th>
              <th>Health</th>
              <th>Last Sync</th>
              <th>Frequency</th>
              <th>Records</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {INTEGRATIONS.map((i) => (
              <tr key={i.id}>
                <td className="font-semibold">{i.name}</td>
                <td><Tag type="muted">{i.type}</Tag></td>
                <td><Tag type={healthType(i.health)}>{i.health}</Tag></td>
                <td className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>{i.lastSync}</td>
                <td className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>{i.freq}</td>
                <td className="nc-mono">{i.records.toLocaleString()}</td>
                <td>
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        i.status === "connected" ? "bg-emerald-400" : "bg-red-400"
                      }`}
                    />
                    <span className="text-[12px]" style={{ color: "var(--nc-secondary)" }}>
                      {i.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
