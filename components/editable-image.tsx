"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AdminEditButton } from "@/components/admin-edit-button"
import { Upload, ImageIcon } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface EditableImageProps {
  initialSrc: string
  alt: string
  storageKey: string
  className?: string
}

export function EditableImage({ initialSrc, alt, storageKey, className }: EditableImageProps) {
  const { isAdmin } = useAuth()
  const [src, setSrc] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(storageKey) || initialSrc
    }
    return initialSrc
  })
  const [isOpen, setIsOpen] = useState(false)
  const [tempSrc, setTempSrc] = useState(src)

  const handleSave = () => {
    setSrc(tempSrc)
    localStorage.setItem(storageKey, tempSrc)
    setIsOpen(false)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setTempSrc(result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="relative group">
      <img src={src || "/placeholder.svg"} alt={alt} className={className} />

      {isAdmin && (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <AdminEditButton
                onClick={() => {
                  setTempSrc(src)
                  setIsOpen(true)
                }}
                label="Editar Imagen"
                variant="outline"
              />
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Editar Imagen
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="image-url">URL de la imagen</Label>
                <Input
                  id="image-url"
                  value={tempSrc}
                  onChange={(e) => setTempSrc(e.target.value)}
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">O subir archivo</p>
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 hover:border-muted-foreground/50 transition-colors">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Haz clic para subir imagen</p>
                  </div>
                  <Input id="file-upload" type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </Label>
              </div>

              {tempSrc && (
                <div className="mt-4">
                  <Label>Vista previa:</Label>
                  <div className="mt-2 border rounded-lg overflow-hidden">
                    <img src={tempSrc || "/placeholder.svg"} alt="Vista previa" className="w-full h-32 object-cover" />
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave}>Guardar Imagen</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
