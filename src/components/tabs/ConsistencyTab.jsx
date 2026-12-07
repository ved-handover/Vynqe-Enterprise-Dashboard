import { CONSISTENCY_SEGMENTS, DRIFT_TREND } from "../../data/data";
import { progressColor } from "../../utils/helpers";
import ChartCard from "../../components/ChartCard";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, ReferenceLine,
} from "recharts";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

const Tt = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="nc-tooltip">
      <div className="text-[10px] font-semibold text-white/40 mb-1.5 uppercase tracking-widest">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-[11.5px] mb-0.5">
          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.color }} />
          <span className="text-white/50">{p.name}</span>
          <span className="font-semibold ml-auto pl-3">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const statusTag = (s) => {
  if (s === "stable") return <Tag type="green">Stable</Tag>;
  if (s === "drifting") return <Tag type="amber">Drifting</Tag>;
  return <Tag type="red">Alert</Tag>;
};

export default function ConsistencyTab() {
  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Consistency
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Segment-level drift diagnostics and baseline variance analysis
        </p>
      </div>

      {/* Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {CONSISTENCY_SEGMENTS.map((seg) => (
          <div key={seg.name} className="nc-card p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-display text-[13.5px] font-bold" style={{ color: "var(--nc-text)" }}>{seg.name}</div>
                <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-muted)" }}>
                  Baseline: {seg.baseline}% · Current: {seg.score}%
                </div>
              </div>
              {statusTag(seg.status)}
            </div>

            <div className="flex items-center justify-between mb-1.5">
              <span className="stat-label">Consistency Score</span>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11.5px] font-semibold ${seg.delta >= 0 ? "text-emerald-600" : "text-red-500"}`}
                >
                  {seg.delta >= 0 ? "+" : ""}{seg.delta}%
                </span>
                <span className="text-[13px] font-bold" style={{ color: "var(--nc-text)" }}>{seg.score}%</span>
              </div>
            </div>
            <div className="nc-progress-track">
              <div
                className={`nc-progress-fill ${progressColor(seg.score)}`}
                style={{ width: `${seg.score}%` }}
              />
            </div>

            {/* Insight */}
            {seg.status !== "stable" && (
              <div
                className="mt-3 p-2.5 rounded-xl text-[11.5px]"
                style={{
                  background: seg.status === "alert" ? "#FEF2F2" : "#FFFBEB",
                  color: seg.status === "alert" ? "#B91C1C" : "#B45309",
                  border: `1px solid ${seg.status === "alert" ? "#FEE2E2" : "#FEF3C7"}`,
                }}
              >
                {seg.status === "alert"
                  ? `Consistency dropped ${Math.abs(seg.delta)}% below baseline — review segment rules`
                  : `Minor drift detected — monitoring in progress`}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Drift chart */}
      <ChartCard title="Drift Index" sub="8-week drift score vs 5% threshold">
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={DRIFT_TREND} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="driftGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis dataKey="t" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} domain={[0, 10]} />
            <Tooltip content={<Tt />} />
            <ReferenceLine y={5} stroke="#EF4444" strokeDasharray="4 4" strokeWidth={1.5} />
            <Area type="monotone" dataKey="drift" name="Drift Index" stroke="#F59E0B" strokeWidth={2.5} fill="url(#driftGrad)" dot={{ r: 3.5, fill: "#F59E0B", stroke: "#fff", strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Operational insight cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { title: "Segments Within Baseline", value: "3 / 5", color: "text-emerald-600", bg: "bg-emerald-50" },
          { title: "Max Observed Drift", value: "6.1%", color: "text-amber-600", bg: "bg-amber-50" },
          { title: "Avg Consistency Score", value: "85%", color: "text-indigo-600", bg: "bg-indigo-50" },
        ].map((card) => (
          <div key={card.title} className="nc-card p-4">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.bg} mb-3`}>
              <div className={`w-3 h-3 rounded-full ${card.color.replace("text-", "bg-")}`} />
            </div>
            <div className={`text-[22px] font-bold font-display ${card.color}`}>{card.value}</div>
            <div className="stat-label mt-1">{card.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
