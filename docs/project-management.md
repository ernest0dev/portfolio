# Gestión del proyecto en GitHub

Estado de seguimiento actualizado el 2 de enero de 2027. Las fechas de cierre e integración se expresan en UTC.

## Recursos

- [GitHub Project #5](https://github.com/users/ernest0dev/projects/5).
- [Repositorio](https://github.com/ernest0dev/portfolio).
- [Issues](https://github.com/ernest0dev/portfolio/issues) y [milestones](https://github.com/ernest0dev/portfolio/milestones).
- [Wiki](https://github.com/ernest0dev/portfolio/wiki).

## Milestones e Issues

| Milestone | Issues | Estado de las Issues |
|---|---:|---|
| M0 — Project Foundation | #1–#4 | Cerradas con razón `completed`. |
| M1 — Design System | #5–#6 | Abiertas. |
| M2 — Home Structure | #7–#14 | Abiertas. |
| M3 — Audiovisual Portfolio | #15–#21 | Abiertas. |
| M4 — Contact & Lead Generation | #22–#26 | Abiertas. |
| M5 — Quality & Optimization | #27–#32 | Abiertas. |
| M6 — Deployment | #33–#35 | Abiertas. |

Fechas reales de cierre de M0, obtenidas de `closed_at` (UTC):

| Issue | Fecha de cierre |
|---|---|
| #1 | 2026-12-28 06:03:16 |
| #2 | 2026-12-30 04:49:26 |
| #3 | 2026-12-30 04:49:27 |
| #4 | 2026-12-30 04:49:29 |

No se han definido fechas objetivo. No deben inferirse fechas de entrega a partir de fechas de creación, actualización o cierre.

## Pull Requests

| PR | Estado | Integración en `dev` (UTC) |
|---|---|---|
| [#36](https://github.com/ernest0dev/portfolio/pull/36) | Merged | 2026-12-28 04:42:53 |
| [#37](https://github.com/ernest0dev/portfolio/pull/37) | Merged | 2026-12-28 06:02:56 |
| [#38](https://github.com/ernest0dev/portfolio/pull/38) | Merged (squash) | 2026-12-30 02:16:20 |
| [#39](https://github.com/ernest0dev/portfolio/pull/39) | Merged (squash) | 2026-12-30 04:48:40 |
| [#40](https://github.com/ernest0dev/portfolio/pull/40) | Cerrado sin merge; diff vacío | 2027-01-02 04:02:33 |

Los PR #36–#39 se integraron en `dev`, no en `main`. El PR #40 se cerró porque su contenido ya estaba en `dev` mediante el commit `e9bc92f`; no se perdió contenido al cerrarlo. La rama del PR #40 queda pendiente de eliminación manual porque la integración disponible no expone una operación para borrar refs de GitHub.

## GitHub Project #5

### Campos

El Project contiene los campos Title, Assignees, Status, Labels, Linked pull requests, Milestone, Repository, Reviewers, Parent issue, Sub-issues progress, Created, Updated, Closed, Priority, Agent, Area y Estimate.

Opciones documentadas:
- Status: Backlog, Ready, In Progress, In Review, Blocked, Done.
- Priority: Critical, High, Medium, Low.
- Agent: Codex, Kilo Code, Claude, Copilot, Human.
- Area: Architecture, UI, Frontend, Media, Portfolio, Contact, SEO, DevOps, Performance, Documentation.
- Estimate: número.

### Estados observados

| Elementos | Status del Project |
|---|---|
| Issues #1–#4 | Done |
| Issues #5–#6 | Ready |
| Issues #7–#35 | Backlog |
| PR #36–#39 | Done |

El estado de una Issue en GitHub y el campo Status de su elemento en Projects son datos distintos. Cerrar una Issue no garantiza que el elemento del Project cambie automáticamente a Done.

Las Issues #5 y #6 están asignadas a `ernest0dev`, con Priority High y Area UI. Los campos Agent y Estimate no tienen asignaciones registradas.

**Decisión de gestión pendiente de aplicar en Projects:** la Issue #6 depende de los tokens aprobados en #5. Hasta que #5 esté completada, el Status de #6 debe pasar de Ready a Blocked. La Issue permanece abierta; no se debe cerrar ni cambiar su milestone.

### Fechas

El Project ya dispone de los campos nativos Created, Updated y Closed. No se añadirá un campo Completed date: para Issues, Closed ya representa la fecha real de cierre. No se añadirá Target date ni se introducirán fechas en la Roadmap hasta que exista una planificación aprobada.

### Vistas

Configuración verificada:
- **Task Table:** Table, sin filtros ni agrupación; columnas Title, Assignees, Status, Milestone, Priority, Agent, Area y Estimate.
- **Board:** Board agrupado por Status, sin filtros; columnas Title, Assignees, Milestone, Priority, Agent y Area.
- **Roadmap:** Roadmap agrupado por Milestone, sin filtro ni orden; columnas Title, Assignees, Status, Linked pull requests y Sub-issues progress.

Mejoras acordadas como propuesta de configuración:
1. Filtrar Board y Task Table para mostrar Issues y no mezclar Pull Requests con tareas.
2. Ordenar Task Table por Milestone y Priority.
3. Crear una vista «Activo» que muestre elementos Ready, In Progress, In Review y Blocked.
4. Mantener Roadmap sin fechas hasta aprobar una planificación.

Estas modificaciones de vistas y el cambio de Status de #6 requieren aplicarse desde la interfaz de GitHub Projects; no están implementados por este documento.

## Decisiones sobre Issues

- **#2:** su área se corrigió de `area:architecture` a `area:documentation`.
- **#5:** debe resolverse primero. No fijar tokens sin revisar la referencia visual aprobada. Distinguir valores confirmados de decisiones pendientes.
- **#6:** depende de los tokens aprobados de #5; no comenzar su implementación antes de aprobarlos.
- **#12 y #22:** no son duplicadas. #12 corresponde a la presentación de Contacto en Home; #22 al diseño del formulario y sus validaciones.
- **#20, #29 y #30:** mantener las tres Issues, delimitando sus responsabilidades. #20 define estrategia y formato de medios; #29 implementa y optimiza imágenes y miniaturas; #30 implementa y mide reproducción y entrega de vídeo.
- **#26:** se clasificó como `type:feature`, `area:contact`, `priority:medium`, porque define y aplica una capacidad de protección contra spam. La solución técnica sigue pendiente de elegir el flujo de envío y la plataforma.

## Wiki y documentación

La Wiki tiene diez páginas y requiere sincronización con las convenciones actuales del repositorio. En particular, su afirmación de que no existe una convención de commits aprobada contradice las convenciones Conventional Commits de README y AGENTS.md. También conserva información antigua sobre la configuración del GitHub Project y los labels.

La Wiki debe revisarse para evitar duplicar las reglas operativas mantenidas en README y AGENTS.md. Se propone que:
- README presente el proyecto y enlace a las fuentes operativas.
- AGENTS.md contenga las instrucciones que deben seguir los agentes.
- La Wiki conserve decisiones de producto, arquitectura, diseño, datos y estrategia de medios; las páginas de workflow deben enlazar a README/AGENTS.md en vez de mantener copias contradictorias.

La Wiki es un repositorio Git separado. Su actualización debe hacerse como una tarea documental controlada y verificarse después de publicar los cambios.

## Flujo de trabajo y protección de ramas

- `main` es la rama estable.
- `dev` es la rama de integración.
- Cada tarea se desarrolla en una rama creada desde `dev` y se integra mediante Pull Request.
- Los cambios no deben escribirse directamente en `dev` ni en `main`.
- La promoción a `main` requiere revisión y aprobación humana.
- Usar Conventional Commits.
- Usar `Refs #n` para relacionar una tarea sin activar el cierre automático. Los keywords `Closes`, `Fixes` y `Resolves` cierran al integrar en la rama predeterminada `main`, no al fusionar en `dev`.
- Las Issues se cierran manualmente tras comprobar sus criterios de aceptación cuando corresponda.

Se recomienda configurar protección de `dev` para exigir Pull Requests. Antes de aplicarla deben revisarse las reglas disponibles, permisos, excepciones y compatibilidad con el flujo de integración. Esta protección no está activada por esta actualización documental.

## Siguiente trabajo: M1

1. Revisar y aportar la referencia visual aprobada.
2. Completar #5: definir tokens de color, tipografía y espaciado respaldados por esa referencia y obtener aprobación humana.
3. Solo después, implementar #6: componentes UI base y estados interactivos, usando los tokens aprobados.

No asignar agentes automáticamente ni estimar fechas. Un único agente debe ser responsable de cada tarea; la revisión humana es obligatoria para decisiones visuales y para la promoción a `main`.
