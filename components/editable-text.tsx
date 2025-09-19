"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Edit } from "lucide-react"

interface EditableTextProps {
  initialValue: string
  type?: "text" | "textarea"
  label: string
  className?: string
  storageKey?: string
  onSave?: (value: string) => void
}

export function EditableText({
  initialValue,
  type = "text",
  label,
  className = "",
  storageKey,
  onSave,
}: EditableTextProps) {
  const { isAdmin } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [value, setValue] = useState(initialValue)
  const [currentValue, setCurrentValue] = useState(initialValue)

  const handleSave = () => {
    setCurrentValue(value)
    setIsEditing(false)

    if (storageKey) {
      localStorage.setItem(storageKey, value)
    }

    if (onSave) {
      onSave(value)
    }
  }

  const handleCancel = () => {
    setValue(currentValue)
    setIsEditing(false)
  }

  return (
    <div className={`relative group ${className}`}>
      <span>{currentValue}</span>

      {isAdmin && (
        <>
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            size="sm"
            className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-600 hover:bg-red-700 text-white border-red-600"
          >
            <Edit className="w-3 h-3" />
          </Button>

          <Dialog open={isEditing} onOpenChange={setIsEditing}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Editar {label}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>{label}</Label>
                  {type === "textarea" ? (
                    <Textarea value={value} onChange={(e) => setValue(e.target.value)} rows={4} />
                  ) : (
                    <Input value={value} onChange={(e) => setValue(e.target.value)} />
                  )}
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={handleCancel}>
                    Cancelar
                  </Button>
                  <Button onClick={handleSave}>Guardar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}
