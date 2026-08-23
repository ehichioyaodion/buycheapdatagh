import { Smartphone, AlertTriangle } from "lucide-react";
import { formatPhoneDisplay } from "../lib/format";

export default function PhoneInput({
  phone,
  onChange,
  detected,
  phoneMismatch,
  phoneValid,
}) {
  return (
    <div>
      <label
        htmlFor="phone"
        className="mb-1.5 block text-sm font-medium text-ink-700"
      >
        Recipient number
      </label>
      <div
        className={`flex items-center gap-2.5 rounded-xl border bg-white px-3.5 py-3 transition-colors ${
          phoneMismatch
            ? "border-amber-400"
            : phone && phoneValid
              ? "border-mint"
              : "border-ink-900/10 focus-within:border-ink-900/30"
        }`}
      >
        <Smartphone className="h-4 w-4 shrink-0 text-ink-400" />
        <span className="text-sm font-medium text-ink-400">+233</span>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="024 123 4567"
          value={formatPhoneDisplay(phone)}
          onChange={(e) =>
            onChange(e.target.value.replace(/\D/g, "").slice(0, 10))
          }
          className="w-full bg-transparent font-mono text-[15px] tracking-wide text-ink-950 outline-none placeholder:text-ink-400/60"
        />
        {detected && (
          <span
            className="shrink-0 rounded-md px-2 py-1 text-[11px] font-700"
            style={{ background: detected.color, color: detected.textOn }}
          >
            {detected.name}
          </span>
        )}
      </div>
      {phoneMismatch && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-600">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          This looks like a {detected.name} number — switch network above, or
          continue if that's intended.
        </p>
      )}
      <p className="mt-1.5 text-xs text-ink-400">
        You can buy for any number, including someone else's.
      </p>
    </div>
  );
}
