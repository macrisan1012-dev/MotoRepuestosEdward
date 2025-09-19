"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Phone, Mail, Clock, Headphones, Zap } from "lucide-react"
import { EditableText } from "./editable-text"

export function SupportSection() {
  const handleWhatsAppContact = (type: string) => {
    const phoneNumber = "573001234567"
    let message = ""

    switch (type) {
      case "general":
        message = "Hola! Necesito información general sobre sus productos y servicios."
        break
      case "technical":
        message = "Hola! Necesito soporte técnico para un repuesto de motocicleta."
        break
      case "sales":
        message = "Hola! Me interesa realizar una compra y necesito asesoría."
        break
      case "warranty":
        message = "Hola! Tengo una consulta sobre garantía de un producto."
        break
      default:
        message = "Hola! Me gustaría obtener información sobre MotoRepuestos Edward."
    }

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="soporte" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <EditableText initialValue="Soporte" label="Título Soporte" className="text-primary" /> Especializado
          </h2>

          <EditableText
            initialValue="Nuestro equipo de expertos está listo para ayudarte con cualquier consulta sobre repuestos de motocicleta"
            type="textarea"
            label="Descripción Soporte"
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <MessageCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <EditableText
                    initialValue="WhatsApp Directo"
                    label="Título WhatsApp"
                    className="text-xl font-semibold"
                  />
                  <p className="text-muted-foreground">Respuesta inmediata a tus consultas</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Headphones className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <EditableText
                    initialValue="Asesoría Técnica"
                    label="Título Asesoría"
                    className="text-xl font-semibold"
                  />
                  <p className="text-muted-foreground">Expertos en repuestos de motocicleta</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Zap className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <EditableText
                    initialValue="Respuesta Rápida"
                    label="Título Respuesta Rápida"
                    className="text-xl font-semibold"
                  />
                  <p className="text-muted-foreground">Atención en menos de 5 minutos</p>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                <h4 className="font-semibold">Horarios de Atención</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Lunes - Viernes:</span>
                  <span className="font-medium">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados:</span>
                  <span className="font-medium">8:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingos:</span>
                  <span className="font-medium">Cerrado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Card className="motorcycle-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <EditableText
                    initialValue="Consulta General"
                    label="Título Consulta General"
                    className="text-lg font-semibold"
                  />
                  <Badge className="bg-green-100 text-green-800">Disponible</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Información sobre productos, precios y disponibilidad
                </p>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleWhatsAppContact("general")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contactar por WhatsApp
                </Button>
              </CardContent>
            </Card>

            <Card className="motorcycle-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <EditableText
                    initialValue="Soporte Técnico"
                    label="Título Soporte Técnico"
                    className="text-lg font-semibold"
                  />
                  <Badge className="bg-green-100 text-green-800">Disponible</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Asesoría especializada para instalación y compatibilidad
                </p>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleWhatsAppContact("technical")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Soporte Técnico
                </Button>
              </CardContent>
            </Card>

            <Card className="motorcycle-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <EditableText
                    initialValue="Asesoría de Ventas"
                    label="Título Asesoría Ventas"
                    className="text-lg font-semibold"
                  />
                  <Badge className="bg-green-100 text-green-800">Disponible</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Ayuda para elegir los repuestos correctos para tu moto
                </p>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleWhatsAppContact("sales")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Asesoría de Ventas
                </Button>
              </CardContent>
            </Card>

            <Card className="motorcycle-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <EditableText initialValue="Garantías" label="Título Garantías" className="text-lg font-semibold" />
                  <Badge className="bg-green-100 text-green-800">Disponible</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Consultas sobre garantías y devoluciones</p>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleWhatsAppContact("warranty")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Consultar Garantía
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">WhatsApp</h3>
              <EditableText
                initialValue="+57 300 123 4567"
                label="Número WhatsApp"
                className="text-sm text-muted-foreground mb-4 block"
              />
              <Button
                variant="outline"
                size="sm"
                className="w-full bg-transparent"
                onClick={() => handleWhatsAppContact("general")}
              >
                Enviar Mensaje
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Teléfono</h3>
              <EditableText
                initialValue="+57 (1) 234-5678"
                label="Número Teléfono"
                className="text-sm text-muted-foreground mb-4 block"
              />
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Llamar Ahora
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 mx-auto mb-4">
                <Mail className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <EditableText
                initialValue="info@motorepuestosedward.com"
                label="Email"
                className="text-sm text-muted-foreground mb-4 block"
              />
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Enviar Email
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
