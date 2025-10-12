"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Accommodation, Experience, Transport } from "@/lib/types"
import Image from "next/image"
import { Calendar, MapPin, Users } from "lucide-react"

interface BookingFormProps {
  type: "accommodations" | "experiences" | "transport"
  item: Accommodation | Experience | Transport
}

export function BookingForm({ type, item }: BookingFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    customer_country: "",
    check_in_date: "",
    check_out_date: "",
    experience_date: "",
    transport_start_date: "",
    transport_end_date: "",
    number_of_guests: "",
    number_of_participants: "",
    pickup_location: "",
    dropoff_location: "",
    special_requests: "",
    payment_method: "contact",
  })

  const calculateTotal = () => {
    if (type === "accommodations" && "price_per_night" in item) {
      const checkIn = new Date(formData.check_in_date)
      const checkOut = new Date(formData.check_out_date)
      const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
      return nights > 0 ? nights * item.price_per_night : 0
    } else if (type === "experiences" && "price_per_person" in item) {
      const participants = Number.parseInt(formData.number_of_participants) || 0
      return participants * item.price_per_person
    } else if (type === "transport" && "price_per_day" in item) {
      const startDate = new Date(formData.transport_start_date)
      const endDate = new Date(formData.transport_end_date)
      const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
      return days > 0 ? days * item.price_per_day : 0
    }
    return 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const total = calculateTotal()

      const bookingData = {
        booking_type: type.slice(0, -1),
        item_id: item.id,
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        customer_country: formData.customer_country || null,
        check_in_date: type === "accommodations" ? formData.check_in_date : null,
        check_out_date: type === "accommodations" ? formData.check_out_date : null,
        experience_date: type === "experiences" ? formData.experience_date : null,
        transport_start_date: type === "transport" ? formData.transport_start_date : null,
        transport_end_date: type === "transport" ? formData.transport_end_date : null,
        number_of_guests: type === "accommodations" ? Number.parseInt(formData.number_of_guests) || null : null,
        number_of_participants:
          type === "experiences" ? Number.parseInt(formData.number_of_participants) || null : null,
        pickup_location: type === "transport" ? formData.pickup_location : null,
        dropoff_location: type === "transport" ? formData.dropoff_location : null,
        special_requests: formData.special_requests || null,
        total_price: total,
        payment_method: formData.payment_method,
        status: "pending",
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      })

      if (!response.ok) {
        throw new Error("Error al crear la reserva")
      }

      const result = await response.json()
      router.push(`/booking/confirmation/${result.id}`)
    } catch (error) {
      console.error("[v0] Error creating booking:", error)
      alert("Hubo un error al procesar tu reserva. Por favor, intenta de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  const total = calculateTotal()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Completar reserva</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Información del cliente</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="customer_name">Nombre completo *</Label>
                    <Input
                      id="customer_name"
                      required
                      value={formData.customer_name}
                      onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="customer_email">Email *</Label>
                      <Input
                        id="customer_email"
                        type="email"
                        required
                        value={formData.customer_email}
                        onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="customer_phone">Teléfono *</Label>
                      <Input
                        id="customer_phone"
                        type="tel"
                        required
                        value={formData.customer_phone}
                        onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="customer_country">País</Label>
                    <Input
                      id="customer_country"
                      value={formData.customer_country}
                      onChange={(e) => setFormData({ ...formData, customer_country: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Detalles de la reserva</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {type === "accommodations" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="check_in_date">Fecha de entrada *</Label>
                          <Input
                            id="check_in_date"
                            type="date"
                            required
                            value={formData.check_in_date}
                            onChange={(e) => setFormData({ ...formData, check_in_date: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="check_out_date">Fecha de salida *</Label>
                          <Input
                            id="check_out_date"
                            type="date"
                            required
                            value={formData.check_out_date}
                            onChange={(e) => setFormData({ ...formData, check_out_date: e.target.value })}
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="number_of_guests">Número de huéspedes *</Label>
                        <Input
                          id="number_of_guests"
                          type="number"
                          min="1"
                          required
                          value={formData.number_of_guests}
                          onChange={(e) => setFormData({ ...formData, number_of_guests: e.target.value })}
                        />
                      </div>
                    </>
                  )}

                  {type === "experiences" && (
                    <>
                      <div>
                        <Label htmlFor="experience_date">Fecha de la experiencia *</Label>
                        <Input
                          id="experience_date"
                          type="date"
                          required
                          value={formData.experience_date}
                          onChange={(e) => setFormData({ ...formData, experience_date: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="number_of_participants">Número de participantes *</Label>
                        <Input
                          id="number_of_participants"
                          type="number"
                          min="1"
                          required
                          value={formData.number_of_participants}
                          onChange={(e) => setFormData({ ...formData, number_of_participants: e.target.value })}
                        />
                      </div>
                    </>
                  )}

                  {type === "transport" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="transport_start_date">Fecha de inicio *</Label>
                          <Input
                            id="transport_start_date"
                            type="date"
                            required
                            value={formData.transport_start_date}
                            onChange={(e) => setFormData({ ...formData, transport_start_date: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="transport_end_date">Fecha de fin *</Label>
                          <Input
                            id="transport_end_date"
                            type="date"
                            required
                            value={formData.transport_end_date}
                            onChange={(e) => setFormData({ ...formData, transport_end_date: e.target.value })}
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="pickup_location">Lugar de recogida *</Label>
                        <Input
                          id="pickup_location"
                          required
                          value={formData.pickup_location}
                          onChange={(e) => setFormData({ ...formData, pickup_location: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="dropoff_location">Lugar de entrega</Label>
                        <Input
                          id="dropoff_location"
                          value={formData.dropoff_location}
                          onChange={(e) => setFormData({ ...formData, dropoff_location: e.target.value })}
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <Label htmlFor="special_requests">Solicitudes especiales</Label>
                    <Textarea
                      id="special_requests"
                      rows={4}
                      value={formData.special_requests}
                      onChange={(e) => setFormData({ ...formData, special_requests: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Método de pago</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select
                    value={formData.payment_method}
                    onValueChange={(value) => setFormData({ ...formData, payment_method: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="contact">Contactar para coordinar pago</SelectItem>
                      <SelectItem value="cash">Efectivo al llegar</SelectItem>
                      <SelectItem value="transfer">Transferencia bancaria</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground mt-2">
                    No se realizará ningún cargo en línea. Coordinaremos el pago directamente contigo.
                  </p>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? "Procesando..." : "Confirmar reserva"}
              </Button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Resumen de reserva</h3>

                <div className="relative h-40 w-full rounded-lg overflow-hidden mb-4">
                  <Image
                    src={item.images[0] || "/placeholder.svg?height=200&width=300"}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <h4 className="font-medium mb-2">{item.title}</h4>

                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  {"city" in item && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{item.city}</span>
                    </div>
                  )}

                  {type === "accommodations" && formData.check_in_date && formData.check_out_date && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(formData.check_in_date).toLocaleDateString()} -{" "}
                        {new Date(formData.check_out_date).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  {type === "experiences" && formData.experience_date && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(formData.experience_date).toLocaleDateString()}</span>
                    </div>
                  )}

                  {type === "transport" && formData.transport_start_date && formData.transport_end_date && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(formData.transport_start_date).toLocaleDateString()} -{" "}
                        {new Date(formData.transport_end_date).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  {(formData.number_of_guests || formData.number_of_participants) && (
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>
                        {formData.number_of_guests || formData.number_of_participants}{" "}
                        {type === "experiences" ? "participantes" : "huéspedes"}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-4 text-center">
                  El pago se coordinará directamente con el proveedor del servicio
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
