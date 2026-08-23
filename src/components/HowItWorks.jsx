import { Hash, Wallet2, PackageCheck } from "lucide-react";

const STEPS = [
  {
    icon: Hash,
    title: "Enter a number",
    body: "Type any Ghanaian mobile number — yours or someone else's. No account, no OTP, no profile to build.",
  },
  {
    icon: Wallet2,
    title: "Pay your way",
    body: "Mobile Money on any network, or a card. The price shown is the price you pay — no hidden fees at checkout.",
  },
  {
    icon: PackageCheck,
    title: "Data lands instantly",
    body: "Bundles activate in under a minute. Come back any time — nothing to log into, nothing to remember.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2 className="font-display text-2xl font-700 text-ink-950 sm:text-3xl">
        Three steps. No account, ever.
      </h2>
      <p className="mt-2 max-w-md text-sm text-ink-400 sm:text-[15px]">
        Most data sites make you register before you can buy. We skip that
        entirely — pick, pay, done.
      </p>

      <div className="mt-9 grid gap-5 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <div
            key={title}
            className="relative rounded-2xl border border-ink-900/8 bg-white p-5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
              <Icon className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <span className="absolute right-5 top-5 font-mono text-xs text-ink-400 tabular">
              0{i + 1}
            </span>
            <h3 className="mt-4 font-display text-base font-700 text-ink-950">
              {title}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-400">
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
