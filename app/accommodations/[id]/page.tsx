import { getSupabaseServerClient } from "@/lib/supabase-server"
import type { Accommodation } from "@/lib/types"
import { notFound } from "next/navigation"
import { AccommodationDetails } from "@/components/accommodation-details"

interface AccommodationPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function AccommodationPage({ params }: AccommodationPageProps) {
  const { id } = await params
  const supabase = await getSupabaseServerClient()

  const { data: accommodation, error } = await supabase.from("accommodations").select("*").eq("id", id).single()

  if (error || !accommodation) {
    notFound()
  }

  return <AccommodationDetails accommodation={accommodation as Accommodation} />
}
