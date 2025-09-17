import { motion } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Cuisine from "@/components/sections/cuisine";
import Stats from "@/components/sections/stats";
import Gallery from "@/components/sections/gallery";
import Testimonials from "@/components/sections/testimonials";
import Process from "@/components/sections/process";
import FAQ from "@/components/sections/faq";
import Contact from "@/components/sections/contact";
import Loader from "@/components/ui/loader";
import WhatsAppButton from "@/components/ui/whatsapp-button";
import QueryModal from "@/components/ui/query-modal";
import { useState, useEffect } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Cuisine />
        <Gallery />
        <Testimonials />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <QueryModal />
    </motion.div>
  );
}
