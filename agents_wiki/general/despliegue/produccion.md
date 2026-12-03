# Producción

- URL: `http://<alumno>.daw.cip.fpmislata.com`, solo HTTP. Lo que no está desplegado no existe.
- `main` es producción.
- GitHub Actions se usa solo para desplegar; no hay CI de tests.
- Los secretos reales solo existen en el servidor, nunca en el repositorio público.
- Swagger UI está activo solo en desarrollo y en la demo, no en un entorno público.
- Qué cuenta es la dueña del despliegue está abierto (Q36).

## Base de datos
- El perfil `prod` solo ejecuta `db/migration`: producción empieza sin datos de prueba.
- Las migraciones se aplican al arrancar el servidor Java.
- Antes de un despliegue con migraciones, haz una copia con `mariadb-dump`.
- Prueba antes las migraciones sobre una base vacía y sobre una con datos.
- MariaDB no deshace los cambios de tablas de una migración fallida: arregla la base a mano o restaura la copia y ejecuta `flyway repair`. Haz migraciones pequeñas.
- Para deshacer un cambio se crea una migración nueva. Nunca se ejecuta `flyway clean`.
- La base de datos va en un volumen persistente, con la misma versión de MariaDB que en local: `mariadb:12.3.4`.
- Tras el primer despliegue, cambia la contraseña inicial de `admin`.
