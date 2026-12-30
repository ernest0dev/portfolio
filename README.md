# ernestodev

Portafolio profesional personal de Ernesto Fava, orientado a presentar servicios de producción audiovisual y creación de contenido.

## Objetivo del producto

Construir una web de una sola página que presente el trabajo audiovisual y facilite que potenciales clientes conozcan la propuesta profesional y puedan contactar a Ernesto. La web y sus contenidos comerciales todavía están en desarrollo.

## Público objetivo

Personas, marcas y organizaciones que buscan servicios de producción audiovisual o creación de contenido.

## Propuesta de valor

Mostrar proyectos audiovisuales y el enfoque creativo de forma clara y visual, junto con los servicios profesionales. La propuesta de valor se concretará con el contenido del portafolio y las siguientes fases del proyecto.

## Arquitectura funcional prevista para Home

La Home será una única ruta, con navegación por anclas y estas secciones previstas:

1. Header y navegación.
2. Hero con presentación y montaje audiovisual.
3. Galería de proyectos con miniaturas y reproducción integrada.
4. Servicios.
5. Enfoque creativo.
6. Sobre mí.
7. Contacto.
8. Footer.

Estas secciones y sus funcionalidades todavía no están implementadas.

## Dirección visual aprobada

La referencia aprobada es **Creative Commercial / Cinematic Editorial**: fondo oscuro Obsidian, acento verde, tipografía Inter, composiciones editoriales y modulares, protagonismo audiovisual, contraste entre superficies oscuras y claras y adaptación a escritorio y móvil. La implementación visual se realizará en una fase posterior siguiendo la propuesta de referencia y los componentes propios que se desarrollen dentro del repositorio. No se ha aprobado ni instalado una biblioteca externa de componentes.

## Stack tecnológico

- Next.js con App Router
- React
- TypeScript
- Tailwind CSS
- ESLint
- Lucide React (iconos; no es una biblioteca de componentes UI; disponible para componentes futuros)

Las versiones concretas están fijadas en `package-lock.json`.

## Estructura del proyecto

```text
src/
  app/                 # Rutas, layout y estilos globales
  components/
    layout/            # Componentes estructurales compartidos
    portfolio/         # Componentes de proyectos y galería
    sections/          # Secciones de la Home
    ui/                # Componentes de interfaz reutilizables
  data/                # Contenido estructurado
  lib/                 # Utilidades compartidas
  types/               # Tipos compartidos
public/
  brand/               # Recursos de marca
  images/              # Imágenes optimizadas
  videos/              # Referencias o archivos ligeros; no subir vídeo pesado
docs/                  # Documentación del proyecto
```

Las carpetas de componentes, datos y utilidades son puntos de organización inicial; no contienen todavía las secciones visuales.

## Instalación local

Requisitos: Node.js 24 LTS (24.x) y npm. El archivo `.nvmrc` fija la versión principal `24`. Desde la raíz del repositorio:

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000` para ver la página mínima de arranque.

### Gestor de paquetes

npm es el único gestor oficial. Usa `npm ci` para instalaciones reproducibles y `npm install` cuando sea necesario incorporar dependencias. No se utiliza pnpm ni se genera `pnpm-lock.yaml`.

## Comandos

```bash
npm run dev       # servidor local
npm run build     # compilación de producción
npm run start     # sirve la compilación
npm run lint      # ESLint
npm run typecheck # comprobación de tipos TypeScript
```

## Documentación y gestión del proyecto

- [Wiki](https://github.com/ernest0dev/portfolio/wiki): [Home](https://github.com/ernest0dev/portfolio/wiki/Home), [Product Overview](https://github.com/ernest0dev/portfolio/wiki/Product-Overview), [Architecture](https://github.com/ernest0dev/portfolio/wiki/Architecture), [Design System](https://github.com/ernest0dev/portfolio/wiki/Design-System), [Components](https://github.com/ernest0dev/portfolio/wiki/Components), [Portfolio Data Model](https://github.com/ernest0dev/portfolio/wiki/Portfolio-Data-Model), [Media Strategy](https://github.com/ernest0dev/portfolio/wiki/Media-Strategy), [Development Workflow](https://github.com/ernest0dev/portfolio/wiki/Development-Workflow), [Agent Guidelines](https://github.com/ernest0dev/portfolio/wiki/Agent-Guidelines), [Deployment](https://github.com/ernest0dev/portfolio/wiki/Deployment).
- [GitHub Project: ernestodev — Portfolio Development](https://github.com/users/ernest0dev/projects/5)
- [Issues](https://github.com/ernest0dev/portfolio/issues) y [Milestones](https://github.com/ernest0dev/portfolio/milestones) (M0–M6).
- [Gestión del proyecto](docs/project-management.md): campos del Project y configuración manual de vistas.

## Estrategia de ramas

- `main`: rama estable.
- `dev`: rama de integración y trabajo de desarrollo.
- Cada tarea se trabaja en una rama de funcionalidad derivada de `dev` y se presenta mediante Pull Request hacia `dev`.
- Ningún agente integra cambios directamente en `main`. La promoción de `dev` a `main` requiere revisión y aprobación humana.
- Este bootstrap se preparó en `dev`; no incluye merge ni publicación.

## Flujo de contribución

1. Elegir una Issue revisada y crear una rama desde `dev`.
2. Asignar un único agente responsable principal; coordinar para evitar que agentes editen simultáneamente los mismos archivos.
3. Mantener los cambios dentro del alcance de la Issue y evitar añadir secretos o medios pesados.
4. Ejecutar lint, comprobación de tipos y build antes de abrir el Pull Request.
5. Abrir un Pull Request hacia `dev`, enlazar la Issue y describir cambios y comprobaciones.
6. Integrar en `dev` después de revisión; promover a `main` solo con aprobación humana.

## Estado y próximas fases

**Implementado:** configuración inicial de Next.js, React, TypeScript, Tailwind CSS y ESLint; página mínima de arranque; alias `@/*`; documentación de proyecto.

**Previsto, todavía no implementado:** secciones de la Home, navegación por anclas, galería y reproducción, contenido de servicios, enfoque creativo, presentación personal, contacto y diseño responsive final.

**Siguientes fases sugeridas:** incorporar la referencia visual y los componentes propios al flujo de trabajo; evaluar una posible biblioteca externa solo con aprobación explícita; definir tokens y base de estilos, implementar la Home por secciones, y añadir medios optimizados y comportamiento de galería según requisitos concretos.
