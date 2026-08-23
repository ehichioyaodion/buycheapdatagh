// Network metadata: brand colors, prefixes for auto-detection, and display info.
export const NETWORKS = [
  {
    id: "mtn",
    name: "MTN",
    tagline: "Widest coverage nationwide",
    color: "#FFCC00",
    textOn: "#14171F",
    ring: "ring-mtn",
    prefixes: ["024", "025", "053", "054", "055", "059"],
    validity: "90 days",
  },
  {
    id: "telecel",
    name: "Telecel",
    tagline: "Best value on big bundles",
    color: "#E4032E",
    textOn: "#FFFFFF",
    ring: "ring-telecel",
    prefixes: ["020", "050"],
    validity: "90 days",
  },
  {
    id: "at",
    name: "AirtelTigo",
    tagline: "Lowest entry-level prices",
    color: "#0B3FA6",
    textOn: "#FFFFFF",
    ring: "ring-at",
    prefixes: ["026", "056", "027", "057"],
    validity: "90 days",
  },
];

export function detectNetworkFromPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("233") ? "0" + digits.slice(3) : digits;
  const prefix = local.slice(0, 3);
  return NETWORKS.find((n) => n.prefixes.includes(prefix)) || null;
}
