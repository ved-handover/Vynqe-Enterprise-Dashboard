export default function ChartCard({ title, sub, right, children, className = "" }) {
  return (
    <div className={`nc-card p-4 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="font-display text-[13.5px] font-bold" style={{ color: "var(--nc-text)" }}>{title}</div>
          {sub && <div className="text-[11.5px] mt-0.5" style={{ color: "var(--nc-muted)" }}>{sub}</div>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}
