"use client"

import { mockDestinations } from "@/lib/mock-data"
import Link from "next/link"

export function PopularDestinations() {
  return (
    <section id="destinos" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Destinos populares</h2>
          <p className="text-muted-foreground text-lg">Explora los lugares más fascinantes de Cuba</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDestinations.map((destination) => (
            <Link
              key={destination.name}
              href={`/search/accommodations?city=${encodeURIComponent(destination.name)}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 block"
            >
              <img
                src={destination.image || "/placeholder.svg"}
                alt={destination.name}
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-left transform group-hover:translate-y-[-4px] transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-1">{destination.name}</h3>
                <p className="text-white/90 text-sm">{destination.properties} alojamientos</p>
                <p className="text-white/80 text-xs mt-1 line-clamp-1">{destination.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
