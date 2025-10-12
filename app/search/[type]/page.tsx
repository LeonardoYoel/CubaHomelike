import { getSupabaseServerClient } from "@/lib/supabase-server"
import { SearchResults } from "@/components/search-results"
import { SearchFilters } from "@/components/search-filters"
import type { Accommodation, Experience, Transport } from "@/lib/types"

interface SearchPageProps {
  params: Promise<{
    type: "accommodations" | "experiences" | "transport"
  }>
  searchParams: Promise<{
    city?: string
    checkIn?: string
    checkOut?: string
    guests?: string
    minPrice?: string
    maxPrice?: string
    type?: string
    category?: string
  }>
}

export default async function SearchPage({ params, searchParams }: SearchPageProps) {
  const { type } = await params
  const filters = await searchParams
  const supabase = await getSupabaseServerClient()

  let results: Accommodation[] | Experience[] | Transport[] = []
  let error = null

  try {
    if (type === "accommodations") {
      let query = supabase.from("accommodations").select("*").eq("available", true)

      if (filters.city) {
        query = query.ilike("city", `%${filters.city}%`)
      }
      if (filters.guests) {
        query = query.gte("max_guests", Number.parseInt(filters.guests))
      }
      if (filters.minPrice) {
        query = query.gte("price_per_night", Number.parseFloat(filters.minPrice))
      }
      if (filters.maxPrice) {
        query = query.lte("price_per_night", Number.parseFloat(filters.maxPrice))
      }
      if (filters.type) {
        query = query.eq("type", filters.type)
      }

      const { data, error: queryError } = await query.order("rating", { ascending: false })
      results = (data as Accommodation[]) || []
      error = queryError
    } else if (type === "experiences") {
      let query = supabase.from("experiences").select("*").eq("available", true)

      if (filters.city) {
        query = query.ilike("city", `%${filters.city}%`)
      }
      if (filters.guests) {
        query = query.gte("max_participants", Number.parseInt(filters.guests))
      }
      if (filters.minPrice) {
        query = query.gte("price_per_person", Number.parseFloat(filters.minPrice))
      }
      if (filters.maxPrice) {
        query = query.lte("price_per_person", Number.parseFloat(filters.maxPrice))
      }
      if (filters.category) {
        query = query.eq("category", filters.category)
      }

      const { data, error: queryError } = await query.order("rating", { ascending: false })
      results = (data as Experience[]) || []
      error = queryError
    } else if (type === "transport") {
      let query = supabase.from("transport").select("*").eq("available", true)

      if (filters.city) {
        query = query.contains("available_cities", [filters.city])
      }
      if (filters.guests) {
        query = query.gte("capacity", Number.parseInt(filters.guests))
      }
      if (filters.minPrice) {
        query = query.gte("price_per_day", Number.parseFloat(filters.minPrice))
      }
      if (filters.maxPrice) {
        query = query.lte("price_per_day", Number.parseFloat(filters.maxPrice))
      }
      if (filters.type) {
        query = query.eq("vehicle_type", filters.type)
      }

      const { data, error: queryError } = await query.order("rating", { ascending: false })
      results = (data as Transport[]) || []
      error = queryError
    }
  } catch (e) {
    console.error("[v0] Error fetching search results:", e)
    error = e
  }

  const titles = {
    accommodations: "Alojamientos",
    experiences: "Experiencias",
    transport: "Transporte",
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{titles[type]}</h1>
          {filters.city && <p className="text-muted-foreground">Resultados en {filters.city}</p>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <SearchFilters type={type} currentFilters={filters} />
          </aside>

          <main className="lg:col-span-3">
            {error ? (
              <div className="text-center py-12">
                <p className="text-destructive">Error al cargar los resultados. Por favor, intenta de nuevo.</p>
              </div>
            ) : (
              <SearchResults type={type} results={results} />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
