import { ImageUploadHelper } from "@/components/image-upload-helper"

export default function ImagenesAdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Administrar Imágenes de Productos</h1>
          <p className="text-slate-600">
            Sube las imágenes reales de tus productos para reemplazar las imágenes de ejemplo.
          </p>
        </div>
        <ImageUploadHelper />
      </div>
    </div>
  )
}
