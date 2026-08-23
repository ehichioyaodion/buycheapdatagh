import BundleCard from "./BundleCard";

export default function BundleGrid({ bundles, bundleId, onSelect, accent }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
      {bundles.map((b) => (
        <BundleCard
          key={b.id}
          bundle={b}
          selected={b.id === bundleId}
          accent={accent}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
