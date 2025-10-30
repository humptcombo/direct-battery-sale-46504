import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";

const CTA = () => {
  const whatsappNumber = "5511999999999"; // Substituir pelo número real
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para baterias Cral.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Pronto para Garantir a Energia do seu Veículo?
          </h2>
          <p className="text-xl text-primary-foreground/90">
            Entre em contato agora mesmo e solicite seu orçamento sem compromisso
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-16 px-10 shadow-xl hover:shadow-2xl transition-all"
              onClick={() => window.open(whatsappUrl, '_blank')}
            >
              <MessageCircle className="h-6 w-6 mr-2" />
              WhatsApp - Orçamento Grátis
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-white/30 h-16 px-10 backdrop-blur-sm"
              onClick={() => window.location.href = 'tel:+5511999999999'}
            >
              <Phone className="h-6 w-6 mr-2" />
              (11) 99999-9999
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
