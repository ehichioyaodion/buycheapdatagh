import { Loader2, ShieldCheck } from "lucide-react";
import { formatGHS } from "../lib/format";
import PhoneInput from "./PhoneInput";

export default function OrderSummary({ order }) {
  const {
    network,
    bundle,
    phone,
    setPhone,
    detected,
    phoneMismatch,
    phoneValid,
    canCheckout,
    submitOrder,
    status,
  } = order;

  return (
    <>
      <div id="checkout-anchor" className="flex pb-20"></div>
      <div className="rounded-3xl border border-ink-900/8 bg-white p-5 shadow-lift sm:p-6">
        <h3 className="font-display text-lg font-700 text-ink-950">
          Order summary
        </h3>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-cream px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-800"
              style={{ background: network.color, color: network.textOn }}
            >
              {network.id === "at" ? "AT" : network.name.slice(0, 3)}
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-ink-950">
                {network.name}
              </div>
              <div className="text-[11px] text-ink-400">
                {bundle ? bundle.size : "No bundle selected"}
              </div>
            </div>
          </div>
          <div className="font-mono text-lg font-700 tabular text-ink-950">
            {bundle ? formatGHS(bundle.price) : "—"}
          </div>
        </div>

        <div className="mt-5 space-y-5">
          <PhoneInput
            phone={phone}
            onChange={setPhone}
            detected={detected}
            phoneMismatch={phoneMismatch}
            phoneValid={phoneValid}
          />
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-dashed border-ink-900/10 pt-4 text-sm">
          <span className="text-ink-400">Validity</span>
          <span className="font-medium text-ink-800">{network.validity}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-ink-400">Delivery</span>
          <span className="font-medium text-mint">Instant, no account</span>
        </div>

        <button
          type="button"
          disabled={!canCheckout}
          onClick={submitOrder}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 py-3.5 font-display text-[15px] font-700 text-ink-950 transition-all enabled:hover:bg-gold-400 enabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {status === "paying" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing payment…
            </>
          ) : bundle ? (
            `Pay ${formatGHS(bundle.price)}`
          ) : (
            "Select a bundle"
          )}
        </button>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Secured checkout. No password, no profile, ever.
        </p>
      </div>
    </>
  );
}
