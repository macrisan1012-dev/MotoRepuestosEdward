"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, MapPin, Phone, MessageCircle, Clock, Mail } from "lucide-react"
import Link from "next/link"

export default function AdminConfiguracion() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [config, setConfig] = useState({
    storeName: "MotoRepuestos Edward",
    whatsappNumber: "573001234567",
    email: "info@motorepuestosedward.com",
    address: "Calle 123 #45-67, Bogotá, Colombia",
    coordinates: "4.6097,-74.0817",
    schedule: {
      monday: "8:00 AM - 6:00 PM",
      tuesday: "8:00 AM - 6:00 PM",
      wednesday: "8:00 AM - 6:00 PM",
      thursday: "8:00 AM - 6:00 PM",
      friday: "8:00 AM - 6:00 PM",
      saturday: "8:00 AM - 4:00 PM",
      sunday: "Cerrado",
    },
    description: "Especialistas en repuestos para motocicletas con más de 10 años de experiencia.",
    socialMedia: {
      facebook: "",
      instagram: "",
      youtube: "",
    },
  })

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    if (auth !== "true") {
      router.push("/admin")
    } else {
      setIsAuthenticated(true)
      // Load saved configuration
      const savedConfig = localStorage.getItem("storeConfig")
      if (savedConfig) {
        setConfig(JSON.parse(savedConfig))
      }
    }
  }, [router])

  const handleSave = async () => {
    setIsSaving(true)
    localStorage.setItem("storeConfig", JSON.stringify(config))

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSaving(false)
    alert("Configuración guardada exitosamente")
  }

  const handleScheduleChange = (day: string, value: string) => {
    setConfig((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [day]: value,
      },
    }))
  }

  if (!isAuthenticated) {
    return <div>Verificando autenticación...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Configuración del Sitio</h1>
            </div>
            <Button onClick={handleSave} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Store Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                Información de la Tienda
              </CardTitle>
              <CardDescription>Configuración básica de tu negocio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Nombre de la Tienda</Label>
                  <Input
                    id="storeName"
                    value={config.storeName}
                    onChange={(e) => setConfig({ ...config, storeName: e.target.value })}
                    placeholder="MotoRepuestos Edward"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email de Contacto</Label>
                  <Input
                    id="email"
                    type="email"
                    value={config.email}
                    onChange={(e) => setConfig({ ...config, email: e.target.value })}
                    placeholder="info@motorepuestosedward.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descripción del Negocio</Label>
                <Textarea
                  id="description"
                  value={config.description}
                  onChange={(e) => setConfig({ ...config, description: e.target.value })}
                  placeholder="Describe tu negocio..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-green-600" />
                Información de Contacto
              </CardTitle>
              <CardDescription>Números de teléfono y WhatsApp para contacto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="whatsapp">Número de WhatsApp</Label>
                <div className="flex">
                  <div className="flex items-center px-3 bg-muted border border-r-0 rounded-l-md">
                    <MessageCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <Input
                    id="whatsapp"
                    value={config.whatsappNumber}
                    onChange={(e) => setConfig({ ...config, whatsappNumber: e.target.value })}
                    placeholder="573001234567"
                    className="rounded-l-none"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Incluye el código de país (ej: 57 para Colombia)</p>
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-red-600" />
                Ubicación del Almacén
              </CardTitle>
              <CardDescription>Dirección física y coordenadas para el mapa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Dirección Completa</Label>
                <Textarea
                  id="address"
                  value={config.address}
                  onChange={(e) => setConfig({ ...config, address: e.target.value })}
                  placeholder="Calle 123 #45-67, Bogotá, Colombia"
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="coordinates">Coordenadas (Latitud, Longitud)</Label>
                <Input
                  id="coordinates"
                  value={config.coordinates}
                  onChange={(e) => setConfig({ ...config, coordinates: e.target.value })}
                  placeholder="4.6097,-74.0817"
                />
                <p className="text-xs text-muted-foreground">Puedes obtener las coordenadas desde Google Maps</p>
              </div>
            </CardContent>
          </Card>

          {/* Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-purple-600" />
                Horarios de Atención
              </CardTitle>
              <CardDescription>Configura los horarios de atención de tu almacén</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(config.schedule).map(([day, time]) => (
                <div key={day} className="flex items-center space-x-4">
                  <Label className="w-20 capitalize">
                    {day === "monday"
                      ? "Lunes"
                      : day === "tuesday"
                        ? "Martes"
                        : day === "wednesday"
                          ? "Miércoles"
                          : day === "thursday"
                            ? "Jueves"
                            : day === "friday"
                              ? "Viernes"
                              : day === "saturday"
                                ? "Sábado"
                                : "Domingo"}
                    :
                  </Label>
                  <Input
                    value={time}
                    onChange={(e) => handleScheduleChange(day, e.target.value)}
                    placeholder="8:00 AM - 6:00 PM"
                    className="flex-1"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Social Media */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-blue-600" />
                Redes Sociales (Opcional)
              </CardTitle>
              <CardDescription>Enlaces a tus redes sociales</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook</Label>
                  <Input
                    id="facebook"
                    value={config.socialMedia.facebook}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        socialMedia: { ...config.socialMedia, facebook: e.target.value },
                      })
                    }
                    placeholder="https://facebook.com/tu-pagina"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input
                    id="instagram"
                    value={config.socialMedia.instagram}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        socialMedia: { ...config.socialMedia, instagram: e.target.value },
                      })
                    }
                    placeholder="https://instagram.com/tu-cuenta"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="youtube">YouTube</Label>
                  <Input
                    id="youtube"
                    value={config.socialMedia.youtube}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        socialMedia: { ...config.socialMedia, youtube: e.target.value },
                      })
                    }
                    placeholder="https://youtube.com/tu-canal"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={isSaving} size="lg">
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Guardando..." : "Guardar Configuración"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
