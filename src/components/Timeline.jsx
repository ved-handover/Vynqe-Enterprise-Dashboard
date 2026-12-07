import { catColor } from "../utils/helpers.js";

const Tag = ({ type, children }) => <span className={`nc-tag nc-tag-${type}`}>{children}</span>;

export default function Timeline({ items }) {
  return (
    <div className="flex flex-col">
      {items.map((item, i) => (
        <div key={item.id} className="flex gap-3">
          {/* Line */}
          <div className="flex flex-col items-center">
            <div
              className="w-2 h-2 rounded-full mt-1 shrink-0"
              style={{ background: "var(--nc-accent)" }}
            />
            {i < items.length - 1 && (
              <div className="flex-1 w-px mt-1" style={{ background: "var(--nc-border)", minHeight: 24 }} />
            )}
          </div>
          {/* Content */}
          <div className="pb-4 flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-[12px] font-semibold" style={{ color: "var(--nc-text)" }}>{item.type}</span>
              <Tag type={catColor(item.cat)}>{item.cat}</Tag>
              <span className="text-[11px] ml-auto" style={{ color: "var(--nc-muted)" }}>{item.time}</span>
            </div>
            <div className="text-[11.5px]" style={{ color: "var(--nc-secondary)" }}>{item.desc}</div>
            <div className="text-[11px] mt-0.5" style={{ color: "var(--nc-muted)" }}>by {item.actor}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
