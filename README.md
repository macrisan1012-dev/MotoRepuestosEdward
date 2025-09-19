# MotoRepuestos Edward

Una plataforma web moderna para la venta de repuestos de motocicletas, desarrollada con Next.js y React.

## 🏍️ Características

- **Catálogo de productos** con filtros avanzados por categoría, marca y precio
- **Búsqueda inteligente** de repuestos
- **Páginas de detalles** con especificaciones técnicas completas
- **Sistema de soporte** integrado con WhatsApp
- **Ubicación del almacén** con navegación GPS
- **Diseño responsivo** optimizado para móviles y desktop
- **Tema personalizado** con colores corporativos rojo y azul

## 🚀 Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de estilos
- **Shadcn/ui** - Componentes de interfaz
- **Lucide React** - Iconos

## 📦 Instalación

1. Clona el repositorio:
\`\`\`bash
git clone https://github.com/tu-usuario/moto-repuestos-edward.git
cd moto-repuestos-edward
\`\`\`

2. Instala las dependencias:
\`\`\`bash
npm install
# o
yarn install
# o
pnpm install
\`\`\`

3. Ejecuta el servidor de desarrollo:
\`\`\`bash
npm run dev
# o
yarn dev
# o
pnpm dev
\`\`\`

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🛠️ Configuración

### Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

\`\`\`env
# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567

# Ubicación del almacén
NEXT_PUBLIC_STORE_ADDRESS="Tu dirección completa"
NEXT_PUBLIC_STORE_COORDINATES="lat,lng"
\`\`\`

### Personalización

- **Productos**: Edita `lib/products-data.ts` para agregar tus productos
- **Colores**: Modifica `app/globals.css` para cambiar la paleta de colores
- **Información de contacto**: Actualiza los componentes en `components/`

## 📁 Estructura del Proyecto

\`\`\`
├── app/                    # App Router de Next.js
│   ├── page.tsx           # Página principal
│   ├── producto/          # Páginas de productos
│   └── admin/             # Panel administrativo
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes base de shadcn/ui
│   ├── header.tsx        # Encabezado
│   ├── footer.tsx        # Pie de página
│   └── ...
├── lib/                  # Utilidades y datos
│   ├── products-data.ts  # Base de datos de productos
│   └── utils.ts          # Funciones auxiliares
└── public/               # Archivos estáticos
    └── images/           # Imágenes de productos
\`\`\`

## 🎨 Personalización de Marca

El proyecto está configurado con:
- **Colores principales**: Rojo (#DC2626) y Azul (#2563EB)
- **Tipografía**: Inter para textos y Roboto para títulos
- **Temática**: Diseño orientado a motocicletas y repuestos

## 📱 Funcionalidades

### Catálogo de Productos
- Filtros por categoría (Motor, Frenos, Suspensión, etc.)
- Búsqueda por nombre o código
- Ordenamiento por precio y popularidad
- Indicadores de disponibilidad

### Soporte al Cliente
- Chat directo por WhatsApp
- Formulario de contacto
- Soporte técnico especializado
- Asesoría personalizada

### Ubicación
- Mapa interactivo del almacén
- Navegación GPS integrada
- Información de horarios
- Datos de contacto

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Despliega automáticamente

### Otros Proveedores
El proyecto es compatible con cualquier proveedor que soporte Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Contacto

**MotoRepuestos Edward**
- WhatsApp: [Configurar número]
- Email: [Configurar email]
- Dirección: [Configurar dirección]

---

Desarrollado con ❤️ para la comunidad motociclista
