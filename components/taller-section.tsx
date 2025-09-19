"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Clock, Shield, Users, Settings } from "lucide-react"
import { EditableText } from "./editable-text"
import { EditableServiceList } from "./editable-service-list"

export function TallerSection() {
  const handleWhatsAppContact = () => {
    const phoneNumber = "573001234567"
    const message = "Hola! Me interesa información sobre los servicios de taller mecánico."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="taller" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            <EditableText initialValue="Taller" storageKey="taller_title_main" className="text-primary inline" />{" "}
            <EditableText
              initialValue="Mecánico"
              storageKey="taller_title_secondary"
              className="text-secondary inline"
            />
          </h2>

          <EditableText
            initialValue="Servicio especializado en mantenimiento y reparación de motocicletas con técnicos certificados"
            type="textarea"
            storageKey="taller_description"
            className="text-xl text-muted-foreground max-w-2xl mx-auto block"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="motorcycle-hover">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">
                  <EditableText initialValue="Mantenimiento General" storageKey="taller_maintenance_title" />
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <EditableServiceList
                storageKey="maintenance_services"
                initialServices={[
                  "Cambio de aceite y filtros",
                  "Revisión de frenos",
                  "Ajuste de cadena",
                  "Revisión general",
                ]}
              />
            </CardContent>
          </Card>

          <Card className="motorcycle-hover">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Settings className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-lg">
                  <EditableText initialValue="Reparaciones" storageKey="taller_repairs_title" />
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <EditableServiceList
                storageKey="repair_services"
                initialServices={["Reparación de motor", "Sistema eléctrico", "Transmisión", "Suspensión"]}
              />
            </CardContent>
          </Card>

          <Card className="motorcycle-hover">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">
                  <EditableText initialValue="Instalación" storageKey="taller_installation_title" />
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <EditableServiceList
                storageKey="installation_services"
                initialServices={["Instalación de repuestos", "Accesorios", "Modificaciones", "Garantía incluida"]}
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">
                <EditableText initialValue="Técnicos Certificados" storageKey="taller_certified_title" />
              </h3>
              <p className="text-sm text-muted-foreground">
                <EditableText
                  initialValue="Personal especializado"
                  storageKey="taller_certified_desc"
                  className="inline"
                />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
              <Clock className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-semibold">
                <EditableText initialValue="Servicio Rápido" storageKey="taller_fast_service_title" />
              </h3>
              <p className="text-sm text-muted-foreground">
                <EditableText
                  initialValue="Diagnóstico inmediato"
                  storageKey="taller_fast_service_desc"
                  className="inline"
                />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">
                <EditableText initialValue="Garantía Total" storageKey="taller_warranty_title" />
              </h3>
              <p className="text-sm text-muted-foreground">
                <EditableText
                  initialValue="En todos los trabajos"
                  storageKey="taller_warranty_desc"
                  className="inline"
                />
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-green-600 hover:bg-green-700" onClick={handleWhatsAppContact}>
            <Wrench className="h-4 w-4 mr-2" />
            <EditableText initialValue="Agendar Cita en Taller" storageKey="taller_button_text" className="inline" />
          </Button>
        </div>
      </div>
    </section>
  )
}
