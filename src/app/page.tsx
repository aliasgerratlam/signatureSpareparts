import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppChat } from "@/components/layout/WhatsAppChat";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Products } from "@/components/sections/Products";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Qualities } from "@/components/sections/Qualities";
import { Brands } from "@/components/sections/Brands";
import { CTA } from "@/components/sections/CTA";
import { EnquiryProvider } from "@/components/enquiry/EnquiryModal";

export default function Home() {
  return (
    <EnquiryProvider>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Products />
        <Services />
        <WhyChooseUs />
        <Qualities />
        <Brands />
        <CTA />
      </main>
      <Footer />
      <WhatsAppChat />
    </EnquiryProvider>
  );
}
