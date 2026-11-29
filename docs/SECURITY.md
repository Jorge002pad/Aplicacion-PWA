# Seguridad y privacidad

## Alcance de la demo

La aplicación no tiene backend, autenticación, cuentas ni datos compartidos. Las tareas se guardan en `localStorage` y son accesibles para scripts que se ejecuten en el mismo origen. El almacenamiento local no debe considerarse cifrado ni adecuado para secretos o datos sensibles.

## Prácticas desde el inicio

- No incluir contraseñas, tokens privados ni claves de servidor en el cliente.
- Mantener los datos de usuario fuera del HTML interpretado; las tareas se muestran como texto.
- Validar y limitar la entrada antes de persistirla, y tratar el contenido almacenado como dato no confiable.
- Publicar la aplicación solo mediante HTTPS.
- Mantener dependencias actualizadas y revisar avisos antes de integrar paquetes nuevos.
- Solicitar permisos del navegador solo cuando exista una función que los necesite.

## Antes de agregar cuentas o base de datos

- Definir autenticación y autorización en una API o servicio gestionado; no confiar en controles exclusivamente del frontend.
- Aplicar mínimo privilegio, validación del lado servidor y reglas de acceso por usuario.
- Definir retención, eliminación, respaldo y recuperación de datos.
- Revisar amenazas, manejo de sesiones, protección de secretos y registros antes de publicar.
- Evitar exponer datos personales en logs, analítica o mensajes de error.
