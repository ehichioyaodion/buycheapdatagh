import NetworkSelector from "./NetworkSelector";
import BundleGrid from "./BundleGrid";
import OrderSummary from "./OrderSummary";

export default function BuySection({ order }) {
  return (
    <section
      id="bundles"
      className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
        <div>
          <div className="mb-5">
            <h2 className="font-display text-2xl font-700 text-ink-950 sm:text-3xl">
              1. Choose a network
            </h2>
          </div>
          <NetworkSelector
            networkId={order.networkId}
            onSelect={order.selectNetwork}
          />

          <div className="mb-5 mt-9 flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-700 text-ink-950 sm:text-3xl">
              2. Pick a bundle
            </h2>
            <span className="font-mono text-xs text-ink-400 tabular">
              {order.bundles.length} plans
            </span>
          </div>
          <BundleGrid
            bundles={order.bundles}
            bundleId={order.bundleId}
            onSelect={order.setBundleId}
            accent={order.network.color}
          />
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="mb-5 hidden lg:block">
            <h2 className="font-display text-2xl font-700 text-ink-950 sm:text-3xl">
              3. Checkout
            </h2>
          </div>
          <OrderSummary order={order} />
        </div>
      </div>

      <MobileStickyBar order={order} />
    </section>
  );
}

function MobileStickyBar({ order }) {
  if (!order.bundle) return null;
  return (
    <div className="fixed inset-x-0 bottom-1 z-30 border-t border-ink-900/10 bg-white/95 px-7 py-5 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between text-sm">
        <div>
          <div className="font-display text-base font-700 text-ink-950">
            {order.bundle.size} · {order.network.name}
          </div>
          <div className="font-mono text-xs text-ink-400 tabular">
            GH₵{order.bundle.price.toFixed(2)}
          </div>
        </div>
        <a
          href="#checkout-anchor"
          className="rounded-lg bg-gold-500 px-4 py-2.5 font-display text-sm font-700 text-ink-950"
        >
          Continue
        </a>
      </div>
    </div>
  );
}
