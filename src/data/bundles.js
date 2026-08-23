// Bundle catalog. Prices in Ghana cedis (GHS). Static demo data.
export const BUNDLES = {
  mtn: [
    { id: "mtn-1gb", size: "1GB", price: 5.5, popular: false },
    { id: "mtn-2gb", size: "2GB", price: 10.5, popular: false },
    { id: "mtn-3gb", size: "3GB", price: 15.5, popular: false },
    { id: "mtn-4gb", size: "4GB", price: 20, popular: false },
    { id: "mtn-5gb", size: "5GB", price: 24, popular: true },
    { id: "mtn-6gb", size: "6GB", price: 28.5, popular: false },
    { id: "mtn-8gb", size: "8GB", price: 37, popular: false },
    { id: "mtn-10gb", size: "10GB", price: 44.5, popular: false },
    { id: "mtn-15gb", size: "15GB", price: 64, popular: false },
    { id: "mtn-20gb", size: "20GB", price: 82, popular: false },
    { id: "mtn-25gb", size: "25GB", price: 99, popular: false },
    { id: "mtn-30gb", size: "30GB", price: 115, popular: false },
    { id: "mtn-40gb", size: "40GB", price: 149, popular: false },
    { id: "mtn-50gb", size: "50GB", price: 180, popular: false },
    { id: "mtn-100gb", size: "100GB", price: 340, popular: false },
  ],
  telecel: [
    { id: "tel-1gb", size: "1GB", price: 5, popular: false },
    { id: "tel-2gb", size: "2GB", price: 9.5, popular: false },
    { id: "tel-3gb", size: "3GB", price: 14, popular: false },
    { id: "tel-5gb", size: "5GB", price: 22, popular: true },
    { id: "tel-7gb", size: "7GB", price: 30, popular: false },
    { id: "tel-10gb", size: "10GB", price: 41, popular: false },
    { id: "tel-15gb", size: "15GB", price: 59, popular: false },
    { id: "tel-20gb", size: "20GB", price: 75, popular: false },
    { id: "tel-25gb", size: "25GB", price: 90, popular: false },
    { id: "tel-30gb", size: "30GB", price: 105, popular: false },
    { id: "tel-50gb", size: "50GB", price: 165, popular: false },
    { id: "tel-100gb", size: "100GB", price: 310, popular: false },
  ],
  at: [
    { id: "at-1gb", size: "1GB", price: 4, popular: false },
    { id: "at-2gb", size: "2GB", price: 8, popular: false },
    { id: "at-3gb", size: "3GB", price: 12.5, popular: true },
    { id: "at-5gb", size: "5GB", price: 19.5, popular: false },
    { id: "at-7gb", size: "7GB", price: 27, popular: false },
    { id: "at-10gb", size: "10GB", price: 37, popular: false },
    { id: "at-15gb", size: "15GB", price: 53, popular: false },
    { id: "at-20gb", size: "20GB", price: 68, popular: false },
    { id: "at-25gb", size: "25GB", price: 82, popular: false },
    { id: "at-40gb", size: "40GB", price: 128, popular: false },
    { id: "at-50gb", size: "50GB", price: 155, popular: false },
    { id: "at-100gb", size: "100GB", price: 295, popular: false },
  ],
};

export function perGB(bundle) {
  const gb = parseFloat(bundle.size);
  return (bundle.price / gb).toFixed(2);
}
