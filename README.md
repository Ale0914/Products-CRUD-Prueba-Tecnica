# Products CRUD – Frontend

# Autora

# Lilia

Este proyecto es una aplicación web para listar y administrar productos, desarrollada como parte de una prueba técnica Frontend.

El objetivo principal fue construir una interfaz clara, usable y bien estructurada que consuma una API REST y permita realizar las operaciones básicas de un CRUD.

---

## Qué hace la aplicación

-  Muestra una lista de productos
-  Permite buscar por nombre, descripción o categoría
-  Crear nuevos productos con validaciones
-  Eliminar productos
-  Preview de imagen en tiempo real
-  Manejo de estados de carga y error
-  Diseño responsive (mobile y desktop)

---

## Tecnologías usadas

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Zod para validaciones de formularios

### Backend (provisto)
- Bun
- Hono
- Drizzle ORM
- PostgreSQL (Neon)

---

## Estructura del proyecto

frontend/
├─ src/
│ ├─ app/ # Rutas y páginas
│ ├─ components/ # Componentes reutilizables
│ ├─ hooks/ # Custom hooks
│ ├─ schemas/ # Validaciones (Zod)
│ ├─ services/ # Llamadas a la API
│ ├─ types/ # Tipos TypeScript
│ └─ styles/
├─ public/
├─ package.json
└─ README.md


---

## Requisitos previos

Antes de correr el frontend, asegúrate de que:

- Tienes Node.js 18 o superior
- El backend está corriendo en local

Por defecto, el frontend consume la API desde:

http://localhost:3001


---

## Cómo correr el proyecto

### 1️ Instalar dependencias

```bash
npm install

 2 Iniciar el servidor de desarrollo

npm run dev

La aplicación estará disponible en:

http://localhost:3000

Comunicación con el backend

Las peticiones se realizan a:

/api/products

La configuración de la API se encuentra en:

src/services/products.api.ts

Desde ahí se puede cambiar la URL base si es necesario.
Validaciones

Los formularios utilizan Zod para validar:

    Nombre obligatorio

    Precio numérico mayor a 0

    Categoría obligatoria

    Descripción mínima

    Imagen opcional (URL)

Esto ayuda a prevenir errores y mejora la experiencia del usuario.
Diseño y UX
    Interfaz limpia y clara

    Layout responsive

    Mejor uso del espacio en formularios

    Preview de imagen dinámico

    Feedback visual en errores y estados de carga

Notas finales

    El proyecto está organizado pensando en escalabilidad y mantenimiento.

    Se priorizó claridad del código y separación de responsabilidades.

    Está listo para extenderse con paginación, tests o deployment.
