"use client"

import type { Transport } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Users, Car, CheckCircle } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

interface TransportDetailsProps {
  transport: Transport
}

export function TransportDetails({ transport }: TransportDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/search/transport" className="text-primary hover:underline">
            ← Volver a resultados
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="relative h-96 w-full rounded-lg overflow-hidden mb-4">
                <Image
                  src={
                    transport.images[selectedImage] || "/placeholder.svg?height=600&width=800&query=classic cuban car"
                  }
                  alt={transport.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {transport.images.slice(0, 4).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-20 rounded-lg overflow-hidden ${selectedImage === index ? "ring-2 ring-primary" : ""}`}
                  >
                    <Image src={image || "/placeholder.svg"} alt={`Vista ${index + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{transport.title}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Car className="h-4 w-4" />
                      <span>
                        {transport.brand} {transport.model} {transport.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-medium">{transport.rating.toFixed(1)}</span>
                      <span>({transport.total_reviews} reseñas)</span>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-sm">
                  {transport.vehicle_type}
                </Badge>
              </div>

              <div className="flex items-center gap-6 py-4 border-y border-border">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>{transport.capacity} pasajeros</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <span>{transport.available_cities.join(", ")}</span>
                </div>
              </div>

              <div className="py-6">
                <h2 className="text-xl font-semibold mb-4">Descripción</h2>
                <p className="text-muted-foreground leading-relaxed">{transport.description}</p>
              </div>

              <div className="py-6 border-t border-border">
                <h2 className="text-xl font-semibold mb-4">Características</h2>
                <div className="grid grid-cols-2 gap-4">
                  {transport.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-6 border-t border-border">
                <h2 className="text-xl font-semibold mb-4">Conductor</h2>
                <Card>
                  <CardContent className="p-4">
                    <p className="font-medium text-lg mb-2">{transport.driver_name}</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      {transport.driver_phone && <p>Teléfono: {transport.driver_phone}</p>}
                      {transport.driver_email && <p>Email: {transport.driver_email}</p>}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <div className="mb-6 space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">${transport.price_per_day}</span>
                    <span className="text-muted-foreground">/ día</span>
                  </div>
                  {transport.price_per_hour && (
                    <div className="flex items-baseline gap-2 text-sm">
                      <span className="font-semibold">${transport.price_per_hour}</span>
                      <span className="text-muted-foreground">/ hora</span>
                    </div>
                  )}
                  {transport.price_per_km && (
                    <div className="flex items-baseline gap-2 text-sm">
                      <span className="font-semibold">${transport.price_per_km}</span>
                      <span className="text-muted-foreground">/ km</span>
                    </div>
                  )}
                </div>

                <Link href={`/booking/transport/${transport.id}`}>
                  <Button size="lg" className="w-full mb-4">
                    Reservar transporte
                  </Button>
                </Link>

                <p className="text-sm text-center text-muted-foreground">No se realizará ningún cargo todavía</p>

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Disponibilidad</span>
                    <span className="font-medium text-green-600">Disponible</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Capacidad</span>
                    <span className="font-medium">{transport.capacity} personas</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Ciudades</span>
                    <span className="font-medium text-right">{transport.available_cities.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
