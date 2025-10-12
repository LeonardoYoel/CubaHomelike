import { Shield, Heart, Headphones, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Shield,
    title: "Reserva segura",
    description: "Todos los servicios están verificados y coordinamos el pago directamente contigo",
  },
  {
    icon: Heart,
    title: "Anfitriones locales",
    description: "Conecta con cubanos auténticos y descubre la verdadera cultura",
  },
  {
    icon: Headphones,
    title: "Soporte 24/7",
    description: "Estamos aquí para ayudarte en cualquier momento de tu viaje",
  },
  {
    icon: Award,
    title: "Mejor precio garantizado",
    description: "Encuentra las mejores ofertas sin comisiones ocultas",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">¿Por qué elegir CubaStay?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hacemos que tu experiencia en Cuba sea inolvidable y sin preocupaciones
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="border-border text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground text-balance">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
