import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Features from "@/components/Features";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useEffect } from "react";
import siteBackground from "@/assets/site-background.png";

const Index = () => {
  useEffect(() => {
    // Atualizar meta tags para SEO
    document.title = "Bateria Cral - Baterias Automotivas de Alta Qualidade | São José dos Campos - SP";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Baterias Cral em São José dos Campos - SP. Energia e qualidade para seu veículo. Parcelamento facilitado, entrega grátis e garantia estendida. Solicite seu orçamento! Tel: (12) 3907-9129');
    }
  }, []);

  return (
    <div 
      className="min-h-screen flex flex-col"
      style={{
        backgroundImage: `url(${siteBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <Features />
        <Location />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
