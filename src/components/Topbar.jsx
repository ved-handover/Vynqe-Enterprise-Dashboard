import { Menu, Bell, RefreshCw, ChevronRight } from "lucide-react";

export default function Topbar({ active, setCollapsed }) {
  return (
    <div
      className="flex items-center justify-between h-14 px-5 shrink-0"
      style={{
        background: "var(--nc-surface)",
        borderBottom: "1px solid var(--nc-border)",
      }}
    >
      {/* Left: hamburger + breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="nc-btn-ghost !px-2 !py-2 !border-0"
          style={{ color: "var(--nc-secondary)" }}
        >
          <Menu size={16} />
        </button>
        <div className="flex items-center gap-1.5 text-[12.5px]">
          <span style={{ color: "var(--nc-muted)" }}>Vynqe</span>
          <ChevronRight size={12} style={{ color: "var(--nc-muted)" }} />
          <span className="font-medium" style={{ color: "var(--nc-text)" }}>{active}</span>
        </div>
      </div>

      {/* Right: sync + quota ring + bell */}
      <div className="flex items-center gap-2">
        {/* Sync status */}
        <div className="flex items-center gap-1.5 text-[11.5px]" style={{ color: "var(--nc-muted)" }}>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />
          <span>Live</span>
        </div>

        <div style={{ width: 1, height: 20, background: "var(--nc-border)", margin: "0 4px" }} />

        {/* AI quota mini ring */}
        <div className="flex items-center gap-1.5 text-[11.5px]" style={{ color: "var(--nc-secondary)" }}>
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="7" fill="none" stroke="var(--nc-border)" strokeWidth="2.5" />
            <circle
              cx="10" cy="10" r="7"
              fill="none"
              stroke="var(--nc-accent)"
              strokeWidth="2.5"
              strokeDasharray={`${2 * Math.PI * 7 * 0.61} ${2 * Math.PI * 7 * 0.39}`}
              strokeLinecap="round"
              transform="rotate(-90 10 10)"
            />
          </svg>
          <span>61%</span>
        </div>

        <button
          className="nc-btn-ghost !px-2 !py-2 !border-0"
          style={{ color: "var(--nc-secondary)" }}
        >
          <RefreshCw size={14} />
        </button>

        <button
          className="nc-btn-ghost !px-2 !py-2 !border-0 relative"
          style={{ color: "var(--nc-secondary)" }}
        >
          <Bell size={15} />
          <span
            className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500"
          />
        </button>
      </div>
    </div>
  );
}
