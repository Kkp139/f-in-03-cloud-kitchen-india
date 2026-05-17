import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TodaysMenu from "@/components/TodaysMenu";
import WhyOrderDirect from "@/components/WhyOrderDirect";
import SubscriptionPlans from "@/components/SubscriptionPlans";
import DeliveryZone from "@/components/DeliveryZone";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TodaysMenu />
        <WhyOrderDirect />
        <SubscriptionPlans />
        <DeliveryZone />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
