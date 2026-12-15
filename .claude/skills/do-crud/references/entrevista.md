# Entrevista de un CRUD

Lo que cambia de un CRUD a otro y hay que cerrar con el usuario. Para cada punto, mira antes si ya está dicho, si lo resuelve el código del CRUD parecido o si lo dice la wiki. Lo que queda es una pregunta.

Este fichero no repite reglas: dice qué preguntar y dónde mirar. Las reglas están en la wiki.

## Puntos a cerrar

| Punto | Qué hay que saber | Dónde mirar antes de preguntar |
|---|---|---|
| Entidad y módulo | Nombre de la clase, su tabla y si va en un módulo que ya existe o en uno nuevo | Glosario de `agents_wiki/general/producto/producto.md` y `agents_wiki/backend/arquitectura/datos.md` |
| Clave y tabla | Si la clave es un `BIGINT` autoincremental o un código de texto (como el del INE), y si la tabla ya existe (creada por otra migración) o hace falta una migración nueva | `datos.md` y las migraciones de `backend/src/main/resources/db/migration` |
| Campos | Por cada uno: nombre, tipo, si es obligatorio, longitud o formato, si es único y si tiene valor por defecto. Si es un importe, un enum o una fecha, dilo | Tipos y nombres: `AGENTS.md` y `datos.md`; formato: `api_seguridad.md` |
| Relaciones | Con qué entidades se relaciona, de qué tipo (uno a muchos, muchos a muchos con atributos...) y si la otra entidad es de otro módulo | `datos.md` y `arquitectura.md` del backend |
| Operaciones | Cuáles de listar, ver, crear, editar y borrar existen. En el listado: si se pagina o devuelve todo (los datos de referencia pequeños, como los del INE, no se paginan), búsqueda, filtros y orden | `api_seguridad.md` (paginación) |
| Modelo a seguir | Qué CRUD ya hecho se toma como modelo, o ninguno. Di en qué se parece y en qué se distingue de la entidad nueva (clave, paginación, migración, datos de referencia o del negocio) | El código de los CRUDs existentes |
| Borrado y edición | Si se borra de verdad, se da de baja, no se borra o no se edita | Reglas de negocio de `producto.md`: hay entidades que se dan de baja, otras que no se editan y otras que no se tocan |
| Acceso | Quién puede cada operación: público, cliente (solo sus datos) o trabajador | `api_seguridad.md` y «Reglas de negocio» de `producto.md` |
| Reglas y validaciones | Lo que no es de formato: unicidad, rangos que dependen de otros datos, condiciones para borrar o editar | `domain.md`; el formato va en `openapi.yaml` |
| Concurrencia | Si dos trabajadores pueden editar lo mismo a la vez | `datos.md` (`@Version`) |
| Datos de prueba | Qué filas de ejemplo hacen falta para probar y para trabajar en local | `datos.md` y `desarrollo.md` |
| Pantallas | Si hay frontend; dónde (panel de trabajadores o tienda), qué páginas (listado, formulario), si hay diálogos (por ejemplo, confirmar el borrado), la ruta, la opción de menú y los textos en español | `agents_wiki/frontend/arquitectura/estructura/features.md` y `diseno.md` |
| Criterios de aceptación | Qué debe poder hacer la persona usuaria, uno por línea: cada uno será un test `e2e` | `agents_wiki/general/tests/tests.md` |

## Señales de que no es un CRUD

Un CRUD es crear, ver, editar y borrar datos con reglas sencillas. Si aparece alguna de estas señales, esa parte no se hace aquí:

- **Estados con transiciones** (un pedido que pasa de `PENDING_PAYMENT` a `RECEIVED`...).
- **Integraciones externas:** VISA, el banco, la fábrica o RabbitMQ.
- **Documentos generados:** facturas o albaranes en PDF.
- **Cálculos entre entidades:** totales, IVA, caja.
- **Escrituras en varias entidades a la vez** o en otros módulos.
- **Estado fuera de la base de datos,** como el carrito del navegador.

Qué hacer:
1. Díselo al usuario con la señal concreta.
2. Pregunta con `AskUserQuestion` si quiere hacer ahora solo la parte CRUD (la ficha deja lo demás en «Fuera de alcance») o parar. Recomienda lo primero si la parte CRUD se entiende sola.
3. Lo que queda fuera se planifica con `/do-planificar`, en una sesión aparte.
