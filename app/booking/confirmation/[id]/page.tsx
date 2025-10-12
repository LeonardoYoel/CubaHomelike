import { getSupabaseServerClient } from "@/lib/supabase-server"
import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Calendar, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"

interface ConfirmationPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ConfirmationPage({ params }: ConfirmationPageProps) {
  const { id } = await params
  const supabase = await getSupabaseServerClient()

  const { data: booking, error } = await supabase.from("bookings").select("*").eq("id", id).single()

  if (error || !booking) {
    notFound()
  }

  let itemData = null
  if (booking.booking_type === "accommodation") {
    const result = await supabase.from("accommodations").select("*").eq("id", booking.item_id).single()
    itemData = result.data
  } else if (booking.booking_type === "experience") {
    const result = await supabase.from("experiences").select("*").eq("id", booking.item_id).single()
    itemData = result.data
  } else if (booking.booking_type === "transport") {
    const result = await supabase.from("transport").select("*").eq("id", booking.item_id).single()
    itemData = result.data
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">¡Reserva confirmada!</h1>
            <p className="text-muted-foreground">
              Hemos recibido tu solicitud de reserva. Te contactaremos pronto para coordinar los detalles.
            </p>
          </div>

          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-4">Detalles de la reserva</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Número de reserva</span>
                  <span className="font-medium">{booking.id.slice(0, 8).toUpperCase()}</span>
                </div>

                {itemData && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Servicio</span>
                    <span className="font-medium">{itemData.title}</span>
                  </div>
                )}

                {booking.check_in_date && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Fechas</span>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">
                        {new Date(booking.check_in_date).toLocaleDateString()} -{" "}
                        {new Date(booking.check_out_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )}

                {booking.experience_date && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Fecha</span>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">{new Date(booking.experience_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                )}

                {booking.transport_start_date && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Fechas</span>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">
                        {new Date(booking.transport_start_date).toLocaleDateString()} -{" "}
                        {new Date(booking.transport_end_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )}

                {booking.pickup_location && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Recogida</span>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span className="font-medium">{booking.pickup_location}</span>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-3 border-t border-border">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-bold text-lg">${booking.total_price.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-4">Información de contacto</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.customer_email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.customer_phone}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Hemos enviado un correo de confirmación a tu email con todos los detalles de la reserva.
              </p>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Link href="/" className="flex-1">
              <Button variant="outline" className="w-full bg-transparent">
                Volver al inicio
              </Button>
            </Link>
            <Link href="/search/accommodations" className="flex-1">
              <Button className="w-full">Explorar más</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
