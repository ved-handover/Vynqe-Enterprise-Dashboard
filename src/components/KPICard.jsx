export default function KPICard({ label, value, sub, icon: Icon, iconBg = "bg-indigo-50", iconColor = "text-indigo-600", trend }) {
  return (
    <div className="nc-card p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${iconBg}`}>
          {Icon && <Icon size={15} className={iconColor} />}
        </div>
        {trend !== undefined && (
          <span
            className={`text-[11px] font-semibold ${trend >= 0 ? "text-emerald-600" : "text-red-500"}`}
          >
            {trend >= 0 ? "+" : ""}{trend}%
          </span>
        )}
      </div>
      <div>
        <div className="stat-num">{value}</div>
        <div className="stat-label mt-1">{label}</div>
        {sub && <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-muted)" }}>{sub}</div>}
      </div>
    </div>
  );
}
