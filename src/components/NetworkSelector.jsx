import { Check } from "lucide-react";
import { NETWORKS } from "../data/networks";

export default function NetworkSelector({ networkId, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {NETWORKS.map((n) => {
        const active = n.id === networkId;
        return (
          <button
            key={n.id}
            type="button"
            onClick={() => onSelect(n.id)}
            aria-pressed={active}
            className={`group relative flex flex-col items-center gap-2.5 rounded-2xl border bg-white px-3 py-5 text-center transition-all duration-150 sm:py-6 ${
              active
                ? "border-transparent shadow-lift"
                : "border-ink-900/8 shadow-card hover:-translate-y-0.5 hover:shadow-lift"
            }`}
            style={
              active
                ? {
                    boxShadow: `0 0 0 2px ${n.color}, 0 16px 40px -12px rgba(13,15,20,0.18)`,
                  }
                : undefined
            }
          >
            {active && (
              <span
                className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full text-ink-950"
                style={{ background: n.color }}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            )}
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl text-[15px] font-800 sm:h-12 sm:w-12"
              style={{ background: n.color, color: n.textOn }}
            >
              {n.id === "at" ? "AT" : n.name.slice(0, 3)}
            </span>
            <span>
              <span className="block font-display text-sm font-700 text-ink-950 sm:text-base">
                {n.name}
              </span>
              <span className="mt-0.5 hidden text-[11px] leading-tight text-ink-400 sm:block">
                {n.tagline}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
