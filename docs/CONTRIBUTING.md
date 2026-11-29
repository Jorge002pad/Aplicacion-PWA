# Flujo de contribución

## Ramas

Mantener `main` estable. Crear una rama corta por cada cambio y actualizarla desde `main` antes de integrar.

- `feat/<tema>` — funcionalidad nueva.
- `fix/<tema>` — corrección.
- `docs/<tema>` — documentación.
- `chore/<tema>` — herramientas, dependencias o mantenimiento.

Ejemplos: `feat/filtros-de-tareas`, `fix/estado-vacio`, `docs/guia-de-despliegue`.

## Commits

Usar mensajes breves en español o inglés, consistentes y en modo imperativo. Formato recomendado: `tipo: resumen`.

- `feat: agregar tareas a la lista`
- `fix: conservar tareas completadas`
- `docs: explicar el despliegue en GitHub Pages`
- `chore: configurar compilación de TypeScript`

Cada commit debe representar un cambio coherente y revisable.

## Antes de integrar

- Ejecutar `npm run typecheck` y `npm run build`.
- Revisar el diff para evitar archivos de entorno, credenciales y artefactos generados.
- Describir el cambio y cualquier decisión pendiente en la solicitud de integración.
