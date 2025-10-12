"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockUser } from "@/lib/mock-data"
import { useState } from "react"
import { User, Mail, Phone, Calendar, Shield, Edit2, Save, Heart, Clock, Star } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState(mockUser)

  const handleSave = () => {
    setIsEditing(false)
    // Aquí iría la lógica para guardar los cambios
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header del perfil */}
          <div className="mb-8">
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="relative">
                    <img
                      src={userData.avatar || "/placeholder.svg"}
                      alt={userData.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
                    />
                    {userData.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1.5">
                        <Shield className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h1 className="text-3xl font-bold text-foreground mb-1">{userData.name}</h1>
                        <p className="text-muted-foreground">Miembro desde {userData.joinedDate}</p>
                      </div>
                      <Button
                        variant={isEditing ? "default" : "outline"}
                        onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                        className="gap-2"
                      >
                        {isEditing ? (
                          <>
                            <Save className="h-4 w-4" />
                            Guardar
                          </>
                        ) : (
                          <>
                            <Edit2 className="h-4 w-4" />
                            Editar perfil
                          </>
                        )}
                      </Button>
                    </div>

                    <div className="flex flex-wrap gap-6 mt-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-semibold">{userData.stats.trips}</span>
                        <span className="text-muted-foreground">viajes</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Star className="h-4 w-4 text-secondary" />
                        <span className="font-semibold">{userData.stats.reviews}</span>
                        <span className="text-muted-foreground">reseñas</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Heart className="h-4 w-4 text-red-500" />
                        <span className="font-semibold">{userData.stats.wishlist}</span>
                        <span className="text-muted-foreground">favoritos</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs de contenido */}
          <Tabs defaultValue="info" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl">
              <TabsTrigger value="info">Información</TabsTrigger>
              <TabsTrigger value="bookings">Reservas</TabsTrigger>
              <TabsTrigger value="wishlist">Favoritos</TabsTrigger>
              <TabsTrigger value="settings">Ajustes</TabsTrigger>
            </TabsList>

            {/* Información personal */}
            <TabsContent value="info" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información personal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre completo</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          value={userData.name}
                          onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Correo electrónico</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={userData.email}
                          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          value={userData.phone}
                          onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Miembro desde</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input value={userData.joinedDate} disabled className="pl-10 bg-muted" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Biografía</Label>
                    <Textarea
                      id="bio"
                      value={userData.bio}
                      onChange={(e) => setUserData({ ...userData, bio: e.target.value })}
                      disabled={!isEditing}
                      rows={4}
                      placeholder="Cuéntanos sobre ti..."
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Identidad verificada</span>
                    <Badge variant="secondary" className="ml-auto">
                      Verificado
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reservas */}
            <TabsContent value="bookings">
              <Card>
                <CardHeader>
                  <CardTitle>Mis reservas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No tienes reservas activas</h3>
                    <p className="text-muted-foreground mb-6">
                      Comienza a explorar alojamientos y experiencias en Cuba
                    </p>
                    <Button asChild>
                      <a href="/">Explorar ahora</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Favoritos */}
            <TabsContent value="wishlist">
              <Card>
                <CardHeader>
                  <CardTitle>Lista de favoritos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Tu lista de favoritos está vacía</h3>
                    <p className="text-muted-foreground mb-6">
                      Guarda tus alojamientos y experiencias favoritas para encontrarlos fácilmente
                    </p>
                    <Button asChild>
                      <a href="/">Descubrir lugares</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Ajustes */}
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Preferencias</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Idioma</h4>
                        <p className="text-sm text-muted-foreground">Selecciona tu idioma preferido</p>
                      </div>
                      <Badge variant="outline">{userData.preferences.language}</Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Moneda</h4>
                        <p className="text-sm text-muted-foreground">Moneda para mostrar precios</p>
                      </div>
                      <Badge variant="outline">{userData.preferences.currency}</Badge>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h4 className="font-medium mb-4">Notificaciones</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Ofertas y promociones</span>
                        <Button variant="outline" size="sm">
                          Activar
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Recordatorios de viaje</span>
                        <Button variant="outline" size="sm">
                          Activar
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Mensajes de anfitriones</span>
                        <Button variant="outline" size="sm">
                          Activar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
