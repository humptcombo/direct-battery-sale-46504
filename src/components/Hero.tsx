import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";
import batteriesImage from "@/assets/cral-battery-product.png";

const Hero = () => {
  const whatsappNumber = "5512390791129";
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para baterias Cral.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20"></div>
      
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              BATERIA
              <span className="block text-accent">CRAL</span>
            </h2>
            <p className="text-xl md:text-2xl text-primary-foreground/90 font-medium">
              Energia e Qualidade para seu Veículo
            </p>
            <p className="text-lg text-primary-foreground/80">
              A bateria automotiva que garante performance superior e durabilidade excepcional.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Button 
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg h-14 px-8 shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.open(whatsappUrl, '_blank')}
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Solicitar Orçamento
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 h-14 px-8 backdrop-blur-sm"
                onClick={() => window.location.href = 'tel:+5512390791129'}
              >
                <Phone className="h-5 w-5 mr-2" />
                (12) 3907-9129
              </Button>
            </div>
          </div>
          
          <div className="relative flex items-center justify-center">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl max-w-md mx-auto">
              <img 
                src={batteriesImage} 
                alt="Bateria Cral Standard - Alta qualidade e durabilidade"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-3xl -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
