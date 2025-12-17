import { CreditCard, Truck, Shield, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Benefits = () => {
  const benefits = [
    {
      icon: CreditCard,
      title: "Parcelamento Facilitado",
      description: "Parcele em até 3X sem juros e Garantia 12 meses pela fábrica Cral",
    },
    {
      icon: Truck,
      title: "Entrega e Instalação Grátis",
      description: "Entrega e instalação grátis em toda São José dos Campos",
    },
    {
      icon: Shield,
      title: "Garantia Estendida",
      description: "Garantia de fábrica e suporte técnico especializado",
    },
    {
      icon: Clock,
      title: "Atendimento Rápido",
      description: "Resposta imediata pelo WhatsApp e telefone",
    },
  ];

  return (
    <section className="py-16 bg-background/70 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Por que escolher a Bateria Cral?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos as melhores condições e serviços para garantir sua satisfação
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-2 border-amber-400/50 hover:border-amber-500 transition-colors hover:shadow-lg bg-amber-50/90 backdrop-blur-sm">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-400/20 mb-4">
                  <benefit.icon className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
