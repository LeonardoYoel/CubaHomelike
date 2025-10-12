import type { Accommodation, Experience, Transport } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Users, Clock, Car } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface SearchResultsProps {
  type: "accommodations" | "experiences" | "transport"
  results: Accommodation[] | Experience[] | Transport[]
}

export function SearchResults({ type, results }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No se encontraron resultados. Intenta ajustar tus filtros.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {results.map((item) => {
        const href = `/${type}/${item.id}`

        return (
          <Link key={item.id} href={href}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
              <div className="relative h-48 w-full">
                <Image
                  src={item.images[0] || "/placeholder.svg?height=300&width=400"}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg text-foreground line-clamp-1">{item.title}</h3>
                  <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{item.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4" />
                  <span className="line-clamp-1">
                    {"city" in item ? item.city : "location" in item ? item.location : ""}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.description}</p>

                {type === "accommodations" && "max_guests" in item && (
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{item.max_guests} huéspedes</span>
                    </div>
                    <Badge variant="secondary">{item.type}</Badge>
                  </div>
                )}

                {type === "experiences" && "duration_hours" in item && (
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{item.duration_hours}h</span>
                    </div>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                )}

                {type === "transport" && "capacity" in item && (
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Car className="h-4 w-4" />
                      <span>{item.capacity} pasajeros</span>
                    </div>
                    <Badge variant="secondary">{item.vehicle_type}</Badge>
                  </div>
                )}

                <div className="flex items-baseline gap-1 mt-auto">
                  <span className="text-2xl font-bold text-foreground">
                    $
                    {type === "accommodations" && "price_per_night" in item
                      ? item.price_per_night
                      : type === "experiences" && "price_per_person" in item
                        ? item.price_per_person
                        : type === "transport" && "price_per_day" in item
                          ? item.price_per_day
                          : 0}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {type === "accommodations" ? "/noche" : type === "experiences" ? "/persona" : "/día"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
