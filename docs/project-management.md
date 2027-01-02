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

Los PR #36–#39 se integraron en `dev`, no en `main`. El PR #40 se cerró porque su contenido ya estaba en `dev` mediante el commit `e9bc92f`. Su rama remota `docs/actualizar-estado-project-management` también fue eliminada tras comprobar que no contenía cambios únicos.

## GitHub Project #5

### Campos

El Project contiene los campos Title, Assignees, Status, Labels, Linked pull requests, Milestone, Repository, Reviewers, Parent issue, Sub-issues progress, Created, Updated, Closed, Priority, Agent, Area y Estimate.

Opciones configuradas:
- Status: Backlog, Ready, In Progress, In Review, Blocked, Done.
- Priority: Critical, High, Medium, Low.
- Agent: Codex, Kilo Code, Claude, Copilot, Human.
- Area: Architecture, UI, Frontend, Media, Portfolio, Contact, SEO, DevOps, Performance, Documentation.
- Estimate: número.

### Estados de los elementos

| Elementos | Status del Project |
|---|---|
| Issues #1–#4 | Done |
| Issue #5 | Ready |
| Issue #6 | Blocked |
| Issues #7–#35 | Backlog |
| PR #36–#39 | Done |

Las Issues #5 y #6 están asignadas a `ernest0dev`, con Priority High y Area UI. Los campos Agent y Estimate permanecen vacíos: no hay asignaciones ni estimaciones de agente registradas.

El estado de una Issue en GitHub y el campo Status de su elemento en Projects son datos distintos. Cerrar una Issue no garantiza que el elemento del Project cambie automáticamente a Done.

### Fechas

El Project dispone de los campos nativos Created, Updated y Closed. No se añadirá un campo Completed date: para Issues, Closed ya registra la fecha real de cierre. No se añadirá Target date ni se introducirán fechas en la Roadmap hasta que exista una planificación aprobada.

### Vistas configuradas

- **Board:** vista Board, filtrada con `is:issue`, agrupada por Status. Conserva sus campos visibles anteriores.
- **Task Table:** vista Table, filtrada con `is:issue`, ordenada por Milestone ascendente y después Priority ascendente. Muestra Title, Assignees, Status, Milestone, Priority, Agent, Area y Estimate. Se recreó para aplicar el orden, porque la API utilizada no permitía editar el orden de una vista existente; la vista nueva queda al final de las pestañas.
- **Activo:** vista Table con los mismos campos y orden de Task Table. Filtro: `status:Ready,"In Progress","In Review",Blocked`. Excluye Backlog y Done. En la fecha de configuración muestra #5 (Ready) y #6 (Blocked).
- **Roadmap:** sin cambios; agrupada por Milestone y sin fechas objetivo.

No se añadieron campos de fecha ni se asignaron agentes.

## Decisiones sobre Issues

- **#2:** su área se corrigió de `area:architecture` a `area:documentation`.
- **#5:** debe resolverse primero. No fijar tokens sin revisar la referencia visual aprobada. Distinguir valores confirmados de decisiones pendientes.
- **#6:** permanece abierta y en estado Project `Blocked` porque depende de los tokens aprobados de #5. No iniciar su implementación antes de aprobarlos.
- **#12 y #22:** no son duplicadas. #12 corresponde a la presentación de Contacto en Home; #22 al diseño del formulario y sus validaciones.
- **#20, #29 y #30:** mantener las tres Issues, delimitando sus responsabilidades. #20 define estrategia y formato de medios; #29 implementa y optimiza imágenes y miniaturas; #30 implementa y mide reproducción y entrega de vídeo.
- **#26:** sus etiquetas se corrigieron a `type:feature`, `area:contact`, `priority:medium`. Define y aplica una capacidad de protección contra spam; la solución técnica sigue pendiente de elegir el flujo de envío y la plataforma.

## Wiki y documentación

La Wiki contiene diez páginas: Home, Product-Overview, Architecture, Design-System, Components, Portfolio-Data-Model, Media-Strategy, Development-Workflow, Agent-Guidelines y Deployment.

La actualización de Development-Workflow y Agent-Guidelines se publicó directamente en el repositorio separado de la Wiki, mediante el commit `3afb6e6` en `master`. La Wiki no admite Pull Requests.

### Fuentes de verdad

- README.md: presentación del proyecto, estructura y flujo general de contribución.
- AGENTS.md: instrucciones operativas para agentes y convenciones del repositorio.
- Wiki: decisiones y documentación de producto, arquitectura, diseño, datos, medios y despliegue.

Development-Workflow ahora reconoce Conventional Commits como convención aprobada y remite a README.md y AGENTS.md para las reglas operativas. También refleja que el GitHub Project está creado y configurado, y documenta los prefijos de labels utilizados: `type:`, `area:`, `priority:`, además de `status:blocked` y `status:needs-review`.

Agent-Guidelines establece un único agente responsable por tarea, asignación explícita sin asignaciones automáticas y revisión humana para decisiones de producto, diseño, arquitectura y promoción a `main`.

Las demás páginas se conservaron porque no se encontraron en ellas las referencias obsoletas identificadas.

## Protección de ramas

El ruleset [Protect dev: require pull request](https://github.com/ernest0dev/portfolio/rules/31074734) está activo y se aplica a `refs/heads/dev`.

Configuración verificada:
- Exige Pull Request para modificar `dev`.
- Requiere cero aprobaciones mínimas.
- No exige status checks.
- No tiene actores con bypass; `current_user_can_bypass` es `never`.
- Permite integrar mediante merge, squash o rebase.

Como consecuencia, ni los agentes ni la cuenta propietaria pueden escribir directamente en `dev`; todos los cambios deben pasar por Pull Request. La rama `main` no fue modificada y continúa sin reglas de protección configuradas.

## Flujo de trabajo

- `main` es la rama estable.
- `dev` es la rama de integración protegida.
- Cada tarea se desarrolla en una rama creada desde `dev` y se integra mediante Pull Request.
- Los cambios no deben escribirse directamente en `dev` ni en `main`.
- La promoción a `main` requiere revisión y aprobación humana.
- Usar Conventional Commits.
- Usar `Refs #n` para relacionar una tarea sin activar el cierre automático. Los keywords `Closes`, `Fixes` y `Resolves` cierran al integrar en la rama predeterminada `main`, no al fusionar en `dev`.
- Las Issues se cierran manualmente tras comprobar sus criterios de aceptación cuando corresponda.

## Siguiente trabajo: M1

1. Revisar y aportar la referencia visual aprobada.
2. Completar #5: definir tokens de color, tipografía y espaciado respaldados por esa referencia y obtener aprobación humana.
3. Solo después, implementar #6: componentes UI base y estados interactivos, usando los tokens aprobados.

No asignar agentes automáticamente ni estimar fechas. Un único agente debe ser responsable de cada tarea; la revisión humana es obligatoria para decisiones visuales y para la promoción a `main`.
