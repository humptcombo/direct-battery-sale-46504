import { Battery, Zap, Award, Wrench } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Battery,
      title: "Alta Capacidade",
      description: "Amperagem superior para garantir partidas seguras mesmo em condições extremas",
    },
    {
      icon: Zap,
      title: "Tecnologia Avançada",
      description: "Fabricada com tecnologia de ponta para máxima eficiência energética",
    },
    {
      icon: Award,
      title: "Durabilidade",
      description: "Construção robusta que garante vida útil prolongada da bateria",
    },
    {
      icon: Wrench,
      title: "Baixa Manutenção",
      description: "Design que minimiza a necessidade de manutenção frequente",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
            Características da Bateria Cral
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Qualidade premium com tecnologia de última geração
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <span className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary-foreground rounded-full text-sm font-medium">
              Baterias de todos os amperes disponíveis
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-primary-foreground">{feature.title}</h3>
                <p className="text-primary-foreground/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
