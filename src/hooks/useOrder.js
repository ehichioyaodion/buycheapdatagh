import { useMemo, useState, useCallback } from "react";
import { NETWORKS, detectNetworkFromPhone } from "../data/networks";
import { BUNDLES } from "../data/bundles";
import { isValidGhPhone } from "../lib/format";

export function useOrder() {
  const [networkId, setNetworkId] = useState(NETWORKS[0].id);
  const [bundleId, setBundleId] = useState(null);
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle"); // idle | paying | success

  const network = useMemo(
    () => NETWORKS.find((n) => n.id === networkId) || NETWORKS[0],
    [networkId],
  );

  const bundles = BUNDLES[networkId] || [];

  const bundle = useMemo(
    () => bundles.find((b) => b.id === bundleId) || null,
    [bundles, bundleId],
  );

  const detected = useMemo(() => detectNetworkFromPhone(phone), [phone]);
  const phoneValid = isValidGhPhone(phone);
  const phoneMismatch = phoneValid && detected && detected.id !== networkId;

  const selectNetwork = useCallback((id) => {
    setNetworkId(id);
    setBundleId(null);
  }, []);

  const canCheckout = Boolean(bundle && phoneValid && status === "idle");

  const reset = useCallback(() => {
    setBundleId(null);
    setPhone("");
    setStatus("idle");
  }, []);

  const submitOrder = useCallback(() => {
    if (!canCheckout) return;
    setStatus("paying");
    setTimeout(() => setStatus("success"), 1800);
  }, [canCheckout]);

  return {
    network,
    networkId,
    selectNetwork,
    bundles,
    bundle,
    bundleId,
    setBundleId,
    phone,
    setPhone,
    phoneValid,
    detected,
    phoneMismatch,
    status,
    setStatus,
    canCheckout,
    submitOrder,
    reset,
  };
}
