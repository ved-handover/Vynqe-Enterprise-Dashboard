import DecisionTable from "../../components/DecisionTable";

export default function DecisionsTab() {
  return (
    <div className="flex flex-col gap-5 appear">
      <div>
        <h1 className="font-display text-[22px] font-bold tracking-tight" style={{ color: "var(--nc-text)" }}>
          Decisions
        </h1>
        <p className="text-[12.5px] mt-0.5" style={{ color: "var(--nc-secondary)" }}>
          Full decision log with search, filtering, and inline inspection
        </p>
      </div>
      <div className="nc-card p-4">
        <DecisionTable />
      </div>
    </div>
  );
}
