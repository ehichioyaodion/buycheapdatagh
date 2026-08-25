import { useMemo, useState, useCallback } from "react";
import { NETWORKS, detectNetworkFromPhone } from "../data/networks";
import { BUNDLES } from "../data/bundles";
import { isValidGhPhone } from "../lib/format";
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

  const paystack = new PaystackPop();
  
  const submitOrder = useCallback(() => {
    if (!canCheckout) return;
    setStatus("paying");
    
    paystack.newTransaction({
    // Access the public key safely via Vite's environment system
    key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY, 
    email: 'customer@email.com',
    amount: bundle.price *100, // Amount is specified in kobo (e.g., 50000 kobo = ₦500 / $5 depending on currency)
    currency: 'GHS', // Change to your currency (e.g., GHS, KES, USD)
    onSuccess: (transaction) => {
      // Payment completed successfully
      setTimeout(() => setStatus("success"), 1800);
      console.log('Payment reference: ', transaction.reference);
      setTransactionID(transaction.reference);
      alert(`Payment successful! Reference: ${transaction.reference}`);
      
      // Since you don't have a backend, you can verify or handle 
      // fulfillment logic right here or via a serverless function (like Firebase Functions or Supabase Edge Functions) if needed later.
    },
    onClose: () => {
      console.log('Payment window closed.');
    },
  });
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
    transactionID,
  };
}
