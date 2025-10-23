"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Users, Search } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function HeroSearch() {
  const router = useRouter()
  const [searchType, setSearchType] = useState<"accommodations" | "experiences" | "transport">("accommodations")
  const [destination, setDestination] = useState("")
  const [origin, setOrigin] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("")

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (destination) params.set("city", destination)
    if (origin) params.set("origin", origin)
    if (checkIn) params.set("checkIn", checkIn)
    if (checkOut) params.set("checkOut", checkOut)
    if (guests) params.set("guests", guests)

    router.push(`/search/${searchType}?${params.toString()}`)
  }

  const handleQuickSearch = (city: string) => {
    router.push(`/search/${searchType}?city=${city}`)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] opacity-5 bg-cover bg-center" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Descubre la auténtica Cuba
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            Alojamientos únicos y experiencias inolvidables en el corazón del Caribe
          </p>
        </div>

        <Tabs
          value={searchType}
          onValueChange={(v) => setSearchType(v as any)}
          className="max-w-5xl mx-auto mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300"
        >
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto h-12 bg-card">
            <TabsTrigger
              value="accommodations"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Alojamientos
            </TabsTrigger>
            <TabsTrigger
              value="experiences"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Experiencias
            </TabsTrigger>
            <TabsTrigger
              value="transport"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Transporte
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <Card className="max-w-5xl mx-auto p-4 md:p-6 shadow-2xl border-2 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          {searchType === "transport" ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">Origen</label>
                  <Input
                    placeholder="¿Desde dónde?"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">Destino</label>
                  <Input
                    placeholder="¿A dónde vas?"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">Fecha del servicio</label>
                  <Input
                    type="date"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent date-input"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <Users className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">Pasajeros</label>
                  <Input
                    type="number"
                    placeholder="2"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent number-input"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">Destino</label>
                  <Input
                    placeholder="¿A dónde vas?"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">
                    {searchType === "experiences" ? "Fecha" : "Entrada"}
                  </label>
                  <Input
                    type="date"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent date-input"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
              </div>

              {searchType !== "experiences" && (
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                  <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs font-medium text-muted-foreground block">Salida</label>
                    <Input
                      type="date"
                      className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent date-input"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <Users className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="text-xs font-medium text-muted-foreground block">
                    {searchType === "experiences" ? "Participantes" : "Huéspedes"}
                  </label>
                  <Input
                    type="number"
                    placeholder="2"
                    className="border-0 py-1 px-2 h-auto focus-visible:ring-0 text-sm bg-transparent number-input"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
            </div>
          )}

          <Button
            size="lg"
            className="w-full mt-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all"
            onClick={handleSearch}
          >
            <Search className="h-5 w-5 mr-2" />
            Buscar
          </Button>
        </Card>

        <div className="flex flex-wrap justify-center gap-3 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => handleQuickSearch("La Habana")}
          >
            La Habana
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => handleQuickSearch("Varadero")}
          >
            Varadero
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => handleQuickSearch("Trinidad")}
          >
            Trinidad
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => handleQuickSearch("Viñales")}
          >
            Viñales
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => handleQuickSearch("Santiago de Cuba")}
          >
            Santiago de Cuba
          </Button>
        </div>
      </div>
    </section>
  )
}
