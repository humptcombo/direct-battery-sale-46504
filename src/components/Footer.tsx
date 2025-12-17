import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Footer = () => {
  const whatsappNumber = "1239079129";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="py-12 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-accent">Pinheiro Bateria SJC</h3>
            <p className="text-primary-foreground/80 mb-4">
              Baterias automotivas de alta qualidade com garantia e suporte técnico especializado.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <a href="tel:+551239079129" className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" />
                (12) 3907-9129
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a href="mailto:contato@bateriacral.com.br" className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors">
                <Mail className="h-4 w-4" />
                contato@bateriacral.com.br
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Horário de Atendimento</h4>
            <div className="space-y-2 text-primary-foreground/80">
              <p>Segunda a Sexta: 8:00 - 18:00</p>
              <p>Sábado: 8:00 - 13:00</p>
              <p>Domingo: Fechado</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Pinheiro Bateria SJC. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
