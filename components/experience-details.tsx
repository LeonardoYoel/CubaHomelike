"use client"

import type { Experience } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Clock, Users, CheckCircle } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

interface ExperienceDetailsProps {
  experience: Experience
}

export function ExperienceDetails({ experience }: ExperienceDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/search/experiences" className="text-primary hover:underline">
            ← Volver a resultados
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="relative h-96 w-full rounded-lg overflow-hidden mb-4">
                <Image
                  src={
                    experience.images[selectedImage] || "/placeholder.svg?height=600&width=800&query=cuba experience"
                  }
                  alt={experience.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {experience.images.slice(0, 4).map((image, index) => (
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
                  <h1 className="text-3xl font-bold text-foreground mb-2">{experience.title}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {experience.location}, {experience.city}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-medium">{experience.rating.toFixed(1)}</span>
                      <span>({experience.total_reviews} reseñas)</span>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-sm">
                  {experience.category}
                </Badge>
              </div>

              <div className="flex items-center gap-6 py-4 border-y border-border">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span>{experience.duration_hours} horas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>Hasta {experience.max_participants} participantes</span>
                </div>
              </div>

              <div className="py-6">
                <h2 className="text-xl font-semibold mb-4">Descripción</h2>
                <p className="text-muted-foreground leading-relaxed">{experience.description}</p>
              </div>

              <div className="py-6 border-t border-border">
                <h2 className="text-xl font-semibold mb-4">Qué incluye</h2>
                <div className="space-y-3">
                  {experience.included.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-6 border-t border-border">
                <h2 className="text-xl font-semibold mb-4">Guía</h2>
                <Card>
                  <CardContent className="p-4">
                    <p className="font-medium text-lg mb-2">{experience.guide_name}</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      {experience.guide_phone && <p>Teléfono: {experience.guide_phone}</p>}
                      {experience.guide_email && <p>Email: {experience.guide_email}</p>}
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
                    <span className="text-3xl font-bold text-foreground">${experience.price_per_person}</span>
                    <span className="text-muted-foreground">/ persona</span>
                  </div>
                </div>

                <Link href={`/booking/experiences/${experience.id}`}>
                  <Button size="lg" className="w-full mb-4">
                    Reservar experiencia
                  </Button>
                </Link>

                <p className="text-sm text-center text-muted-foreground">No se realizará ningún cargo todavía</p>

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Disponibilidad</span>
                    <span className="font-medium text-green-600">Disponible</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duración</span>
                    <span className="font-medium">{experience.duration_hours} horas</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Grupo máximo</span>
                    <span className="font-medium">{experience.max_participants} personas</span>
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
