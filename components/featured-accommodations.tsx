"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { mockAccommodations } from "@/lib/mock-data"
import Link from "next/link"
import { useState } from "react"

export function FeaturedAccommodations() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(id)) {
        newFavorites.delete(id)
      } else {
        newFavorites.add(id)
      }
      return newFavorites
    })
  }

  return (
    <section id="alojamientos" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Alojamientos destacados</h2>
            <p className="text-muted-foreground text-lg">Espacios únicos verificados por nuestro equipo</p>
          </div>
          <Button variant="outline" className="hidden md:flex bg-transparent" asChild>
            <Link href="/search/accommodations">Ver todos</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockAccommodations.map((accommodation) => (
            <Card
              key={accommodation.id}
              className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <Link href={`/accommodations/${accommodation.id}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={accommodation.image || "/placeholder.svg"}
                    alt={accommodation.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge className="absolute top-3 left-3 bg-background/90 text-foreground border-0 backdrop-blur-sm">
                    {accommodation.type}
                  </Badge>
                </div>
              </Link>

              <Button
                size="icon"
                variant="ghost"
                className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm hover:bg-background z-10"
                onClick={(e) => {
                  e.preventDefault()
                  toggleFavorite(accommodation.id)
                }}
              >
                <Heart
                  className={`h-4 w-4 transition-all ${
                    favorites.has(accommodation.id) ? "fill-red-500 text-red-500" : "text-foreground"
                  }`}
                />
              </Button>

              <CardContent className="p-4">
                <Link href={`/accommodations/${accommodation.id}`}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground line-clamp-1 flex-1 text-balance group-hover:text-primary transition-colors">
                      {accommodation.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{accommodation.city}, Cuba</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-secondary text-secondary" />
                      <span className="font-semibold text-sm">{accommodation.rating}</span>
                      <span className="text-xs text-muted-foreground">({accommodation.reviews})</span>
                    </div>
                    <div>
                      <span className="font-bold text-foreground">${accommodation.price}</span>
                      <span className="text-sm text-muted-foreground"> / noche</span>
                    </div>
                  </div>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Button variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
            <Link href="/search/accommodations">Ver todos los alojamientos</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
