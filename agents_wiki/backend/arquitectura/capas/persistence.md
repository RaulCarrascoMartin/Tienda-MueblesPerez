# Capa persistence

Ver `arquitectura.md` para el mapa de paquetes y `datos.md` para el esquema y las migraciones.

## Persistencia
Referencia: https://cesguiro.es/doku.php/clase/daw/dws/jpa

Capas y responsabilidades (ejemplo con `Order`):
- `OrderRepository` (en `domain.repository.order`) es el contrato; `OrderRepositoryImpl` (`@Repository`, en `persistence.repository.impl`) lo implementa con `OrderDao` y `OrderPersistenceMapper`, inyectados por constructor.
- `OrderDao` es una interfaz en `persistence.dao` que habla de entidades (`findById`, `save`, `flush`). `OrderDaoJpa` (`@Repository`, en `persistence.dao.impl.jpa`) la implementa con `@PersistenceContext EntityManager`.
- Las entidades (`OrderEntity`) describen el almacenamiento y el modelo de dominio describe el negocio: nunca son la misma clase, aunque representen lo mismo. Un mapper manual convierte entre ambos (`toModel`, `toNewEntity`, `updateManagedEntity`). MapStruct solo sirve para conversiones triviales, no para la sincronización de entidades gestionadas.
- La dependencia va de `persistence` hacia `domain`. Un módulo no depende de las entidades de otro: guarda su identificador y consulta por la API pública del otro.

DAO:
- `findById` devuelve `Optional.ofNullable(entityManager.find(...))`; si la entidad tiene relaciones que cargar, usa una consulta JPQL con `join fetch` y devuelve `getResultStream().findFirst()`.
- `save`: si el id es nulo, `persist`; si `entityManager.contains(entity)`, devuelve la misma entidad; si no, `merge` y se usa el valor devuelto. El DAO no construye grafos separados para actualizar.
- Las escrituras necesitan transacción.

`RepositoryImpl.save`:
- Id nulo: `mapper.toNewEntity` (rechaza modelos o líneas que ya traen id).
- Id existente: carga la entidad con el DAO (si falta, error), la actualiza con `mapper.updateManagedEntity` y deja que el dirty checking genere los `UPDATE`.
- Después `dao.save`, `dao.flush()` y devuelve `mapper.toModel(...)`.
- El modelo de dominio es inmutable: un cambio no llega a la base de datos hasta que el caso de uso llama a `repository.save`.

Mapper `updateManagedEntity`:
- La lista recibida es la colección completa deseada, no un cambio parcial.
- Valida antes de modificar (ids desconocidos o duplicados), actualiza los campos, quita con `removeLine` las líneas que ya no están, actualiza las conservadas y añade las nuevas con `addLine`; `orphanRemoval` borra las retiradas.
- No decide si una operación de negocio está permitida.

Consultas:
- JPQL con `entityManager.createQuery`, sobre entidades y atributos Java, y siempre con parámetros (`setParameter`); nunca se concatenan datos recibidos.
- Cada caso de uso tiene una consulta con lo que necesita: `left join fetch` para conservar padres sin hijos y `distinct` para no duplicarlos. Se comprueba el SQL generado.
- En listas paginadas con colecciones no se usa `fetch join`: se pagina primero por ids y luego se cargan las relaciones.
- Una proyección es un `record` de `persistence.projection`, creado con `select new ...(...)`. No es una entidad gestionada (modificarla no genera `UPDATE`), y el adaptador la transforma sin exponerla al dominio.

Concurrencia: las entidades con riesgo de modificaciones simultáneas llevan `@Version` (bloqueo optimista).
