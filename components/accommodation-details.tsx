"use client"

import type { Accommodation } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Users, Bed, Bath, Wifi, Wind, Utensils, Home } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

interface AccommodationDetailsProps {
  accommodation: Accommodation
}

export function AccommodationDetails({ accommodation }: AccommodationDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  const amenityIcons: Record<string, any> = {
    WiFi: Wifi,
    "Aire acondicionado": Wind,
    "Cocina completa": Utensils,
    Terraza: Home,
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/search/accommodations" className="text-primary hover:underline">
            ← Volver a resultados
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="relative h-96 w-full rounded-lg overflow-hidden mb-4">
                <Image
                  src={accommodation.images[selectedImage] || "/placeholder.svg?height=600&width=800"}
                  alt={accommodation.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {accommodation.images.slice(0, 4).map((image, index) => (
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
                  <h1 className="text-3xl font-bold text-foreground mb-2">{accommodation.title}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {accommodation.location}, {accommodation.city}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-medium">{accommodation.rating.toFixed(1)}</span>
                      <span>({accommodation.total_reviews} reseñas)</span>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-sm">
                  {accommodation.type}
                </Badge>
              </div>

              <div className="flex items-center gap-6 py-4 border-y border-border">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>{accommodation.max_guests} huéspedes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bed className="h-5 w-5 text-muted-foreground" />
                  <span>{accommodation.bedrooms} habitaciones</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="h-5 w-5 text-muted-foreground" />
                  <span>{accommodation.bathrooms} baños</span>
                </div>
              </div>

              <div className="py-6">
                <h2 className="text-xl font-semibold mb-4">Descripción</h2>
                <p className="text-muted-foreground leading-relaxed">{accommodation.description}</p>
              </div>

              <div className="py-6 border-t border-border">
                <h2 className="text-xl font-semibold mb-4">Comodidades</h2>
                <div className="grid grid-cols-2 gap-4">
                  {accommodation.amenities.map((amenity, index) => {
                    const Icon = amenityIcons[amenity] || Home
                    return (
                      <div key={index} className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-primary" />
                        <span>{amenity}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="py-6 border-t border-border">
                <h2 className="text-xl font-semibold mb-4">Anfitrión</h2>
                <Card>
                  <CardContent className="p-4">
                    <p className="font-medium text-lg mb-2">{accommodation.host_name}</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      {accommodation.host_phone && <p>Teléfono: {accommodation.host_phone}</p>}
                      {accommodation.host_email && <p>Email: {accommodation.host_email}</p>}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-foreground">${accommodation.price_per_night}</span>
                    <span className="text-muted-foreground">/ noche</span>
                  </div>
                </div>

                <Link href={`/booking/accommodations/${accommodation.id}`}>
                  <Button size="lg" className="w-full mb-4">
                    Reservar ahora
                  </Button>
                </Link>

                <p className="text-sm text-center text-muted-foreground">No se realizará ningún cargo todavía</p>

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Disponibilidad</span>
                    <span className="font-medium text-green-600">Disponible</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Capacidad máxima</span>
                    <span className="font-medium">{accommodation.max_guests} personas</span>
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
