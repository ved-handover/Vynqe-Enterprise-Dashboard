import { Shield, Activity, Users, AlertTriangle } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, ReferenceLine,
} from "recharts";
import KPICard from "../../components/KPICard";
import ChartCard from "../../components/ChartCard";
import SignalsPanel from "../../components/SignalsPanel";
import { STABILITY_TREND, TIMELINE, DECISIONS, CLIENTS } from "../../data/data";

const Tt = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="nc-tooltip">
      <div className="text-[10px] font-semibold text-white/40 mb-1.5 uppercase tracking-widest">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-[11.5px] mb-0.5 last:mb-0">
          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.color }} />
          <span className="text-white/50">{p.name}</span>
          <span className="font-semibold ml-auto pl-3">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function OverviewTab() {
  const totalFlows = CLIENTS.reduce((a, c) => a + c.flows, 0);
  const avgStability = Math.round(CLIENTS.reduce((a, c) => a + c.stability, 0) / CLIENTS.length);
  const openSignals = CLIENTS.reduce((a, c) => a + c.signals, 0);
  const latestDecisions = DECISIONS.slice(0, 5);

  return (
    <div className="flex flex-col gap-5 appear">
      {/* Header */}
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Decision Operations
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Platform overview · Last updated just now
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Decision Stability"
          value={`${avgStability}%`}
          sub="Avg across 6 clients"
          icon={Shield}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
          trend={+2}
        />
        <KPICard
          label="Total Flows"
          value={totalFlows.toLocaleString()}
          sub="Last 8 weeks"
          icon={Activity}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
          trend={+6}
        />
        <KPICard
          label="Clients Active"
          value={CLIENTS.length}
          sub="2 require attention"
          icon={Users}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
        />
        <KPICard
          label="Open Signals"
          value={openSignals}
          sub="2 High severity"
          icon={AlertTriangle}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
          trend={-3}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartCard title="Stability Trend" sub="8-week consistency score vs baseline">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={STABILITY_TREND} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="stabGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B4FA8" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3B4FA8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
                <XAxis dataKey="t" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} domain={[75, 100]} />
                <Tooltip content={<Tt />} />
                <ReferenceLine y={85} stroke="#F59E0B" strokeDasharray="4 4" strokeWidth={1.5} />
                <Area type="monotone" dataKey="base" name="Baseline" stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="4 4" fill="none" dot={false} />
                <Area type="monotone" dataKey="score" name="Stability" stroke="#3B4FA8" strokeWidth={2.5} fill="url(#stabGrad)" dot={{ r: 3.5, fill: "#3B4FA8", stroke: "#fff", strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div>
          <ChartCard title="Active Signals" sub="Open & reviewing">
            <SignalsPanel limit={3} />
          </ChartCard>
        </div>
      </div>

      {/* Bottom row: decision spotlight + timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Live decision spotlight */}
        <ChartCard
          title="Live Decision Spotlight"
          sub="Most recent decisions"
          right={<div className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--nc-muted)" }}><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />Live</div>}
        >
          <div className="flex flex-col gap-1.5">
            {latestDecisions.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between p-2.5 rounded-xl"
                style={{ background: "var(--nc-surface-alt)" }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="nc-mono shrink-0">{d.id}</span>
                  <span className="text-[12px] truncate" style={{ color: "var(--nc-secondary)" }}>{d.client} · {d.type}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`nc-tag ${d.status === "Verified" ? "nc-tag-green" : "nc-tag-red"}`}
                  >
                    {d.status}
                  </span>
                  <span className="text-[11px]" style={{ color: "var(--nc-muted)" }}>
                    {Math.round(d.confidence * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Decision volume chart */}
        <ChartCard title="Decision Volume" sub="8-week verified vs interrupted">
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={TIMELINE} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="verGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34D399" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
              <Tooltip content={<Tt />} />
              <Area type="monotone" dataKey="verified" name="Verified" stroke="#34D399" strokeWidth={2} fill="url(#verGrad)" dot={false} />
              <Area type="monotone" dataKey="interrupted" name="Interrupted" stroke="#F87171" strokeWidth={1.5} fill="none" dot={false} strokeDasharray="4 3" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
