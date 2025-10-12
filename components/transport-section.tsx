"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Users, ArrowRight, Luggage } from "lucide-react"
import Link from "next/link"
import { mockTransport } from "@/lib/mock-data"

export function TransportSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Transporte en Cuba</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Viaja con estilo en autos clásicos, vans modernas y taxis privados
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex items-center gap-2 bg-transparent" asChild>
            <Link href="/search/transport">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockTransport.map((transport) => (
            <Card
              key={transport.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <Link href={`/transport/${transport.id}`}>
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={transport.image || "/placeholder.svg"}
                    alt={transport.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge className="absolute top-3 right-3 bg-background/90 text-foreground backdrop-blur-sm">
                    {transport.type}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                      {transport.title}
                    </h3>
                    <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                      <Star className="h-4 w-4 fill-secondary text-secondary" />
                      <span className="text-sm font-medium">{transport.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{transport.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Luggage className="h-4 w-4 text-primary" />
                      <span>{transport.luggage}</span>
                    </div>
                  </div>

                  <div className="flex items-baseline gap-1 mt-4 pt-3 border-t border-border">
                    <span className="text-2xl font-bold text-foreground">${transport.price}</span>
                    <span className="text-sm text-muted-foreground">/ servicio</span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="bg-transparent" asChild>
            <Link href="/search/transport">
              Ver todos los vehículos
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
