import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceBanner from "@/components/ServiceBanner";
import AboutUs from "@/components/AboutUs";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";

import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ServiceBanner />
      <AboutUs />
      <Services />
      <FAQ />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
