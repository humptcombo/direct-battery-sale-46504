import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const Location = () => {
  const address = "Av. Pres. Tancredo Neves, 2218 - Jardim Nova Michigan, São José dos Campos - SP, 12225-142";
  const googleMapsUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.8841234567890!2d-45.8742!3d-23.2194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc4a5a5a5a5a5a%3A0x1234567890abcdef!2sAv.%20Pres.%20Tancredo%20Neves%2C%202218%20-%20Jardim%20Nova%20Michigan%2C%20S%C3%A3o%20Jos%C3%A9%20dos%20Campos%20-%20SP%2C%2012225-142!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr";
  const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(address)}`;
  const googleMapsDirectUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section className="py-16 bg-background/70 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nossa Localização
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Venha nos visitar e conheça pessoalmente nossas soluções em baterias automotivas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="bg-amber-50/90 backdrop-blur-sm p-6 rounded-lg border-2 border-amber-400/50 hover:border-amber-500 transition-colors">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-amber-400/20 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Endereço</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold"
                onClick={() => window.open(googleMapsDirectUrl, '_blank')}
              >
                <Navigation className="h-5 w-5 mr-2" />
                Abrir no Google Maps
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="flex-1"
                onClick={() => window.open(wazeUrl, '_blank')}
              >
                <Navigation className="h-5 w-5 mr-2" />
                Abrir no Waze
              </Button>
            </div>

            <div className="bg-amber-50/90 backdrop-blur-sm p-6 rounded-lg border-2 border-amber-400/50">
              <h4 className="text-lg font-semibold mb-4">Horário de Atendimento</h4>
              <div className="space-y-2 text-muted-foreground">
                <p className="flex justify-between">
                  <span>Segunda a Sexta:</span>
                  <span className="font-medium text-foreground">8:00 - 18:00</span>
                </p>
                <p className="flex justify-between">
                  <span>Sábado:</span>
                  <span className="font-medium text-foreground">8:00 - 13:00</span>
                </p>
                <p className="flex justify-between">
                  <span>Domingo:</span>
                  <span className="font-medium text-foreground">Fechado</span>
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl border-2 border-border">
            <iframe
              src={googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Bateria Cral"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
