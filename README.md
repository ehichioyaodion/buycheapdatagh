# BuyCheapDataGH

Buy MTN, Telecel, and AirtelTigo data bundles online in Ghana — **no account, no sign up**. Pick a network, choose a bundle, pay with Mobile Money or card.

Inspired by the layout and flow of DataSika's "Buy Data" page, rebuilt from scratch as a Vite + React app with its own brand identity (ink/gold palette) and an explicitly account-free checkout.

## Stack

- **Vite + React 19** — build tooling and UI
- **Tailwind CSS 3** — styling, with a custom design-token theme (`tailwind.config.js`)
- **lucide-react** — icons

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/        UI building blocks
    Header.jsx            sticky nav + "No sign up" badge
    Hero.jsx               headline + trust stats
    TrustBar.jsx            stats strip
    NetworkSelector.jsx     MTN / Telecel / AirtelTigo tiles
    BundleGrid.jsx          grid of bundle cards
    BundleCard.jsx          single selectable bundle
    PhoneInput.jsx           recipient number field + network auto-detect
    PaymentMethodPicker.jsx  MoMo / Telecel Cash / AT Money / Card
    OrderSummary.jsx        checkout panel (sticky on desktop)
    SuccessModal.jsx         post-purchase confirmation
    BuySection.jsx          composes network + bundle + checkout, mobile sticky bar
    HowItWorks.jsx           3-step explainer
    FAQAccordion.jsx         accordion FAQ
    Footer.jsx
  data/
    networks.js        network metadata, brand colors, phone-prefix auto-detect
    bundles.js          bundle catalog & price per GB
    paymentMethods.js    payment method list
  hooks/
    useOrder.js          all order/checkout state in one hook
  lib/
    format.js            GHS currency + phone formatting/validation
  App.jsx                page composition
  main.jsx               entry point
  index.css               Tailwind layers + font imports + base styles
tailwind.config.js       design tokens: colors, fonts, radii, shadows, motion
```

## Design tokens

- **Colors**: `ink` (near-black background/text), `gold` (brand accent, `#F4B400`), `cream` (page background), plus `mtn` / `telecel` / `at` for network branding and `mint` for success states.
- **Type**: Space Grotesk for display/headings, Inter for body/UI, JetBrains Mono for prices and numeric data.
- **Radius**: rounded-xl/2xl/3xl throughout (14–28px) for a soft, modern fintech feel.
- **No sign up**: there is no login, registration, or account state anywhere in the app — checkout only needs a phone number and a payment method.

## Notes

Bundle prices and networks are static demo data in `src/data/`. Payment is handled live via Paystack (`@paystack/inline-js`) in `src/hooks/useOrder.js`.

## Firestore integration

Every order that Paystack confirms as successful is written to a Firestore `orders` collection via `src/lib/orders.js` (`recordOrder`), using the same Firebase project as the [admin dashboard](../buycheapdatagh-admin) so purchases show up there in real time.

Setup:

1. In `.env`, fill in the `VITE_FIREBASE_*` keys from Firebase Console → Project settings → General → Your apps → Web app (project id `buycheapdatagh` is already pre-filled to match `.firebaserc`).
2. Deploy `firestore.rules` (same file used by the admin project) to Firebase Console → Firestore Database → Rules — it allows this app to `create` new orders anonymously, but not read, update, or delete them.
3. That's it — no Auth setup needed here. The storefront never signs in; it only ever writes new order documents.

If `VITE_FIREBASE_*` isn't configured, checkout still works end-to-end via Paystack — the order simply isn't saved to Firestore (a warning is logged to the console), so this is safe to ship before Firebase is wired up.
