"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdminEditButton } from "@/components/admin-edit-button"
import { Package } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface Product {
  id: string
  name: string
  description: string
  category: string
  brand: string
  availability: string
  stock: number
  images: string[]
}

interface ProductEditorProps {
  product: Product
}

export function ProductEditor({ product }: ProductEditorProps) {
  const { isAdmin } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [editedProduct, setEditedProduct] = useState(product)

  const handleSave = () => {
    // In a real app, this would save to database
    localStorage.setItem(`product_${product.id}`, JSON.stringify(editedProduct))
    setIsOpen(false)
  }

  if (!isAdmin) return null

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className="absolute top-2 left-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <AdminEditButton onClick={() => setIsOpen(true)} label="Editar Producto" variant="outline" />
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Editar Producto
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Nombre del producto</Label>
            <Input
              id="name"
              value={editedProduct.name}
              onChange={(e) => setEditedProduct({ ...editedProduct, name: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={editedProduct.description}
              onChange={(e) => setEditedProduct({ ...editedProduct, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Categoría</Label>
              <Input
                id="category"
                value={editedProduct.category}
                onChange={(e) => setEditedProduct({ ...editedProduct, category: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="brand">Marca</Label>
              <Input
                id="brand"
                value={editedProduct.brand}
                onChange={(e) => setEditedProduct({ ...editedProduct, brand: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="availability">Disponibilidad</Label>
              <Select
                value={editedProduct.availability}
                onValueChange={(value) => setEditedProduct({ ...editedProduct, availability: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="En Stock">En Stock</SelectItem>
                  <SelectItem value="Pocas Unidades">Pocas Unidades</SelectItem>
                  <SelectItem value="Bajo Pedido">Bajo Pedido</SelectItem>
                  <SelectItem value="Agotado">Agotado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                type="number"
                value={editedProduct.stock}
                onChange={(e) => setEditedProduct({ ...editedProduct, stock: Number.parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>Guardar Producto</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
