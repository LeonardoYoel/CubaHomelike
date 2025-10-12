import { getSupabaseServerClient } from "@/lib/supabase-server"
import type { Transport } from "@/lib/types"
import { notFound } from "next/navigation"
import { TransportDetails } from "@/components/transport-details"

interface TransportPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function TransportPage({ params }: TransportPageProps) {
  const { id } = await params
  const supabase = await getSupabaseServerClient()

  const { data: transport, error } = await supabase.from("transport").select("*").eq("id", id).single()

  if (error || !transport) {
    notFound()
  }

  return <TransportDetails transport={transport as Transport} />
}
