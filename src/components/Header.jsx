import { Zap, ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-900/5 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-950 text-gold-400">
            <Zap className="h-5 w-5" strokeWidth={2.5} fill="currentColor" />
          </span>
          <span className="font-display text-[19px] font-700 tracking-tight text-ink-950">
            BuyCheap<span className="text-gold-600">Data</span>GH
          </span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-ink-600 sm:flex">
          <a href="#bundles" className="transition-colors hover:text-ink-950">
            Bundles
          </a>
          <a
            href="#how-it-works"
            className="transition-colors hover:text-ink-950"
          >
            How it works
          </a>
          <a href="#faq" className="transition-colors hover:text-ink-950">
            FAQ
          </a>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-ink-950 py-1.5 pl-3 pr-3.5 text-xs font-semibold text-cream">
          <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
          No sign up
        </div>
      </div>
    </header>
  );
}
