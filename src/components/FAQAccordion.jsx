import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Do I need to create an account?",
    a: "No. Enter the recipient's number, choose a bundle, and pay. There's no sign up, no password, and nothing saved to a profile.",
  },
  {
    q: "Can I buy data for someone else's number?",
    a: "Yes. Just enter their number instead of your own at checkout — that's a core feature, not a workaround.",
  },
  {
    q: "How long does delivery take?",
    a: "Most bundles activate in 10–60 seconds after payment confirms. You'll see the order marked as delivered on screen.",
  },
  {
    q: "Which payment methods work?",
    a: "MTN Mobile Money, Telecel Cash, AirtelTigo Money, and debit or credit cards — pick whichever is easiest, regardless of the network you're topping up.",
  },
  {
    q: "How long is a bundle valid for?",
    a: "All bundles on this page carry a 90-day validity window from the moment they're activated on the recipient's line.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h2 className="font-display text-2xl font-700 text-ink-950 sm:text-3xl">
        Frequently asked
      </h2>

      <div className="mt-7 divide-y divide-ink-900/8 rounded-2xl border border-ink-900/8 bg-white">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="text-[14.5px] font-semibold text-ink-950">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <p className="px-5 pb-4 text-[13.5px] leading-relaxed text-ink-400">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
