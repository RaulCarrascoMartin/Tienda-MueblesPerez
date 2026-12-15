# Capa application

Casos de uso (en `catalog.internal.application.usecase`) y `<Nombre>ModuleImpl` (en la raíz de `catalog.internal.application`) del módulo. Ver el mapa de paquetes y las reglas de dependencia entre casos de uso, servicios y módulos en `arquitectura.md`.

## Casos de uso
- Flujo de una persona usuaria: `Controller → UseCase → Service`.
- Flujo entre módulos: `<Nombre>Module → <Nombre>ModuleImpl → Service`. Un módulo que llama a otro nunca pasa por un caso de uso.
- Los casos de uso representan flujos de entrada iniciados por una persona usuaria. Coordinan el flujo y comprueban las condiciones de acceso propias de ese flujo (rol, estar logueada, ser la dueña) antes de llamar al servicio.
- Las reglas e invariantes de negocio van en el servicio, porque deben cumplirse venga la llamada de una persona o de otro módulo. Ejemplo: el módulo de envíos puede cancelar un pedido sin actuar como su dueña, así que «ser la dueña» se comprueba en el caso de uso y no en el servicio.
- Si varios flujos necesitan la misma operación, la comparten a través del servicio, no entre casos de uso.
- Cada caso de uso es una clase separada `<Accion><Entidad>UseCase`, con una sola responsabilidad; nunca se agrupan varios en un mismo fichero ni en una clase `<Nombre>UseCase` genérica.
- Los casos de uso van en `application/usecase`, agrupados en una carpeta por modelo con el nombre `<modelo>UseCase` en `lowerCamelCase` (por ejemplo, los de `Product` en `catalog.internal.application.usecase.productUseCase`). `<Nombre>ModuleImpl` y las demás clases de `application` van en la raíz de `application`.
- Un caso de uso no llama a otro (acoplaría ambos flujos y arrastraría las decisiones de acceso del invocado), y `<Nombre>Module` no depende de casos de uso.
- Los mensajes de RabbitMQ de las integraciones externas entran por un listener que llama a un caso de uso.

## Transacciones
- `@Transactional` delimita la unidad de trabajo en el caso de uso.
- Las entidades se cargan y se convierten a modelos de dominio dentro de la transacción: con `open-in-view=false`, una relación no cargada falla al salir de ella.
- Una excepción no comprobada hace rollback; una comprobada, no. Las transacciones son cortas.
- Una llamada entre métodos `@Transactional` del mismo objeto no pasa por el proxy y no se intercepta.
- `flush` envía el SQL pendiente pero no confirma; el `commit` lo hace Spring al terminar el caso de uso.
