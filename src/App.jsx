import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import BuySection from "./components/BuySection";
import HowItWorks from "./components/HowItWorks";
import FAQAccordion from "./components/FAQAccordion";
import Footer from "./components/Footer";
import SuccessModal from "./components/SuccessModal";
import { useOrder } from "./hooks/useOrder";

export default function App() {
  const order = useOrder();

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <TrustBar />
      <BuySection order={order} />
      <HowItWorks />
      <FAQAccordion />
      <Footer />
      <SuccessModal order={order} />
    </div>
  );
}
