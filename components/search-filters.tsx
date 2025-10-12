"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"

interface SearchFiltersProps {
  type: "accommodations" | "experiences" | "transport"
  currentFilters: {
    city?: string
    minPrice?: string
    maxPrice?: string
    type?: string
    category?: string
  }
}

export function SearchFilters({ type, currentFilters }: SearchFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState(currentFilters)

  useEffect(() => {
    setFilters(currentFilters)
  }, [currentFilters])

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })

    router.push(`/search/${type}?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push(`/search/${type}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtros</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="city">Ciudad</Label>
          <Input
            id="city"
            placeholder="Ej: La Habana"
            value={filters.city || ""}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
          />
        </div>

        {type === "accommodations" && (
          <div>
            <Label htmlFor="accommodation-type">Tipo de alojamiento</Label>
            <Select value={filters.type || "todos"} onValueChange={(value) => setFilters({ ...filters, type: value })}>
              <SelectTrigger id="accommodation-type">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="casa-colonial">Casa Colonial</SelectItem>
                <SelectItem value="apartamento">Apartamento</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {type === "experiences" && (
          <div>
            <Label htmlFor="experience-category">Categoría</Label>
            <Select
              value={filters.category || "todas"}
              onValueChange={(value) => setFilters({ ...filters, category: value })}
            >
              <SelectTrigger id="experience-category">
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                <SelectItem value="cultura">Cultura</SelectItem>
                <SelectItem value="gastronomia">Gastronomía</SelectItem>
                <SelectItem value="aventura">Aventura</SelectItem>
                <SelectItem value="musica">Música</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {type === "transport" && (
          <div>
            <Label htmlFor="vehicle-type">Tipo de vehículo</Label>
            <Select value={filters.type || "todos"} onValueChange={(value) => setFilters({ ...filters, type: value })}>
              <SelectTrigger id="vehicle-type">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="auto-clasico">Auto Clásico</SelectItem>
                <SelectItem value="van">Van</SelectItem>
                <SelectItem value="taxi-privado">Taxi Privado</SelectItem>
                <SelectItem value="bus">Bus</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <div>
          <Label htmlFor="minPrice">Precio mínimo</Label>
          <Input
            id="minPrice"
            type="number"
            placeholder="$0"
            value={filters.minPrice || ""}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="maxPrice">Precio máximo</Label>
          <Input
            id="maxPrice"
            type="number"
            placeholder="$500"
            value={filters.maxPrice || ""}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
        </div>

        <div className="flex gap-2 pt-4">
          <Button onClick={applyFilters} className="flex-1">
            Aplicar
          </Button>
          <Button onClick={clearFilters} variant="outline">
            Limpiar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
