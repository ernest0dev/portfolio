## Resumen del cambio

Describe brevemente qué hace este Pull Request y por qué es necesario.

## Issue relacionada

- Issue: #<número>
- Estado de la Issue: abierta / en revisión / cerrada

Para relacionar correctamente la Issue con este Pull Request:
- Menciona la Issue en la descripción (por ejemplo, `Refs #<número>`).
- Para que GitHub cierre la Issue automáticamente al fusionar, incluye `Closes #<número>` o `Closes <URL-de-la-issue>` en el cuerpo del Pull Request o en el commit de fusión.
- No cierres la Issue manualmente antes de la revisión y fusión del Pull Request.

## Alcance de la implementación

Indica qué se implementa, qué se modifica y qué queda fuera del alcance de este Pull Request.

## Archivos o áreas afectadas

Lista los archivos, directorios o capas del proyecto afectados por este cambio.

## Comprobaciones realizadas

Marca las comprobaciones ejecutadas localmente antes de abrir este Pull Request:

- [ ] `npm ci` (instalación limpia y reproducible)
- [ ] `npm run lint` (ESLint)
- [ ] `npm run typecheck` (TypeScript)
- [ ] `npm run build` (compilación de producción con Next.js)

## Resultados de las comprobaciones

| Comprobación | Resultado | Observaciones |
|---|---|---|
| lint | pasar / fallar / no ejecutado | |
| typecheck | pasar / fallar / no ejecutado | |
| build | pasar / fallar / no ejecutado | |

## Capturas o evidencias visuales

Cuando el cambio afecte la interfaz de usuario, adjunta capturas de pantalla o grabaciones que muestren el comportamiento antes y después.

## Pendientes, limitaciones y decisiones que requieren revisión

Lista lo que aún no está resuelto, limitaciones conocidas y decisiones que necesitan aprobación humana antes de la integración.

## Lista de verificación antes de la fusión

- [ ] La rama está basada en la versión actualizada de `dev`.
- [ ] La rama está actualizada con `dev` (sin commits pendientes de integración).
- [ ] Los cambios están dentro del alcance de la Issue vinculada.
- [ ] No se incluyen secretos, claves API ni medios pesados.
- [ ] El mensaje del commit sigue la convención `<tipo>[<ámbito>]: <descripción>`.
- [ ] El Pull Request enlaza la Issue y describe cambios y comprobaciones.
