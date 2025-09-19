"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Eye, MessageCircle } from "lucide-react"
import { products, categories, brands, searchProducts } from "@/lib/products-data"
import { EditableText } from "@/components/editable-text"
import { EditableImage } from "@/components/editable-image"
import { ProductEditor } from "@/components/product-editor"

export function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todas")
  const [selectedBrand, setSelectedBrand] = useState("Todas")
  const [sortBy, setSortBy] = useState("name")

  const filteredProducts = useMemo(() => {
    let filtered = products

    // Apply search filter
    if (searchTerm) {
      filtered = searchProducts(searchTerm)
    }

    // Apply category filter
    if (selectedCategory !== "Todas") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Apply brand filter
    if (selectedBrand !== "Todas") {
      filtered = filtered.filter((product) => product.brand === selectedBrand)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [searchTerm, selectedCategory, selectedBrand, sortBy])

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "En Stock":
        return "bg-green-100 text-green-800 border-green-200"
      case "Pocas Unidades":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Bajo Pedido":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Agotado":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const categoryOptions = ["Todas", ...categories.map((cat) => cat.name)]
  const brandOptions = ["Todas", ...brands.map((brand) => brand.name)]

  return (
    <section id="catalogo" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <EditableText initialValue="Nuestro" storageKey="catalog_title_1" className="inline" />{" "}
            <EditableText initialValue="Catálogo" storageKey="catalog_title_2" className="text-primary inline" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <EditableText
              initialValue="Encuentra los repuestos que necesitas para tu motocicleta con la mejor calidad"
              storageKey="catalog_description"
              type="textarea"
              className="inline"
            />
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar repuestos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Marca" />
                </SelectTrigger>
                <SelectContent>
                  {brandOptions.map((brand) => (
                    <SelectItem key={brand} value={brand}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Nombre A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Mostrando {filteredProducts.length} de {products.length} productos
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="motorcycle-hover group relative">
              <ProductEditor product={product} />

              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <EditableImage
                    initialSrc={product.images[0] || "/placeholder.svg"}
                    alt={product.name}
                    storageKey={`product_image_${product.id}`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge
                    className={`absolute top-2 right-2 ${getAvailabilityColor(product.availability)}`}
                    variant="outline"
                  >
                    {product.availability}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {product.brand}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {product.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                  <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">Consultar precio</span>
                    <span className="text-xs text-muted-foreground">Stock: {product.stock}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 space-y-2">
                <div className="flex gap-2 w-full">
                  <Button className="flex-1" size="sm" disabled={product.availability === "Agotado"}>
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Consultar
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`/producto/${product.id}`}>
                      <Eye className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No se encontraron productos que coincidan con tu búsqueda.</p>
            <Button
              variant="outline"
              className="mt-4 bg-transparent"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("Todas")
                setSelectedBrand("Todas")
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
