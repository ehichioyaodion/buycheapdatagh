import { formatGHS } from "../lib/format";
import { perGB } from "../data/bundles";

export default function BundleCard({ bundle, selected, accent, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(bundle.id)}
      aria-pressed={selected}
      className={`relative flex flex-col items-start gap-1 rounded-2xl border bg-white px-4 py-4 text-left transition-all duration-150 ${
        selected
          ? "border-transparent shadow-lift"
          : "border-ink-900/8 shadow-card hover:-translate-y-0.5 hover:border-ink-900/15"
      }`}
      style={
        selected
          ? {
              boxShadow: `0 0 0 2px ${accent}, 0 12px 28px -10px rgba(13,15,20,0.2)`,
            }
          : undefined
      }
    >
      {bundle.popular && (
        <span className="absolute -top-2.5 right-3 rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-700 uppercase tracking-wide text-ink-950">
          Popular
        </span>
      )}
      <span className="font-display text-xl font-700 text-ink-950 tabular">
        {bundle.size}
      </span>
      <span className="font-mono text-[15px] font-600 text-ink-800 tabular">
        {formatGHS(bundle.price)}
      </span>
      <span className="text-[11px] text-ink-400 tabular">
        GH₵{perGB(bundle)}/GB
      </span>
    </button>
  );
}
