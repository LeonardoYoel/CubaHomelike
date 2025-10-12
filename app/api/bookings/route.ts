import { getSupabaseServerClient } from "@/lib/supabase-server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const bookingData = await request.json()
    const supabase = await getSupabaseServerClient()

    const { data, error } = await supabase.from("bookings").insert([bookingData]).select().single()

    if (error) {
      console.error("[v0] Error creating booking:", error)
      return NextResponse.json({ error: "Error al crear la reserva" }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Error in booking API:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
