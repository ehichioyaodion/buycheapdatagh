const ITEMS = [
  { value: "GH₵5", label: "Cheapest bundle" },
  { value: "1h", label: "Average delivery" },
  { value: "3", label: "Networks supported" },
  { value: "0", label: "Accounts created" },
];

export default function TrustBar() {
  return (
    <div className="border-y border-ink-900/8 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-7 sm:grid-cols-4 sm:px-8">
        {ITEMS.map((item) => (
          <div key={item.label} className="text-center sm:text-left">
            <div className="font-display text-2xl font-700 tabular text-ink-950 sm:text-3xl">
              {item.value}
            </div>
            <div className="mt-0.5 text-xs text-ink-400">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
