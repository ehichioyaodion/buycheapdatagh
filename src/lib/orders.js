import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";

/**
 * Records a completed purchase in Firestore's "orders" collection, in the
 * exact shape the admin dashboard (buycheapdatagh-admin) expects:
 *   { reference, network, bundleSize, amount, phone, paymentMethod, status, createdAt }
 *
 * Called after Paystack confirms payment succeeded. Status is always
 * written as "pending" — the storefront never marks its own order
 * delivered/failed/cancelled; an admin does that manually, once, from the
 * dashboard. Firestore rules enforce this: `create` is only allowed with
 * status "pending", and the storefront has no permission to `update` an
 * order afterwards at all.
 *
 * Never throws: if Firebase isn't configured, or the write fails (offline,
 * rules misconfigured, etc.), the customer has already paid via Paystack,
 * so we log the problem instead of blocking their success screen.
 */
export async function recordOrder({
  reference,
  network,
  bundle,
  phone,
  paymentMethod = "paystack",
}) {
  if (!isFirebaseConfigured || !db) {
    console.warn(
      "Firebase isn't configured — order was not saved to Firestore.",
      {
        reference,
      },
    );
    return { saved: false };
  }

  try {
    await addDoc(collection(db, "orders"), {
      reference,
      network: network.id,
      bundleSize: bundle.size,
      amount: bundle.price,
      phone,
      paymentMethod,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return { saved: true };
  } catch (error) {
    console.error("Failed to save order to Firestore:", error);
    return { saved: false, error };
  }
}
