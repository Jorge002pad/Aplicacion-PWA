# Arquitectura

## Límites actuales

- `app/` compone la experiencia y maneja el estado visible.
- `features/tasks/domain/` contiene los tipos y el contrato de persistencia de tareas.
- `features/tasks/data/` implementa el contrato con almacenamiento local.
- `pwa/` registra las capacidades de instalación y disponibilidad offline.
- `public/` contiene los recursos estáticos publicados sin transformación.

La interfaz depende de `TaskRepository`, no de `localStorage` directamente. Una implementación remota podrá añadirse detrás de ese contrato cuando se definan API, autenticación y sincronización. La migración de las tareas existentes deberá ser explícita.

## Flujo de datos

```text
Interfaz React → TaskRepository → LocalTaskRepository → localStorage
```

No hay servidor ni datos compartidos. El service worker almacena la aplicación web, no sustituye una base de datos ni sincroniza tareas.

## Evolución prevista

1. Mantener la experiencia local simple mientras se valida el flujo.
2. Definir el modelo de usuario y los requisitos de sincronización antes de elegir backend.
3. Introducir API y persistencia remota detrás de un repositorio con pruebas de contrato.
4. Migrar los datos locales con consentimiento y manejo de conflictos si aplica.
