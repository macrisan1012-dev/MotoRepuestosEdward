"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AdminEditButton } from "@/components/admin-edit-button"
import { Palette } from "lucide-react"

interface ColorThemeEditorProps {
  className?: string
}

export function ColorThemeEditor({ className }: ColorThemeEditorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [colors, setColors] = useState({
    primary: "#be123c",
    secondary: "#3b82f6",
    background: "#ffffff",
    foreground: "#0a0a0a",
    accent: "#3b82f6",
    muted: "#f8f9fa",
  })

  const handleColorChange = (colorKey: string, value: string) => {
    setColors((prev) => ({ ...prev, [colorKey]: value }))
  }

  const applyColors = () => {
    const root = document.documentElement

    // Convert hex to oklch (simplified conversion for demo)
    const hexToOklch = (hex: string) => {
      // This is a simplified conversion - in production you'd use a proper color library
      const r = Number.parseInt(hex.slice(1, 3), 16) / 255
      const g = Number.parseInt(hex.slice(3, 5), 16) / 255
      const b = Number.parseInt(hex.slice(5, 7), 16) / 255

      // Simple lightness calculation
      const lightness = 0.299 * r + 0.587 * g + 0.114 * b
      return `${lightness} 0.2 0`
    }

    root.style.setProperty("--primary", hexToOklch(colors.primary))
    root.style.setProperty("--secondary", hexToOklch(colors.secondary))
    root.style.setProperty("--background", colors.background === "#ffffff" ? "1 0 0" : "0.1 0 0")
    root.style.setProperty("--foreground", colors.foreground === "#0a0a0a" ? "0.1 0 0" : "0.95 0 0")
    root.style.setProperty("--accent", hexToOklch(colors.accent))

    // Save to localStorage
    localStorage.setItem("customColors", JSON.stringify(colors))
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className={className}>
          <AdminEditButton onClick={() => setIsOpen(true)} label="Editar Colores" variant="outline" />
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Editor de Colores
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="primary">Color Primario</Label>
              <div className="flex gap-2">
                <Input
                  id="primary"
                  type="color"
                  value={colors.primary}
                  onChange={(e) => handleColorChange("primary", e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={colors.primary}
                  onChange={(e) => handleColorChange("primary", e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="secondary">Color Secundario</Label>
              <div className="flex gap-2">
                <Input
                  id="secondary"
                  type="color"
                  value={colors.secondary}
                  onChange={(e) => handleColorChange("secondary", e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={colors.secondary}
                  onChange={(e) => handleColorChange("secondary", e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="background">Fondo</Label>
              <div className="flex gap-2">
                <Input
                  id="background"
                  type="color"
                  value={colors.background}
                  onChange={(e) => handleColorChange("background", e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={colors.background}
                  onChange={(e) => handleColorChange("background", e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="foreground">Texto</Label>
              <div className="flex gap-2">
                <Input
                  id="foreground"
                  type="color"
                  value={colors.foreground}
                  onChange={(e) => handleColorChange("foreground", e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={colors.foreground}
                  onChange={(e) => handleColorChange("foreground", e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={applyColors}>Aplicar Colores</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
