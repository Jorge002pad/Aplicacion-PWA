# Pendientes

Aplicación web progresiva para organizar tareas personales. La primera versión funciona en el navegador, conserva las tareas en el dispositivo y permite volver a abrir la interfaz sin conexión.

## Requisitos

- Node.js 20.19+ o 22.12+.
- npm 10 o posterior.

## Desarrollo local

```bash
npm ci
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación. Los cambios se guardan en el navegador mediante `localStorage`.

## Comandos

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run typecheck` | Comprueba los tipos de TypeScript. |
| `npm run build` | Comprueba los tipos y genera `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |

La experiencia PWA debe revisarse desde una compilación de producción servida por HTTP o HTTPS. El service worker no se registra en modo de desarrollo.

## Estructura

```text
src/
  app/                  Composición de la aplicación.
  features/tasks/
    components/         Componentes de interfaz de tareas.
    data/               Adaptador de almacenamiento local.
    domain/             Tipos y contrato de tareas.
  pwa/                  Registro del service worker.
  styles.css            Tailwind CSS, tema y estilos base.
public/
  icons/                Iconos de instalación.
  manifest.webmanifest  Identidad y comportamiento de la PWA.
  offline.html          Respuesta informativa de respaldo.
  sw.js                 Caché de la interfaz y recursos.
docs/
  ARCHITECTURE.md       Límites y decisiones técnicas.
  SECURITY.md           Alcance actual y criterios de seguridad.
  CONTRIBUTING.md       Flujo de ramas y commits.
```

## Datos y privacidad

Las tareas se guardan en el almacenamiento local del navegador. No hay cuentas, API ni sincronización entre dispositivos. El navegador o el usuario pueden borrar esos datos. No guardes información sensible en esta demo.

Las preferencias de modo claro/nocturno y color de acento también se guardan localmente en `localStorage`.

## Despliegue

El proyecto está preparado para Vercel. Importa el repositorio como proyecto Vite, usa `npm run build` como comando de compilación y `dist` como directorio de salida. La configuración de `vercel.json` envía las rutas de la SPA a la entrada de la aplicación. Los despliegues de Git se administran desde la integración del proyecto en Vercel.

## Decisiones de alcance

La conexión a una base de datos y la autenticación quedan para una etapa posterior, cuando exista la necesidad de sincronizar datos o identificar usuarios.
