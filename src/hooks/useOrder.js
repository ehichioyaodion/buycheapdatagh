import { useMemo, useState, useCallback, useRef } from "react";
import { NETWORKS, detectNetworkFromPhone } from "../data/networks";
import { BUNDLES } from "../data/bundles";
import { isValidGhPhone } from "../lib/format";
import { recordOrder } from "../lib/orders";
import PaystackPop from '@paystack/inline-js';

export function useOrder() {
  const [networkId, setNetworkId] = useState(NETWORKS[0].id);
  const [bundleId, setBundleId] = useState(null);
  const [phone, setPhone] = useState("");
  const [transactionID, setTransactionID] = useState(null);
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

  const paystackRef = useRef(null);
  if (!paystackRef.current) paystackRef.current = new PaystackPop();

  const submitOrder = useCallback(() => {
    if (!canCheckout) return;
    setStatus("paying");

    paystackRef.current.newTransaction({
      // Access the public key safely via Vite's environment system
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
      email: "customer@email.com",
      amount: bundle.price * 100, // Amount is specified in kobo/pesewas
      currency: "GHS",
      onSuccess: (transaction) => {
        setTransactionID(transaction.reference);

        // Save the order to Firestore so it shows up in the admin
        // dashboard. This never blocks or fails the checkout — the
        // customer has already paid via Paystack by this point.
        recordOrder({
          reference: transaction.reference,
          network,
          bundle,
          phone,
        });

        setTimeout(() => setStatus("success"), 1800);
      },
      onClose: () => {
        console.log("Payment window closed.");
      },
    });
  }, [canCheckout, bundle, network, phone]);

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
    transactionID,
  };
}
