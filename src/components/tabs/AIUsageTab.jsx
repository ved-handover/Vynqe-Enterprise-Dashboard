import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell, ComposedChart, Line,
} from "recharts";
import ChartCard from "../../components/ChartCard";
import {
  TOKEN_USAGE_WEEKLY, TOKEN_BY_CLIENT, TOKEN_BY_TYPE, TOKEN_RATE_TREND,
} from "../../data/data";
import { fmtM } from "../../utils/helpers";

const PIE_COLORS = ["#3B4FA8", "#6B85E0", "#34D399", "#FBBF24", "#F87171"];

const Tt = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="nc-tooltip">
      <div className="text-[10px] font-semibold text-white/40 mb-1.5 uppercase tracking-widest">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-[11.5px] mb-0.5">
          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.color || p.fill }} />
          <span className="text-white/50">{p.name}</span>
          <span className="font-semibold ml-auto pl-3">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

// Quota ring
function QuotaRing({ used, total, label }) {
  const pct = Math.round((used / total) * 100);
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = circ * (pct / 100);
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r={r} fill="none" stroke="var(--nc-border)" strokeWidth="10" />
        <circle
          cx="65" cy="65" r={r}
          fill="none"
          stroke="var(--nc-accent)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`}
          transform="rotate(-90 65 65)"
        />
        <text x="65" y="60" textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="Syne,sans-serif" fill="var(--nc-text)">
          {pct}%
        </text>
        <text x="65" y="78" textAnchor="middle" fontSize="11" fill="var(--nc-muted)" fontFamily="Space Grotesk,sans-serif">
          {label}
        </text>
      </svg>
    </div>
  );
}

export default function AIUsageTab() {
  const totalUsed = TOKEN_BY_CLIENT.reduce((a, c) => a + c.tokens, 0);
  const totalBudget = TOKEN_BY_CLIENT.reduce((a, c) => a + c.budget, 0);

  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          AI Usage
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Token consumption, budget tracking, and model efficiency metrics
        </p>
      </div>

      {/* Top row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Quota ring */}
        <div className="nc-card p-4 flex flex-col items-center justify-center">
          <QuotaRing used={totalUsed} total={totalBudget} label="Budget Used" />
          <div className="text-[12px] mt-2" style={{ color: "var(--nc-secondary)" }}>
            {totalUsed.toFixed(1)}M / {totalBudget.toFixed(1)}M tokens
          </div>
        </div>

        {/* KPI cards */}
        {[
          { label: "Total Tokens Used", value: `${totalUsed.toFixed(1)}M`, sub: "This month" },
          { label: "Cache Hit Rate", value: "48%", sub: "W8 peak" },
          { label: "Avg Tokens/Decision", value: "6,700", sub: "W8 average" },
        ].map((c) => (
          <div key={c.label} className="nc-card p-4 flex flex-col justify-center">
            <div className="stat-num">{c.value}</div>
            <div className="stat-label mt-1">{c.label}</div>
            <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-muted)" }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Weekly Token Volume" sub="Total tokens consumed per week (millions)">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={TOKEN_USAGE_WEEKLY} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
              <Tooltip content={<Tt />} />
              <Bar dataKey="promptT" name="Prompt" stackId="a" fill="#3B4FA8" radius={[0,0,0,0]} />
              <Bar dataKey="completionT" name="Completion" stackId="a" fill="#6B85E0" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Decision Type Distribution" sub="Token allocation by workflow type">
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie
                  data={TOKEN_BY_TYPE}
                  cx="50%" cy="50%"
                  innerRadius={45} outerRadius={72}
                  dataKey="pct"
                  nameKey="type"
                  strokeWidth={0}
                >
                  {TOKEN_BY_TYPE.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => `${v}%`}
                  contentStyle={{ background: "#141413", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12 }}
                  itemStyle={{ color: "rgba(255,255,255,0.85)", fontSize: 11.5 }}
                  labelStyle={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1.5 flex-1">
              {TOKEN_BY_TYPE.map((d, i) => (
                <div key={d.type} className="flex items-center gap-2 text-[11.5px]">
                  <div className="w-2 h-2 rounded-sm shrink-0" style={{ background: PIE_COLORS[i] }} />
                  <span className="flex-1 truncate" style={{ color: "var(--nc-secondary)" }}>{d.type}</span>
                  <span className="font-semibold" style={{ color: "var(--nc-text)" }}>{d.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Per client budget */}
      <ChartCard title="Token Budget by Client" sub="Used vs allocated budget (millions)">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={TOKEN_BY_CLIENT} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis dataKey="client" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
            <Tooltip content={<Tt />} />
            <Bar dataKey="budget" name="Budget" fill="rgba(0,0,0,0.06)" radius={[4,4,0,0]} />
            <Bar dataKey="tokens" name="Used" fill="#3B4FA8" radius={[4,4,0,0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Rate trend */}
      <ChartCard title="Tokens/Decision & Cache Hit Rate" sub="Efficiency trend over 8 weeks">
        <ResponsiveContainer width="100%" height={160}>
          <ComposedChart data={TOKEN_RATE_TREND} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis dataKey="t" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="l" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 11, fill: "#A3A39B" }} axisLine={false} tickLine={false} domain={[0, 60]} />
            <Tooltip content={<Tt />} />
            <Bar yAxisId="l" dataKey="perDecision" name="Tokens/Decision" fill="#EDE9FE" radius={[4,4,0,0]} maxBarSize={26} />
            <Line yAxisId="r" type="monotone" dataKey="cached" name="Cache Hit %" stroke="#34D399" strokeWidth={2.5} dot={{ r: 3.5, fill: "#34D399", stroke: "#fff", strokeWidth: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
