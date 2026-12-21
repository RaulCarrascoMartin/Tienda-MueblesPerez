# Despliegue

- Componentes: nginx (sirve Angular y redirige `/api`), servidor Java, MariaDB y el RabbitMQ de clase.
- Secretos: la clave de firma del JWT y las claves de API del banco y la fábrica se leen de variables de entorno. `application.properties` solo tiene valores de desarrollo.
- Las credenciales de la base de datos se leen de las variables de entorno `DB_USER` y `DB_PASSWORD`; si no están, `application.properties` usa el valor de desarrollo (`tienda`), como en el curso.

Lee además `agents_wiki/general/despliegue/desarrollo.md` para levantarlo en local y `agents_wiki/general/despliegue/produccion.md` antes de tocar producción.
