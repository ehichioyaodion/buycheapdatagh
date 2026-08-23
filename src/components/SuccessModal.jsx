import { CheckCircle2, X } from "lucide-react";
import { formatGHS, formatPhoneDisplay } from "../lib/format";

export default function SuccessModal({ order }) {
  const { status, bundle, network, phone, reset } = order;
  if (status !== "success" || !bundle) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/50 backdrop-blur-sm sm:items-center">
      <div className="w-full max-w-sm animate-slideUp rounded-t-3xl bg-white p-6 shadow-lift sm:rounded-3xl">
        <div className="flex justify-end">
          <button
            onClick={reset}
            aria-label="Close"
            className="rounded-full p-1 text-ink-400 hover:bg-ink-900/5 hover:text-ink-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint/10 text-mint">
            <CheckCircle2 className="h-8 w-8" strokeWidth={2} />
          </span>
          <h3 className="mt-4 font-display text-xl font-700 text-ink-950">
            Data delivered
          </h3>
          <p className="mt-1.5 text-sm text-ink-400">
            {bundle.size} sent to {network.name} · 0
            {formatPhoneDisplay(phone).replace(/\s/g, " ")}
          </p>

          <div className="mt-5 w-full space-y-2 rounded-xl bg-cream px-4 py-3.5 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-ink-400">Bundle</span>
              <span className="font-medium text-ink-950">
                {bundle.size} · {network.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-400">Amount paid</span>
              <span className="font-mono font-600 text-ink-950 tabular">
                {formatGHS(bundle.price)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-400">Reference</span>
              <span className="font-mono text-xs text-ink-600">
                BCD-{Math.random().toString(36).slice(2, 8).toUpperCase()}
              </span>
            </div>
          </div>

          <button
            onClick={reset}
            className="mt-5 w-full rounded-xl bg-ink-950 py-3 font-display text-sm font-700 text-cream hover:bg-ink-800"
          >
            Buy another bundle
          </button>
        </div>
      </div>
    </div>
  );
}
