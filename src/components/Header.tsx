import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const whatsappNumber = "5511999999999"; // Substituir pelo número real
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para baterias Cral.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-primary">BATERIA CRAL</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="tel:+5511999999999" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              (11) 99999-9999
            </a>
            
            <Button 
              size="sm"
              className="bg-[#25D366] hover:bg-[#20BA5A] text-white"
              onClick={() => window.open(whatsappUrl, '_blank')}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
