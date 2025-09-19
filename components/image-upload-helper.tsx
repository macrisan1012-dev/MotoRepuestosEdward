"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, ImageIcon } from "lucide-react"

interface ProductImageUpload {
  productId: number
  productName: string
  currentImages: string[]
  suggestedName: string
}

export function ImageUploadHelper() {
  const [uploadedImages, setUploadedImages] = useState<Record<number, string[]>>({})

  const productsNeedingImages: ProductImageUpload[] = [
    {
      productId: 1,
      productName: "Pastillas de Freno Delanteras Premium - Yamaha",
      currentImages: ["/motorcycle-brake-pads.jpg"],
      suggestedName: "pastillas-freno-yamaha",
    },
    {
      productId: 2,
      productName: "Filtro de Aire Deportivo K&N - Honda",
      currentImages: ["/motorcycle-air-filter.jpg"],
      suggestedName: "filtro-aire-honda",
    },
    {
      productId: 3,
      productName: "Cadena de Transmisión 520 O-Ring - Kawasaki",
      currentImages: ["/motorcycle-chain.jpg"],
      suggestedName: "cadena-520-kawasaki",
    },
    {
      productId: 4,
      productName: "Bujías Iridium NGK - Suzuki",
      currentImages: ["/motorcycle-spark-plugs.jpg"],
      suggestedName: "bujias-iridium-suzuki",
    },
    {
      productId: 5,
      productName: "Amortiguador Trasero Ajustable YSS - KTM",
      currentImages: ["/motorcycle-rear-shock-absorber.jpg"],
      suggestedName: "amortiguador-yss-ktm",
    },
    {
      productId: 6,
      productName: "Kit de Embrague Completo Valeo - Bajaj",
      currentImages: ["/motorcycle-clutch-kit.jpg"],
      suggestedName: "kit-embrague-bajaj",
    },
    {
      productId: 7,
      productName: "Disco de Freno Delantero Brembo - Yamaha",
      currentImages: ["/motorcycle-brake-pads.jpg"],
      suggestedName: "disco-freno-brembo-yamaha",
    },
    {
      productId: 8,
      productName: "Batería Gel Yuasa YTX9-BS - Honda",
      currentImages: ["/motorcycle-spark-plugs.jpg"],
      suggestedName: "bateria-yuasa-honda",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Upload className="h-6 w-6 mr-2 text-red-500" />
            Guía para Cargar Imágenes de Productos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">Instrucciones:</h3>
            <ol className="list-decimal list-inside space-y-2 text-blue-800">
              <li>Prepara las imágenes de tus productos en formato JPG o PNG</li>
              <li>Nombra las imágenes usando el formato sugerido abajo</li>
              <li>Sube las imágenes usando el botón de carga de archivos en v0</li>
              <li>Las imágenes se guardarán automáticamente en la carpeta correcta</li>
            </ol>
          </div>

          <div className="grid gap-4">
            {productsNeedingImages.map((product) => (
              <Card key={product.productId} className="border-l-4 border-l-red-500">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-2">{product.productName}</h4>
                      <p className="text-sm text-slate-600 mb-2">
                        Nombre sugerido:{" "}
                        <code className="bg-slate-100 px-2 py-1 rounded">
                          {product.suggestedName}-1.jpg, {product.suggestedName}-2.jpg, etc.
                        </code>
                      </p>
                      <p className="text-xs text-slate-500">
                        Puedes subir múltiples imágenes para mostrar diferentes ángulos del producto
                      </p>
                    </div>
                    <div className="flex items-center ml-4">
                      <ImageIcon className="h-5 w-5 text-slate-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
