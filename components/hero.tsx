"use client"
import { Button } from "@/components/ui/button"
import { ArrowRight, Wrench, Shield, Clock } from "lucide-react"
import { EditableText } from "@/components/editable-text"
import { EditableImage } from "@/components/editable-image"
import { ColorThemeEditor } from "@/components/color-theme-editor"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="absolute top-4 right-4 z-10">
        <ColorThemeEditor />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance motorcycle-text-shadow">
                <EditableText
                  initialValue="MotoRepuestos Edward"
                  storageKey="hero-title"
                  className="inline"
                  render={(value) => (
                    <>
                      <span className="text-primary">{value.split(" ")[0]}</span>{" "}
                      <span className="text-secondary">{value.split(" ")[1]}</span>
                    </>
                  )}
                />
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-lg">
                <EditableText
                  initialValue="Tu taller de confianza para repuestos de motocicleta. Calidad garantizada, precios justos y servicio especializado en Bucaramanga."
                  storageKey="hero-subtitle"
                  type="textarea"
                />
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="motorcycle-hover">
                <EditableText initialValue="Ver Catálogo" storageKey="hero-button1" className="inline" />
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="motorcycle-hover bg-transparent">
                <EditableText initialValue="Contactar Taller" storageKey="hero-button2" className="inline" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Wrench className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">
                    <EditableText initialValue="Repuestos Originales" storageKey="feature1-title" className="inline" />
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    <EditableText initialValue="Calidad garantizada" storageKey="feature1-desc" className="inline" />
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                  <Shield className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold">
                    <EditableText initialValue="Taller Especializado" storageKey="feature2-title" className="inline" />
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    <EditableText
                      initialValue="Instalación profesional"
                      storageKey="feature2-desc"
                      className="inline"
                    />
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">
                    <EditableText initialValue="Atención Rápida" storageKey="feature3-title" className="inline" />
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    <EditableText initialValue="Servicio inmediato" storageKey="feature3-desc" className="inline" />
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
              <EditableImage
                initialSrc="/motorcycle-parts-and-tools-with-red-and-blue-theme.jpg"
                alt="Repuestos de motocicleta"
                storageKey="hero-image"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
              <EditableText initialValue="+1000 Productos" storageKey="hero-badge1" className="inline" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold">
              <EditableText initialValue="Soporte 24/7" storageKey="hero-badge2" className="inline" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
