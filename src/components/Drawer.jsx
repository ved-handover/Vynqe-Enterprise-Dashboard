import { X } from "lucide-react";

export default function Drawer({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <>
      <div className="nc-drawer-bg" onClick={onClose} />
      <div className="nc-drawer">
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: "1px solid var(--nc-border)" }}
        >
          <span className="font-display text-[14px] font-bold" style={{ color: "var(--nc-text)" }}>{title}</span>
          <button className="nc-btn-ghost !px-2 !py-2 !border-0" onClick={onClose}>
            <X size={15} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {children}
        </div>
      </div>
    </>
  );
}
