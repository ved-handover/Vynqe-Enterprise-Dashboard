import { NAV } from "../data/data.js";
import { Layers } from "lucide-react";
import * as LucideIcons from "lucide-react";

const Icon = ({ name, size = 14, className = "" }) => {
  const Comp = LucideIcons[name];
  return Comp ? <Comp size={size} className={className} /> : null;
};

export default function Sidebar({ active, setActive, collapsed }) {
  const groups = ["Core", "Governance", "System"];

  return (
    <div
      className="flex flex-col h-screen sticky top-0 shrink-0 overflow-hidden sidebar-transition"
      style={{
        width: collapsed ? 56 : 224,
        background: "var(--nc-sidebar)",
        borderRight: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center min-h-[56px]"
        style={{
          padding: collapsed ? "0" : "0 14px",
          justifyContent: collapsed ? "center" : "flex-start",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "var(--nc-accent)", boxShadow: "0 2px 8px rgba(59,79,168,0.4)" }}
            >
              <Layers size={13} className="text-white" />
            </div>
            <span className="font-display text-[15px] font-bold tracking-tight" style={{ color: "rgba(255,255,255,0.85)" }}>
              Vynqe
            </span>
          </div>
        ) : (
          <div
            className="w-7 h-7 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(59,79,168,0.6)" }}
          >
            <Layers size={13} className="text-white" />
          </div>
        )}
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-2 px-1.5">
        {groups.map((g) => {
          const items = NAV.filter((n) => n.g === g);
          return (
            <div key={g}>
              {!collapsed && <div className="sidebar-section-label">{g}</div>}
              {collapsed && <div className="h-3" />}
              {items.map((item) => (
                <div
                  key={item.l}
                  className={`nav-item mb-0.5 ${active === item.l ? "active" : ""}`}
                  onClick={() => setActive(item.l)}
                  title={collapsed ? item.l : undefined}
                  style={{
                    justifyContent: collapsed ? "center" : "flex-start",
                    padding: collapsed ? "8px 0" : undefined,
                  }}
                >
                  <Icon
                    name={item.icon}
                    size={14}
                    className={active === item.l ? "text-indigo-300" : ""}
                    style={active !== item.l ? { color: "rgba(255,255,255,0.35)" } : {}}
                  />
                  {!collapsed && <span className="flex-1">{item.l}</span>}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* User footer */}
      <div
        className="flex items-center gap-2"
        style={{
          padding: collapsed ? "12px 0" : "12px 14px",
          justifyContent: collapsed ? "center" : "flex-start",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold"
          style={{ background: "rgba(59,79,168,0.5)", color: "#C7D2FE" }}
        >
          VA
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <div className="text-[11.5px] font-medium truncate" style={{ color: "rgba(255,255,255,0.7)" }}>
              Vynqe Admin
            </div>
            <div className="text-[10px] truncate" style={{ color: "rgba(255,255,255,0.28)" }}>
              admin@vynqe.io
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
