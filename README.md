# Cabañas VIP

Sitio web de Cabañas VIP, en Santa Clara del Mar.

**Tecnologías:** React, TypeScript, Vite, Tailwind CSS, GSAP y Lenis.

## Cómo correrlo

Requiere Node.js 20.19 o superior (o 22.12 en adelante).

```bash
npm install
npm run dev
```

Abre en http://localhost:5173. La guía visual está en http://localhost:5173/estilos (solo en desarrollo).

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Revisa los tipos y genera la versión final en `dist` |
| `npm run preview` | Muestra la versión final |
| `npm run lint` | Revisa el código |

## Carpetas

```
src/
├── assets/
│   ├── logo/
│   ├── fotos/    Fotos por tema, cada una en tres anchos (800, 1600 y 2400)
│   ├── videos/   Videos cortos sin sonido, con la foto que se ve mientras cargan
│   └── anterior/ Fotos de la web vieja, sin uso
├── components/
│   ├── booking/  Formulario de reserva
│   ├── home/     Secciones del inicio
│   ├── layout/   Menú, pie de página, portada de página
│   ├── services/ El día de un huésped, en la página de servicios
│   └── ui/       Botones, títulos, tarjetas, galería, formularios
├── data/         Textos y datos: cabañas, servicios, reservas, contacto
├── hooks/        Lógica reutilizable de React
├── lib/          Funciones auxiliares y scroll suave
├── pages/        Una página por archivo
├── styles/       Colores, tipografías y espacios
└── types/        Tipos de TypeScript
```

Para cambiar un dato (capacidad, teléfono, condiciones) alcanza con editar `src/data`. Qué foto o video va en cada lugar se define en `src/data/media.ts`.
