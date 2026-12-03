# Preguntas pendientes — Proyecto Muebles Pérez

Decisiones abiertas de la sesión de preguntas. Cada una lleva la recomendación original. Las preguntas se hicieron en este orden, y los números no cambian. Las cerradas están en `decidido_1.md`. Las notas **Revisión (03/12)** se añadieron después, contrastando cada pregunta con el enunciado de la Tienda y los apuntes 7, 8 y 9. Q60 a Q68 son preguntas nuevas que salen de esa revisión.

Orden sugerido: primero Q6, Q7 y Q8, que fijan el alcance del MVP. Q11 depende de ellas. Después, Q53 y Q56 a Q59, que salen de leer DWS (Q52, Q54 y Q55 ya están cerradas), Q60 a Q68 y las demás.

---

## Alcance y MVP

### Q6 — Estrategia de integración (revisada)
VISA, banco y fábrica son aplicaciones de otros grupos, así que las integraciones forman parte del proyecto. Las interfaces ya están decididas (Q45, `*Contract`). Falta decidir los plazos y el modo manual: ¿las pantallas "Apuntar un pago" y el cambio de estado a mano existen siempre, de modo que el camino automático (colas y llamadas) y el manual escriben en el mismo servicio de pagos? ¿Y en qué orden entran las integraciones?

**Recomendación:** Sí. No hay interruptor `if (integración activa)`, y las reglas (primer pago confirma el pedido, segundo pago pasa a preparado, idempotencia) se escriben una vez. Las pantallas manuales también son la forma de recuperar un mensaje que se perdió, porque una cola sin listener pierde los mensajes.

> **Revisión (03/12):** sí al mismo caso de uso para el camino manual y el automático, pero **sí hace falta un interruptor por aplicación externa**, porque el enunciado lo pide:
> - Con integración, el estado de una compra lo cambian solo los mensajes de la fábrica, no el trabajador.
> - Con integración con el banco, «Apuntar un pago» de una compra no solo apunta: ordena la transferencia con `POST /api/transferencias`.
> - Sin integración, el trabajador apunta a mano las transferencias de los clientes; con integración llegan solas por la cola.
>
> Propuesta: `integracion.visa.activa`, `integracion.banco.activa` e `integracion.fabrica.activa` en `application.properties`. El interruptor solo decide qué botones salen y si el caso de uso llama a la otra aplicación o solo apunta; las reglas siguen escritas una vez. Orden de entrada: 1) todo en modo manual, 2) VISA (único camino para cobrar con tarjeta, síncrona y sin clave), 3) banco, 4) fábrica (la más compleja, y depende de que el otro grupo tenga su API lista).

### Q7 — Pantallas del INE
¿Quitamos del MVP el CRUD de comunidades, provincias y municipios, y dejamos la carga Flyway más los selectores de dirección (primero provincia, luego municipio)?

**Recomendación:** Sí. Son ocho o más pantallas con reglas de borrado propias.

> **Revisión (03/12):** de acuerdo para el MVP. En la entrega final son obligatorias, y al ser un CRUD repetitivo son buena tarea para un agente `do-`.

### Q8 — Contabilidad y facturas recibidas
¿Dejamos para la segunda fase "Llevar las cuentas" (IVA trimestral y saldo de caja) y el registro manual de facturas recibidas, y mantenemos en el MVP las facturas emitidas y el albarán?

**Recomendación:** Sí. Las cuentas se calculan con datos que el MVP ya guarda.

> **Revisión (03/12):** de acuerdo, con un matiz: la entidad `ReceivedInvoice` tiene que estar en el MVP si entra la integración con la fábrica, porque la factura que manda la fábrica por `factura.emitida` se guarda unida a la compra (escenario 3, paso 4). Lo que se aplaza son las pantallas de alta manual y de «Llevar las cuentas».

---

## Frontend y reparto del trabajo

### Q10 — Arquitectura del frontend
Angular 22 con Angular Material (obligatorio por el requisito común). ¿Una sola aplicación con dos áreas, `/tienda` (público y cliente) y `/panel` (trabajadores), cargadas de forma diferida y protegidas por guards según el rol, con componentes standalone y señales?

**Recomendación:** Sí. Se comparten servicios, modelos y el cliente HTTP generado desde OpenAPI, y se despliega una sola cosa.

> **Revisión (03/12):** de acuerdo.

### Q11 — Reparto concreto entre los 3
El reparto es por funcionalidad completa. Falta decidir quién lleva qué. Propuesta:
- **Persona A:** catálogo, categorías, clientes, registro y login, carrito y códigos de descuento.
- **Persona B:** pedidos y su máquina de estados, pagos, facturas y albarán.
- **Persona C:** compras a fábrica, facturas recibidas, contabilidad e integraciones, más la carga del INE y los trabajadores.

**Recomendación:** Acordar pronto el contrato de `Order`, porque B depende de A y C. Con el flujo del tema 3, el reparto se vuelve asignar issues a cada persona.

> **Revisión (03/12):** de acuerdo con el reparto por funcionalidad, con dos cambios:
> - Cada integración va con el módulo que toca, no todas a C: VISA y las transferencias recibidas son pagos (B); la fábrica y las transferencias que ordena la tienda son compras (C). Encaja con Q62.
> - Una primera semana común: repo, `compose.yaml`, esqueleto de `openapi.yaml`, login con JWT, carga del INE y `AGENTS.md`. El login y el INE bloquean a todos (el registro necesita provincia y municipio), así que van primero.

---

## Integraciones y entorno

### Q43 — Datos de tarjeta
¿Nuestro backend reenvía los datos de tarjeta a VISA sin guardarlos nunca (ni en base de datos, ni en logs, ni en el historial de pagos), y solo conservamos el identificador de pago que devuelve VISA?

**Recomendación:** Sí. El requisito común ya prohíbe guardar el CVV, y DWS prohíbe registrar contraseñas, tokens y cabeceras de autenticación.

> **Revisión (03/12):** de acuerdo.

### Q44 — Fallos de las otras apps (revisada)
¿Fijamos esto?
- Tiempo máximo de espera de unos 10 segundos para VISA y unos 5 para banco y fábrica.
- Sin reintento automático en los cobros con tarjeta, para no cobrar dos veces.
- Si VISA deniega, no se registra pago y se muestra al cliente el motivo en un texto comprensible. `BANCO_NO_DISPONIBLE` se muestra como un fallo temporal.
- Si banco o fábrica responden 422, no se registra el pago ni se guarda la compra, y se muestra el motivo al trabajador.
- Las colas se consumen como dice el curso (`default-requeue-rejected=false`), con proceso idempotente por `id` y un registro claro del error. Los mensajes perdidos se recuperan con las pantallas manuales, sin cola de errores.

**Recomendación:** Sí. Es lo mismo que pide el curso, y las pantallas manuales hacen de red de seguridad.

> **Revisión (03/12):** de acuerdo, con dos matices:
> - Si VISA no contesta a tiempo, no se sabe si ha cobrado. El mensaje al cliente debe decir que no repita el pago y revise el pedido, no invitar a reintentar.
> - Con integración activa, las pantallas manuales no salen (ver la revisión de Q6), así que no sirven para recuperar un mensaje perdido. Basta con la idempotencia y un registro claro del error.

### Q49 — RabbitMQ en local
Solo una aplicación puede consumir las colas de un CIF, así que en desarrollo no os conectáis al broker de clase. ¿Añadimos un contenedor RabbitMQ al `compose.yaml` local, con puertos propios por worktree como la base de datos, y usamos la consola de gestión para inyectar mensajes de prueba (con `content_type` en `application/json`)?

**Recomendación:** Sí. Amplía Q33, que decía que solo la base de datos va en Docker. DWS también usa en desarrollo la imagen `rabbitmq:4-management`, con los puertos 5672 y 15672.

> **Revisión (03/12):** de acuerdo.

### Q50 — Datos de vuestra tienda en la integración
¿Los fijáis ahora? Irían en `application.properties` y se sobrescribirían con variables de entorno en el servidor, sin commitear los valores reales.
- El CIF con el que se registra vuestra tienda en la fábrica (`empresa.cif`).
- El IBAN y el nombre de vuestra cuenta en el banco, para que los clientes sepan dónde transferir.
- El IBAN y el nombre de la cuenta de la fábrica, que son obligatorios al ordenar una transferencia.
- El FUC y el terminal para VISA (el enunciado da `123400017` y `001`).
- Las claves de API para banco y fábrica.

**Recomendación:** Sí. Los pasos con las claves y el CIF dependen de los otros grupos, y es lo que más tarda en llegar. Pedidlos cuanto antes.

> **Revisión (03/12):** el enunciado ya da varios datos: CIF `B46123456`; dirección C/ de Colón 25, 46004 València, municipio `46250` (en `empresa.direccion`, `empresa.codigo-postal` y `empresa.municipio`); FUC `123400017` y terminal `001`. Ojo con el CIF: solo una aplicación puede consumir las colas de un CIF, así que si más de un grupo hace la Tienda os robaríais los mensajes. **Preguntad al profesor qué CIF usa cada grupo.** Los IBAN y las claves de API se piden a los grupos del banco y de la fábrica.

### Q51 — Clave de API en nuestra propia API
El requisito común dice que la API de cada aplicación solo responde con una clave de API válida, pero vuestra tienda no expone ninguna API a otras apps. ¿Entendemos que ese requisito no os afecta, y que vuestro `/api` solo lo usa vuestro Angular, protegido con JWT?

**Recomendación:** Sí. La clave protege las APIs que llaman otras aplicaciones. DWS no menciona claves de API. Si alguien lo interpreta distinto, es una consulta al profesor.

> **Revisión (03/12):** de acuerdo. El enunciado lo confirma: la tienda no expone ninguna ruta, porque es el final de la cadena.

---

## Arquitectura y calidad (salen de DWS)

### Q53 — Objetos de valor
¿Creamos en `domain` tipos propios para los conceptos con reglas (`Money`, `Iban`, el número de documento…), que validan al construirse y lanzan su propia excepción de dominio? ¿Los DTOs usan Jakarta Validation generada desde las restricciones de `openapi.yaml`, y el dominio nunca importa `jakarta.validation`?

**Recomendación:** Sí. DWS separa el formato del contrato (presentación) de la validez para el negocio (dominio). `Money` es un decimal mayor que cero con dos decimales, y encaja con Q15.

> **Revisión (03/12):** de acuerdo, con un cambio: `Money` debe aceptar 0 (mayor o igual que cero), porque «pagado» y «lo que falta por pagar» pueden valer 0. La condición «mayor que cero» va en el importe de `Payment`.

### Q56 — Eventos y llamadas entre módulos
¿Las llamadas entre módulos son síncronas, por `<Nombre>Module`, cuando el flujo necesita el resultado (emitir la factura al confirmar un pedido, avisar a compras)? ¿Usamos eventos de aplicación solo para lo auxiliar, y los mensajes de RabbitMQ entran como un listener que llama a un caso de uso?

**Recomendación:** Sí. DWS dice que si el sistema queda inconsistente cuando la acción no ocurre, va en el flujo principal con una llamada síncrona. Una factura que falta deja el sistema inconsistente, así que no es un evento.

> **Revisión (03/12):** de acuerdo.

### Q57 — Logs y operación
¿Usamos SLF4J con un filtro que ponga un `requestId` en el MDC, logs a fichero con rotación en producción (10 MB, 30 de historial), perfiles `dev` y `prod`, y nunca registramos contraseñas, tokens ni datos de tarjeta? ¿Y exponemos `/api/hola` como comprobación de salud, porque los scripts de despliegue lo consultan, y Actuator solo autenticado?

**Recomendación:** Sí. DWS prohíbe registrar contraseñas, tokens y cabeceras de autenticación, y pide proteger los endpoints operativos. `/api/hola` tiene que estar en vuestro contrato.

> **Revisión (03/12):** de acuerdo.

### Q58 — Llamadas salientes y concurrencia
¿Usamos `RestClient` bloqueante para VISA, banco y fábrica, con los tiempos máximos de Q44, y activamos hilos virtuales con `spring.threads.virtual.enabled=true`? ¿Los servicios no guardan estado entre peticiones?

**Recomendación:** Sí. DWS escribe el dominio bloqueante y secuencial y deja que la infraestructura decida cómo se ejecuta. Con JDK 25 los hilos virtuales evitan que una llamada de 10 s a VISA ocupe un hilo del servidor, sin cambiar el código.

> **Revisión (03/12):** de acuerdo. Además, Spring Boot 4.2 (decidido en Q3) marca `RestTemplate` como obsoleto, así que `RestClient` es lo que toca.

### Q59 — Convenciones de base de datos
¿Nombres de tabla en plural y snake_case (`orders`, `order_lines`, `customers`, `purchases`), sustituyendo `customer_order`? ¿Imagen `mariadb:11`, la de los temas 4 y 7, y no `mariadb:12`, que usa DWS?

**Recomendación:** Sí. Con `orders` desaparece el problema de la palabra reservada. La imagen se queda en la 11 porque es la del despliegue de vuestro proyecto, y hay que usar la misma en local, en producción y en cualquier test.

> **Revisión (03/12):** de acuerdo. Fijad una etiqueta exacta, la misma que use el despliegue del profesor, y no `mariadb:11` a secas, para que la versión no cambie sin que lo sepáis.

---

## Datos y consistencia

### Q18 y Q35 — Esquema y datos de prueba
¿Flyway es el único dueño del esquema, con `spring.jpa.hibernate.ddl-auto=validate` y `spring.jpa.open-in-view=false`? ¿Las migraciones `V__` cubren el esquema, la carga del INE y el usuario `admin` en todos los entornos, y las `R__` repetibles cubren solo los datos de prueba, activas solo en el perfil de desarrollo, de modo que producción empieza vacía?

**Recomendación:** Sí. Si Hibernate crea tablas en cada portátil acabáis con tres esquemas distintos, y producción no debe recibir muebles ni clientes de prueba. DWS pide las mismas dos propiedades y migraciones versionadas.

> **Revisión (03/12):** de acuerdo. Ojo: Flyway vuelve a ejecutar una `R__` cada vez que cambia su contenido, así que los datos de prueba deben borrarse antes de insertarse (o insertarse sin duplicar).

### Q20 — Numeración de documentos
¿Generamos pedidos, facturas, albaranes y compras con contadores por tipo y año en una tabla de base de datos, con bloqueo de fila y dentro de la misma transacción que crea el documento, y con facturas correlativas sin huecos?

**Recomendación:** Sí. Una secuencia de MariaDB deja huecos si falla la transacción.

> **Revisión (03/12):** de acuerdo.

### Q22 — Fotos de los muebles
¿Guardamos las fotos como archivos en un volumen del servidor, con la ruta en la base de datos y servidas desde la API, sin BLOB en MariaDB?

**Recomendación:** Sí. Lo conversáis entre vosotros antes de cerrarlo. Alternativa: una carpeta de imágenes versionada en el repo, que no permite subir fotos nuevas desde el panel.

> **Revisión (03/12):** de acuerdo con el volumen. La alternativa no vale: el enunciado pide dar de alta los muebles con sus fotos desde el panel.

### Q24 — Concurrencia
¿Usamos bloqueo optimista (`@Version`) en `Order` y `Purchase`, y registramos los pagos de forma idempotente, de modo que un pago con el mismo identificador no se registre dos veces?

**Recomendación:** Sí. Dos trabajadores pueden pulsar "Apuntar un pago" a la vez.

> **Revisión (03/12):** de acuerdo. En el pago manual, que el trabajador escriba el id de la operación que ve en la web del banco (`idOperacion` del modelo). Así la idempotencia funciona también a mano.

---

## Despliegue e idioma

### Q36 — Cuenta de despliegue del grupo
La URL de despliegue lleva `<alumno>` y cada alumno tiene su usuario en el VPS. Sois 3. ¿Una persona es la dueña del repositorio de la aplicación, del repo `tienda-devops` y del usuario del VPS donde se despliega, y los otros dos entran como colaboradores?

**Recomendación:** Sí. Una cuenta evita tres despliegues compitiendo por el mismo Docker. Hay que confirmar con el profesor que acepta una cuenta por grupo.

> **Revisión (03/12):** de acuerdo. Es una de las preguntas para el profesor, junto con el CIF de Q50.

---

## Nuevas (salen de la revisión del 03/12)

### Q60 — Registro del cliente y módulo `users`
Q55 decide que `POST /api/users` registra un `CUSTOMER` y que clientes y trabajadores no dependen de `users`. Pero registrarse en la Tienda pide en un solo formulario el email y la contraseña (van a `users`) y el nombre, el teléfono y la dirección (van a `customers`). ¿Cómo se crean los dos a la vez? Pasa lo mismo cuando el cliente cambia su email o su contraseña en «Mis datos», y cuando un trabajador da de alta a otro.

**Recomendación:** el registro es `POST /api/customers` con todos los campos, y su caso de uso llama a `UsersModule` para crear las credenciales, en la misma transacción. Q55 pasa a decir que clientes y trabajadores solo dependen de la API pública de `users` (lo permiten las reglas de Q52), y `users` no depende de nadie. Los trabajadores se crean con `POST /api/workers`, solo para el rol `WORKER`.

### Q61 — Contraseña mínima y cambio obligatorio
Q55 fija un mínimo de 8 caracteres, pero la contraseña inicial del admin es `admin` (5 letras). Y Q14 pide cambio obligatorio en el primer acceso, que tiene que guardarse en algún sitio.

**Recomendación:** el mínimo de 8 se valida solo en el registro y en el cambio de contraseña, nunca en el login: si el `openapi.yaml` pone `minLength: 8` en la petición de login, el admin no podrá entrar. La tabla `users` lleva un campo `mustChangePassword`, que la migración del admin pone a `true`.

### Q62 — Dónde viven las integraciones
Q27 habla de un «módulo de integración». Si es un módulo aparte, sale un ciclo: `payment` llama a VISA a través de él, y él llama a `payment` cuando llega una transferencia del banco. Spring Modulith (`verify()`, Q52) hace fallar el build si hay ciclos entre módulos.

**Recomendación:** cada módulo lleva sus integraciones en su `internal`. La interfaz `*Contract` va en el dominio del módulo que la usa. Su implementación (`RestClient` y los `record` en español de Q27) y el listener de RabbitMQ, que hace de entrada como un controlador y llama a un caso de uso, van en `internal`. VISA y las transferencias recibidas van en `payment`; la fábrica y las transferencias que ordena la tienda, en `purchase`.

### Q63 — El descuento en la factura
La factura lleva una línea por mueble, con base, IVA y total por línea y en total, y el pedido puede llevar un código de descuento. ¿Cómo sale el descuento en la factura?

**Recomendación:** aplicar el porcentaje a cada línea, en vez de añadir una línea negativa. Así el IVA por línea sale directo y `Money` no necesita valores negativos (Q53).

### Q64 — Redondeo de la factura
Si se redondea la base de cada línea, la suma de las bases puede diferir en un céntimo de total / 1,21. ¿Qué manda?

**Recomendación:** la regla de Q15 se aplica a cada línea (base = total de la línea / 1,21 redondeada; IVA = total de la línea − base), y los totales de la factura son la suma de las líneas ya redondeadas. Es lo que cualquiera comprueba sumando la factura.

### Q65 — Ejemplo de la factura en Q15
Q15 usa el ejemplo de la página de la Fábrica (640,80 €, que incluye 60 € de envío). En la Tienda el cliente no paga envío.

**Recomendación:** cambiarlo por el ejemplo del enunciado de la Tienda: 702 € → base 580,17 € e IVA 121,83 €. Es el que usarán los tests.

### Q66 — Estados de la compra en inglés
El glosario traduce los estados de `Order`, pero no los de `Purchase`, que son los del pedido en la fábrica (incluye «En fabricación») más un subestado de texto libre.

**Recomendación:** añadirlos al glosario: `PENDING_PAYMENT`, `RECEIVED`, `IN_MANUFACTURING`, `PENDING_SECOND_PAYMENT`, `READY`, `SHIPPED`, `DELIVERED` y `CANCELLED`. El subestado se guarda tal cual llega, como `String`.

### Q67 — Arnés de agentes
Se evalúa (requisitos no funcionales) y de momento solo está decidida `/do-git-flow`. Falta decidir lo de los apuntes 7, 8 y 9.

**Recomendación:**
- `AGENTS.md` en la raíz, corto (mejor menos de 60 líneas): qué es el proyecto, órdenes, convenciones que no se deducen del código, límites y el índice de `agents_wiki/` con cuándo leer cada documento (rutas entre comillas invertidas, nunca con `@`).
- `agents_wiki/` con `producto.md`, `tecnologia.md`, `arquitectura.md`, `despliegue.md` y `ADR.md`. `decidido_1.md` se reparte ahí: el stack a `tecnologia.md`, módulos y capas a `arquitectura.md`, y cada decisión con sus alternativas descartadas a `ADR.md`.
- Ningún `CLAUDE.md`, con un test que falle si aparece uno.
- Skills de conocimiento `k-` (por ejemplo `k-modulos`, `k-tests`, `k-openapi`) y agentes `do-` (por ejemplo `do-crear-modulo`), con sus subagentes en `subagents/` que responden `PASS` o `FAIL`.

### Q68 — Dependencia de RabbitMQ en Spring Boot 4.2
La sección de contratos de `decidido_1.md` pone `spring-boot-starter-amqp`, pero en Spring Boot 4.2 el módulo `spring-boot-amqp` pasó a llamarse `spring-boot-rabbitmq`.

**Recomendación:** comprobar el nombre del starter al crear el `pom.xml` y corregirlo en `decidido_1.md`.
