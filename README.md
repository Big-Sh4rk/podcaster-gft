# Podcaster Pro

Una aplicación web moderna para descubrir y escuchar podcasts, construida con Next.js y React.

## Tecnologías Core

### Framework y Runtime

- **Next.js**: 15.3.3 (App Router)
- **React**: 18.3.1
- **Bun**: Runtime y package manager
- **TypeScript**: 5.x

### UI y Estilos

- **Tailwind CSS**: 3.4.1
- **Radix UI**: Componentes de UI accesibles
- **shadcn/ui**: Sistema de componentes
- **Lucide React**: 0.475.0 (Iconos)
- **class-variance-authority**: 0.7.1 (Variantes de componentes)

### Estado y Data Fetching

- **TanStack Query** (React Query): 5.51.1
- **React Hook Form**: 7.54.2
- **Zod**: 3.24.2 (Validación de schemas)

### Otras Dependencias

- **date-fns**: 3.6.0 (Manipulación de fechas)
- **Recharts**: 2.15.1 (Gráficos)
- **Embla Carousel**: 8.6.0 (Carruseles)

## Requisitos Previos

- **Bun** >= 1.0.0

Para instalar Bun:

```bash
curl -fsSL https://bun.sh/install | bash
```

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/Big-Sh4rk/podcaster-gft
cd podcaster-gft

# Instalar dependencias
bun install
```

## Modos de Ejecución

### Development Mode (Sin minimizar)

En este modo, la aplicación sirve los assets **sin minimizar** para facilitar el debugging:

```bash
bun run dev
```

La aplicación estará disponible en `http://localhost:9002`

**Características del modo Development:**

- Código JavaScript/CSS sin minimizar
- Source maps completos
- Hot Module Replacement (HMR)
- React DevTools habilitado
- Turbopack para builds más rápidos

### Production Mode (Optimizado y minimizado)

En este modo, todos los assets están **concatenados y minimizados** para máximo rendimiento:

```bash
# 1. Generar build de producción
bun run build

# 2. Iniciar servidor de producción
bun run start
```

**Características del modo Production:**

- JavaScript/CSS minimizado y ofuscado
- Tree shaking (eliminación de código no usado)
- Code splitting automático
- Optimización de imágenes
- Compresión de assets
- Source maps de producción (opcionales)

## Scripts Disponibles

```bash
# Desarrollo con Turbopack
bun run dev

# Build de producción
bun run build

# Servidor de producción
bun run start

# Linting
bun run lint

# Type checking
bun run typecheck
```

## Verificación de Minimización

### Para verificar que los assets están minimizados en producción:

1. Ejecuta `bun run build`
2. Observa el output en la terminal - verás los tamaños de los bundles
3. Ejecuta `bun run start`
4. Abre DevTools → Network
5. Inspecciona los archivos `.js` - estarán minimizados con nombres como `main-[hash].js`

### Para verificar modo development:

1. Ejecuta `bun run dev`
2. Abre DevTools → Network
3. Inspecciona los archivos `.js` - estarán sin minimizar y legibles

## Estructura del Proyecto

```
podcaster-gft/
├── src/
│   ├── app/              # App Router (Next.js 15)
│   ├── components/       # Componentes React
│   ├── lib/             # Utilidades y helpers
│   └── context/         # Context providers
├── public/              # Assets estáticos
└── next.config.ts       # Configuración de Next.js
```

## Configuración de Imágenes

La aplicación está configurada para permitir imágenes desde los siguientes dominios:

- `placehold.co`
- `images.unsplash.com`
- `picsum.photos`
- `*.mzstatic.com` (Apple Podcasts)

## Características

- 🎙️ Búsqueda y navegación de podcasts
- 🎵 Reproductor de audio integrado
- 📱 Diseño responsive
- 🎨 UI moderna con Tailwind CSS
- ⚡ Rendimiento optimizado con Next.js 15
- 🔍 SEO optimizado
- ♿ Accesibilidad con Radix UI
