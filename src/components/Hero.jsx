import { Timer, Wallet, UserX } from "lucide-react";

const STATS = [
  { icon: Timer, label: "Avg. delivery", value: "< 1h" },
  { icon: Wallet, label: "Starting from", value: "GH₵5" },
  { icon: UserX, label: "Account needed", value: "None" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div
        className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #F4B400, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #0B3FA6, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gold-300">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-gold-400" />
          MTN · Telecel · AirtelTigo — live prices
        </div>

        <h1 className="mt-5 max-w-xl font-display text-[2.5rem] font-700 leading-[1.05] tracking-tight text-cream sm:text-6xl">
          Buy data, <span className="text-gold-400">no account</span> required.
        </h1>

        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-200 sm:text-base">
          Enter a phone number, pick a bundle, pay with Mobile Money or card.
          Data lands in under an hour — every time, no login screen in sight.
        </p>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
          {STATS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-gold-400">
                <Icon className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <div className="leading-tight">
                <div className="font-mono text-sm font-600 text-cream">
                  {value}
                </div>
                <div className="text-xs text-ink-400">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
