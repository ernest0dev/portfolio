<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Convenciones del proyecto (ernestodev Portfolio)

- Rama estable: `main`. Rama de integración: `dev`. Las tareas se desarrollan en ramas independientes creadas desde `dev` (`<tipo>/<descripcion-corta>`) y se integran en `dev` mediante Pull Request tras revisión.
- `main` no recibe cambios directos de tareas; su promoción requiere revisión y aprobación humana.
- Mensajes de commit al estilo Conventional Commits: `tipo(ámbito): descripción` (ámbito opcional; tipos: feat, fix, docs, chore, style, refactor, test, ci, build, revert). `Refs #<número>` referencia una Issue sin cerrarla; `Closes #<número>` cierra solo al fusionar en la rama predeterminada (`main`), no al fusionar en `dev`. El cierre de Issues queda bajo control humano cuando corresponda.
- El CV (`docs/cv.md`) permanece fuera del repositorio como documento personal; no se commitea ni se sube a GitHub.
