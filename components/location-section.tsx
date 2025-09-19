"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Navigation, Clock, Phone } from "lucide-react"
import { EditableText } from "./editable-text"

export function LocationSection() {
  const handleOpenMaps = () => {
    const latitude = "4.6097100"
    const longitude = "-74.0817500"
    const address = "Calle 123 #45-67, Bogotá, Colombia"

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

    if (isMobile) {
      window.open(`https://maps.google.com/maps?q=${latitude},${longitude}&navigate=yes`, "_blank")
    } else {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`, "_blank")
    }
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <EditableText
            initialValue="Visita Nuestro Almacén"
            label="Título Ubicación"
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          />

          <EditableText
            initialValue="Encuentra todos nuestros repuestos en nuestra tienda física. Te ayudamos a encontrar exactamente lo que necesitas para tu moto."
            type="textarea"
            label="Descripción Ubicación"
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="border-2 border-red-100 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-red-500 p-3 rounded-full mr-4">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">MotoRepuestos Edward</h3>
                  <p className="text-slate-600">Tu tienda de confianza</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-red-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Dirección</p>
                    <EditableText
                      initialValue="Calle 123 #45-67, Bogotá, Colombia"
                      type="textarea"
                      label="Dirección"
                      className="text-slate-600"
                    />
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Horarios de Atención</p>
                    <div className="text-slate-600 space-y-1">
                      <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
                      <p>Sábados: 8:00 AM - 4:00 PM</p>
                      <p>Domingos: 9:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Teléfono</p>
                    <EditableText
                      initialValue="+57 300 123 4567"
                      label="Teléfono Ubicación"
                      className="text-slate-600"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleOpenMaps}
                className="w-full mt-6 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3"
              >
                <Navigation className="h-5 w-5 mr-2" />
                Cómo Llegar - Abrir Navegador
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-100 shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.8234567890123!2d-74.0817500!3d4.6097100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzYnMzUuMCJOIDc0wrAwNCc1NC4zIlc!5e0!3m2!1ses!2sco!4v1234567890123!5m2!1ses!2sco"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-b-lg"
                />

                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="flex items-center">
                    <div className="bg-red-500 p-2 rounded-full mr-3">
                      <MapPin className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">MotoRepuestos Edward</p>
                      <p className="text-slate-600 text-xs">Almacén Principal</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg max-w-4xl mx-auto border border-slate-200">
            <EditableText
              initialValue="¿Por qué visitarnos?"
              label="Título Por Qué Visitarnos"
              className="text-xl font-bold text-slate-900 mb-4"
            />
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-red-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-red-500" />
                </div>
                <EditableText
                  initialValue="Ubicación Conveniente"
                  label="Título Ubicación Conveniente"
                  className="font-semibold text-slate-900 mb-2"
                />
                <p className="text-slate-600 text-sm">Fácil acceso y parqueadero disponible</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-500" />
                </div>
                <EditableText
                  initialValue="Horarios Amplios"
                  label="Título Horarios Amplios"
                  className="font-semibold text-slate-900 mb-2"
                />
                <p className="text-slate-600 text-sm">Abierto 7 días a la semana para tu comodidad</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-green-500" />
                </div>
                <EditableText
                  initialValue="Asesoría Experta"
                  label="Título Asesoría Experta"
                  className="font-semibold text-slate-900 mb-2"
                />
                <p className="text-slate-600 text-sm">Nuestro equipo te ayuda a encontrar el repuesto correcto</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
