"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { mockExperiences } from "@/lib/mock-data"
import Link from "next/link"

export function ExperiencesSection() {
  return (
    <section id="experiencias" className="py-16 md:py-24 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Experiencias auténticas</h2>
            <p className="text-muted-foreground text-lg">Vive Cuba como un local con nuestras experiencias únicas</p>
          </div>
          <Button variant="outline" className="hidden md:flex bg-transparent" asChild>
            <Link href="/search/experiences">Ver todas</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockExperiences.slice(0, 3).map((experience) => (
            <Card
              key={experience.id}
              className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <Link href={`/experiences/${experience.id}`}>
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={experience.image || "/placeholder.svg"}
                    alt={experience.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground border-0 shadow-lg">
                    {experience.category}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold text-lg text-foreground mb-2 text-balance group-hover:text-primary transition-colors">
                    {experience.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{experience.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{experience.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{experience.groupSize}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-secondary text-secondary" />
                      <span className="font-semibold text-sm">{experience.rating}</span>
                      <span className="text-xs text-muted-foreground">({experience.reviews})</span>
                    </div>
                    <div>
                      <span className="font-bold text-lg text-foreground">${experience.price}</span>
                      <span className="text-sm text-muted-foreground"> / persona</span>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Button variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
            <Link href="/search/experiences">Ver todas las experiencias</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
