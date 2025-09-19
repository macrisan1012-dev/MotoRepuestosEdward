"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { AdminEditButton } from "@/components/admin-edit-button"
import { CheckCircle, Plus, X } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface EditableServiceListProps {
  storageKey: string
  initialServices: string[]
}

export function EditableServiceList({ storageKey, initialServices }: EditableServiceListProps) {
  const { isAdmin } = useAuth()
  const [services, setServices] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : initialServices
    }
    return initialServices
  })
  const [isOpen, setIsOpen] = useState(false)
  const [tempServices, setTempServices] = useState(services)

  const handleSave = () => {
    setServices(tempServices)
    localStorage.setItem(storageKey, JSON.stringify(tempServices))
    setIsOpen(false)
  }

  const addService = () => {
    setTempServices([...tempServices, "Nuevo servicio"])
  }

  const removeService = (index: number) => {
    setTempServices(tempServices.filter((_, i) => i !== index))
  }

  const updateService = (index: number, value: string) => {
    const updated = [...tempServices]
    updated[index] = value
    setTempServices(updated)
  }

  return (
    <div className="relative group">
      <ul className="space-y-2 text-sm text-muted-foreground">
        {services.map((service: string, index: number) => (
          <li key={index} className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
            <span>{service}</span>
          </li>
        ))}
      </ul>

      {isAdmin && (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <AdminEditButton
                onClick={() => {
                  setTempServices([...services])
                  setIsOpen(true)
                }}
                label="Editar Servicios"
                variant="outline"
              />
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Lista de Servicios</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {tempServices.map((service, index) => (
                <div key={index} className="flex gap-2">
                  <Input value={service} onChange={(e) => updateService(index, e.target.value)} className="flex-1" />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeService(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              <Button variant="outline" onClick={addService} className="w-full bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                Agregar Servicio
              </Button>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>Guardar Servicios</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
