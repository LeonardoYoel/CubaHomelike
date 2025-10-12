import { getSupabaseServerClient } from "@/lib/supabase-server"
import { notFound } from "next/navigation"
import { BookingForm } from "@/components/booking-form"

interface BookingPageProps {
  params: Promise<{
    type: "accommodations" | "experiences" | "transport"
    id: string
  }>
}

export default async function BookingPage({ params }: BookingPageProps) {
  const { type, id } = await params
  const supabase = await getSupabaseServerClient()

  let item = null
  let error = null

  if (type === "accommodations") {
    const result = await supabase.from("accommodations").select("*").eq("id", id).single()
    item = result.data
    error = result.error
  } else if (type === "experiences") {
    const result = await supabase.from("experiences").select("*").eq("id", id).single()
    item = result.data
    error = result.error
  } else if (type === "transport") {
    const result = await supabase.from("transport").select("*").eq("id", id).single()
    item = result.data
    error = result.error
  }

  if (error || !item) {
    notFound()
  }

  return <BookingForm type={type} item={item} />
}
