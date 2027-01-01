# Gestión del proyecto en GitHub

Estado de seguimiento del portafolio verificado el 1 de enero de 2027.

## Recursos

- GitHub Project: [ernestodev — Portfolio Development](https://github.com/users/ernest0dev/projects/5).
- Repositorio: [ernest0dev/portfolio](https://github.com/ernest0dev/portfolio).
- Issues: 35 tareas, organizadas en los milestones M0–M6.
- Wiki: [portfolio/wiki](https://github.com/ernest0dev/portfolio/wiki). El contenido del Wiki no se pudo auditar desde esta conexión; no se certifica aquí el estado de sus páginas.

## Estado de milestones e Issues

| Milestone | Issues | Estado verificado |
|---|---:|---|
| M0 — Project Foundation | #1–#4 | Completado: las cuatro Issues están cerradas con razón `completed`. |
| M1 — Design System | #5–#6 | En curso de preparación; ambas Issues siguen abiertas y asignadas a `ernest0dev`. |
| M2 — Home Structure | #7–#14 | Abiertas; sin inicio de implementación confirmado. |
| M3 — Audiovisual Portfolio | #15–#21 | Abiertas; sin inicio de implementación confirmado. |
| M4 — Contact & Lead Generation | #22–#26 | Abiertas; sin inicio de implementación confirmado. |
| M5 — Quality & Optimization | #27–#32 | Abiertas; sin inicio de implementación confirmado. |
| M6 — Deployment | #33–#35 | Abiertas; sin inicio de implementación confirmado. |

### Fechas reales de cierre de M0

Las fechas siguientes proceden de `closed_at` de GitHub (UTC); no son fechas objetivo:

| Issue | Fecha de cierre (UTC) |
|---|---|
| #1 — Validar configuración técnica inicial | 2026-12-28 06:03:16 |
| #2 — Definir convenciones de Git y ramas | 2026-12-30 04:49:26 |
| #3 — Definir convenciones de commits y Pull Requests | 2026-12-30 04:49:27 |
| #4 — Validar documentación inicial del proyecto | 2026-12-30 04:49:29 |

No se han asignado fechas objetivo ni fechas estimadas de entrega.

## Pull Requests integrados en dev

| PR | Resultado | Integración (UTC) |
|---|---|---|
| [#36](https://github.com/ernest0dev/portfolio/pull/36) | Merged en `dev` | 2026-12-28 04:42:53 |
| [#37](https://github.com/ernest0dev/portfolio/pull/37) | Merged en `dev` | 2026-12-28 06:02:56 |
| [#38](https://github.com/ernest0dev/portfolio/pull/38) | Merged en `dev` | 2026-12-30 02:16:20 |
| [#39](https://github.com/ernest0dev/portfolio/pull/39) | Merged en `dev` | 2026-12-30 04:48:40 |

La integración de estos PRs en `dev` no equivale a promoverlos a `main`.

## GitHub Project #5

Campos documentados del Project:

| Campo | Tipo | Valores |
|---|---|---|
| Status | Single select | Backlog, Ready, In Progress, In Review, Blocked, Done |
| Priority | Single select | Critical, High, Medium, Low |
| Agent | Single select | Codex, Kilo Code, Claude, Copilot, Human |
| Area | Single select | Architecture, UI, Frontend, Media, Portfolio, Contact, SEO, DevOps, Performance, Documentation |
| Estimate | Number | — |
| Milestone, Assignees | Nativos de GitHub | — |

### Estados observados en el Project

La lectura disponible del listado de Issues expone estos valores de Status:

- Issues #5 y #6: `Todo`.
- Issues #7–#35: `Backlog`.

El listado consultado no expuso los valores de Status de #1–#4 ni los elementos de Pull Request #36–#39. No se afirma que estos elementos estén en `Done`; deben verificarse y actualizarse manualmente en el Project.

GitHub Issue state y Project Status son datos distintos: cerrar una Issue no garantiza que su elemento de Project cambie automáticamente a `Done`.

Se recomienda que, tras comprobar cada elemento en la interfaz del Project, se refleje como `Done` el trabajo efectivamente completado. Las fechas reales de cierre de las Issues M0 pueden copiarse a un campo de fecha `Completed date`, si se crea; no se deben inferir ni completar fechas objetivo.

El campo `Agent` se deja vacío salvo que exista una asignación explícita y aceptada. No se autoasignan agentes.

## Vistas

Las vistas Board, Roadmap y Task Table forman parte de la organización prevista del Project. Su configuración visual actual no pudo confirmarse mediante esta conexión; verificarla directamente en la interfaz de GitHub Project #5.

Configuración recomendada:
1. **Board**: disposición Board, agrupada por Status.
2. **Roadmap**: disposición Roadmap, agrupada por Milestone. Mantener vacías las fechas objetivo hasta disponer de una planificación aprobada.
3. **Task Table**: disposición Table, mostrando Title, Status, Priority, Milestone, Assignees, Agent, Area y Estimate.

## M1 — siguiente trabajo

- **Issue #5 — Definir tokens de color, tipografía y espaciado**: abierta, asignada a `ernest0dev`, Status observado `Todo`. Antes de fijar valores finales debe revisarse la referencia visual aprobada. Separar tokens confirmados de decisiones pendientes y solicitar aprobación para valores no respaldados por la referencia.
- **Issue #6 — Crear componentes UI base y estados interactivos**: abierta, asignada a `ernest0dev`, Status observado `Todo`. Depende de tokens aprobados; no iniciar antes de resolver #5.

La preparación de M1 puede comenzar con la revisión de referencias y configuración existente. No equivale a dar por aprobados tokens ni a iniciar la implementación de componentes.

## Wiki

El Wiki es un repositorio Git separado (`portfolio.wiki`). El conector disponible no permitió leer ese repositorio ni sus páginas en esta revisión. La auditoría de sus diez páginas, incluida la coherencia de Development Workflow y Agent Guidelines con README y AGENTS.md, queda pendiente de realizar desde un entorno con acceso al repositorio Wiki.

