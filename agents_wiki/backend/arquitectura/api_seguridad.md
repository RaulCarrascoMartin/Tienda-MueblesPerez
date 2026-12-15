# API y seguridad

## Contrato
- El contrato está en `src/main/resources/openapi.yaml`; sube `info.version` cuando cambie la API.
- Cada controlador implementa la interfaz generada desde el contrato.
- Las restricciones de formato se escriben en `openapi.yaml` (`required`, `maxLength`, `pattern`, `minimum`...); el generador las convierte en anotaciones Jakarta Validation, y así el contrato y la validación no se desincronizan.
- Los controladores generados llevan `@Valid` en el cuerpo de la petición y en los DTO anidados; sin `@Valid` el DTO no se valida.
- No se escriben constraints Jakarta a mano (por ejemplo `@ValidIban`): lo que no cabe en el contrato lo comprueba el objeto de valor del dominio.

## Errores
- Los errores usan el esquema `Problem` (RFC 9457): `type`, `title`, `status`, `detail`.
- Los errores se construyen en dos sitios. Un `@RestControllerAdvice` central (`shared.web.GlobalExceptionHandler`) devuelve el 400 con campo y motivo para el formato. Las excepciones de dominio de cada módulo (por ejemplo 404, 409 o 422) las traduce al estado del contrato un `@RestControllerAdvice` propio del módulo, `<Nombre>ExceptionHandler`, en `<modulo>.internal.controller`, limitado a su paquete con `basePackageClasses`; el central no puede ver `internal`.
- El 400 por `MethodArgumentNotValidException` lleva una lista `errors` con una cadena `campo: mensaje` por cada fallo. Todas las operaciones comparten este formato, que se prueba una sola vez en el manejador.
- Las excepciones de los objetos de valor (`InvalidIbanException`...) las traduce el manejador del módulo que las lanza al estado que documente el contrato; el estado de cada una está por decidir.
- Los 401 y 403 usan el mismo esquema `Problem`; como no pasan por el manejador central, los escribe la configuración de Spring Security (`AuthenticationEntryPoint` y `AccessDeniedHandler`).

## Paginación
- Los listados paginados reciben `page` (desde 0, por defecto 0) y `size` (por defecto 10).
- La respuesta lleva siempre `content`, `page`, `size`, `totalElements` y `totalPages`.

## Autenticación y autorización
- El JWT de acceso lleva como datos del usuario solo su id y su rol, además de emisor y fechas.
- El filtro JWT valida firma, emisor y caducidad sin consultar la base de datos.
- Spring Security va sin sesión (`STATELESS`) y con CSRF, `formLogin` y `httpBasic` desactivados.
- Nunca se registran en logs contraseñas, tokens ni cabeceras de autenticación.
- Roles: `CUSTOMER` y `WORKER`.
- Un único módulo `users` tiene las tablas `users` (email, hash de contraseña y rol) y `refresh_tokens`. Los módulos de clientes y trabajadores guardan el `userId` y no dependen de `users` (cambiarlo está abierto, Q60).
- JWT de acceso de 15 minutos; refresh opaco de 7 días, guardado como hash, con rotación y logout.
- Endpoints: `POST /api/users` (registro, siempre crea `CUSTOMER`), `POST /api/auth/login`, `POST /api/auth/refresh`, `POST /api/auth/logout`.
- Contraseñas: BCrypt con `PasswordEncoder`, mínimo 8 caracteres. El primer trabajador `admin` se crea con una migración Flyway y cambia la contraseña en el primer acceso.
- La API comprueba siempre que un cliente solo accede a sus propios datos, sea cual sea el id.
