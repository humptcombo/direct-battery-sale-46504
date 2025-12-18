import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const whatsappNumber = "1239079129";
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para baterias Cral.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white drop-shadow-lg">Pinheiro Bateria SJC</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="tel:+551239079129" className="hidden md:flex items-center gap-2 text-sm font-medium text-white hover:text-white/80 transition-colors drop-shadow-md">
              <Phone className="h-4 w-4" />
              (12) 3907-9129
            </a>
            
            <Button 
              size="sm"
              variant="ghost"
              className="border border-white/50 text-white bg-transparent hover:bg-white/20 hover:text-white"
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
