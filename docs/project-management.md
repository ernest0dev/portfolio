# Gestión del proyecto en GitHub

Estado verificado de los recursos de gestión del portafolio.

## Recursos

- GitHub Project: [ernestodev — Portfolio Development](https://github.com/users/ernest0dev/projects/5) (privado, vinculado al repositorio).
- Issues: [35 issues](https://github.com/ernest0dev/portfolio/issues), cada una con milestone y labels.
- Milestones: [M0–M6](https://github.com/ernest0dev/portfolio/milestones), sin fechas de entrega.
- Wiki: [portfolio/wiki](https://github.com/ernest0dev/portfolio/wiki) con las 10 páginas requeridas.

## Campos del Project (verificados)

| Campo | Tipo | Valores |
|---|---|---|
| Status | Single select | Backlog, Ready, In Progress, In Review, Blocked, Done |
| Priority | Single select | Critical, High, Medium, Low |
| Agent | Single select | Codex, Kilo Code, Claude, Copilot, Human |
| Area | Single select | Architecture, UI, Frontend, Media, Portfolio, Contact, SEO, DevOps, Performance, Documentation |
| Estimate | Number | — |
| Milestone, Assignees | Nativos de GitHub | — |

Las 35 issues están añadidas con Status `Backlog`, y Priority y Area derivados de sus labels. El campo **Agent** se deja vacío a propósito: las issues indican que no se asigna agente automáticamente sin revisión explícita.

## Vistas: configuración manual pendiente

La API y la CLI de GitHub no permiten crear ni configurar vistas de un Project. Hay que crearlas en la interfaz web:

1. **Board**: renombrar la vista por defecto a `Board`, disposición *Board*, agrupar columnas por **Status**.
2. **Roadmap**: nueva vista, disposición *Roadmap*, agrupar por **Milestone**. Las issues no tienen fechas; el Roadmap solo mostrará fechas si se definen campos de fecha, que no se han inventado.
3. **Task Table**: nueva vista, disposición *Table*, mostrar Title, Status, Priority, Milestone, Assignees, Agent, Area y Estimate.

## Publicación del Wiki

El Wiki es un repositorio git aparte (`https://github.com/ernest0dev/portfolio.wiki.git`, rama `master`). Las páginas ya existen allí; los cambios se publican con commit y push a ese repositorio.
