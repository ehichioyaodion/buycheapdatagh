import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-ink-900/8 bg-ink-950">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-500 text-ink-950">
              <Zap className="h-4 w-4" strokeWidth={2.5} fill="currentColor" />
            </span>
            <span className="font-display text-[15px] font-700 text-cream">
              BuyCheapDataGH
            </span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-400">
            <a href="#bundles" className="hover:text-cream">
              Bundles
            </a>
            <a href="#how-it-works" className="hover:text-cream">
              How it works
            </a>
            <a href="#faq" className="hover:text-cream">
              FAQ
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} BuyCheapDataGH. Independent data
            reseller, not affiliated with MTN, Telecel or AirtelTigo.
          </p>
          <p>Made for Ghana 🇬🇭 — no account, ever.</p>
        </div>
      </div>
    </footer>
  );
}
