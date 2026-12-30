## Tipo de cambio

Marca el tipo de cambio de este Pull Request:

- [ ] Documental (README, AGENTS, guías, plantillas)
- [ ] Código (componentes, utilidades, configuración)
- [ ] Visual (estilos, tokens, maquetado)
- [ ] Otro: __________________________

## Issue relacionada

- Issue: #<número>

Para relacionar correctamente la Issue con este Pull Request:
- Menciona la Issue en la descripción (por ejemplo, `Refs #<número>`); esta referencia es informativa y no cierra la Issue.
- Los keywords de cierre (`Closes #<número>`, `Fixes #<número>`, `Resolve #<número>`) solo cierran una Issue automáticamente cuando el cambio se fusiona en la rama predeterminada del repositorio (`main`). Como este proyecto integra primero en `dev`, fusionar en `dev` no cierra la Issue asociada.
- Si el cambio llega posteriormente a `main` mediante una promoción de `dev`, el PR o commit que se integre en `main` debe incluir la referencia de cierre correspondiente; no se debe asumir que una referencia incluida únicamente en el PR original hacia `dev` se trasladará automáticamente.
- No cierres la Issue manualmente antes de la revisión y fusión del Pull Request.

## Resumen

Describe brevemente qué hace este Pull Request y por qué es necesario.

## Alcance

Indica qué se implementa, qué se modifica y qué queda fuera del alcance de este Pull Request.

## Archivos o áreas afectadas

Lista los archivos, directorios o capas del proyecto afectados por este cambio.

## Comprobaciones realizadas

Marca únicamente las comprobaciones relevantes para el tipo de cambio:

- Cambios documentales: revisión del contenido y enlaces.
- Cambios de código: `npm run lint`, `npm run typecheck` y `npm run build` cuando correspondan.
- Cambios visuales: capturas o evidencias pertinentes del comportamiento antes y después.

| Comprobación | Resultado | Observaciones |
|---|---|---|
| revisión documental | pasar / fallar / no ejecutado | |
| lint | pasar / fallar / no ejecutado | |
| typecheck | pasar / fallar / no ejecutado | |
| build | pasar / fallar / no ejecutado | |
| evidencias visuales | pasar / fallar / no ejecutado / no aplicable | |

## Evidencias visuales

Cuando el cambio afecte la interfaz de usuario, adjunta capturas de pantalla o grabaciones que muestren el comportamiento antes y después.

## Limitaciones o pendientes

Lista lo que aún no está resuelto, limitaciones conocidas y decisiones que necesitan aprobación humana antes de la integración.

## Pautas de revisión

La revisión debe comprobar:

- Correspondencia entre los cambios y el alcance de la Issue.
- Cumplimiento de los criterios de aceptación.
- Calidad y coherencia de la implementación o documentación.
- Resultados de las comprobaciones pertinentes.
- Posibles regresiones o efectos no deseados.
- Evidencias visuales cuando el cambio afecte a la interfaz.

## Lista de verificación previa a la fusión

- [ ] La rama está basada en la versión actualizada de `dev`.
- [ ] No quedan cambios de `dev` pendientes de incorporar a la rama de trabajo.
- [ ] Los cambios están dentro del alcance de la Issue vinculada.
- [ ] No se incluyen secretos, claves API ni medios pesados.
- [ ] El mensaje del commit sigue la convención `tipo(ámbito): descripción`.
- [ ] El Pull Request enlaza la Issue y describe cambios y comprobaciones.
