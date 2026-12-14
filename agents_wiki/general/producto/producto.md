# Producto

Enunciado: https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:tienda

## Para qué sirve
Muebles Pérez vende muebles por internet a particulares, sin almacén propio: cada mueble se pide a la fábrica cuando el cliente lo compra, y la propia tienda lo entrega y lo monta con su furgoneta, por lo que un pedido tarda semanas en completarse. La aplicación cubre dos partes:
- La tienda pública, donde el cliente busca muebles, compra, paga (con tarjeta a través de VISA o por transferencia, completo o en dos plazos del 50 %) y sigue su pedido mientras se fabrica y se envía.
- El panel de trabajadores, donde el personal mantiene el catálogo, lleva cada pedido desde el pago hasta la entrega, compra a la fábrica y lleva la contabilidad (facturas emitidas y recibidas, IVA trimestral, caja).

El transporte y el montaje son parte del negocio, pero la aplicación no los gestiona: solo registra cuándo se ha entregado.

## Qué valor aporta
- Al cliente: comprar muebles sin desplazarse, con el precio con IVA incluido ya en el catálogo, pago fraccionado si lo necesita, y visibilidad del estado del pedido durante las semanas que tarda en llegar.
- Al negocio: un pedido confirmado dispara la compra a la fábrica y la factura sin que el trabajador tenga que hacerlo a mano; las integraciones con VISA, el banco y la fábrica evitan apuntar cobros y pagos uno a uno, con pantallas manuales de respaldo (apuntar un pago, cambiar un estado) para cuando la integración no está activa o se pierde un mensaje; la contabilidad (IVA a pagar, caja esperada) sale de los mismos datos que ya se guardan, sin trabajo doble.

## Capacidades principales
- Catálogo público de muebles por categorías, con fotos, descripción y precio con IVA incluido; búsqueda por nombre y filtro por precio.
- Registro y login de clientes, con sus propios datos y dirección (comunidad, provincia y municipio del INE).
- Carrito de la compra (funciona sin sesión, en el navegador; se guarda al iniciar sesión) y códigos de descuento, uno por pedido.
- Pedidos con dirección de entrega, pago completo o en dos plazos del 50 %, con tarjeta (VISA) o transferencia, y seguimiento de estado hasta la entrega; cancelación antes del primer pago.
- Facturas y albaranes en PDF, generados automáticamente al confirmar y al entregar el pedido.
- Compras a la fábrica por cada pedido confirmado, con seguimiento de su estado (incluido «en fabricación») hasta que llega a la tienda.
- Panel de trabajadores, accesible solo para trabajadores: catálogo y categorías, pedidos y sus pagos, compras a la fábrica, códigos de descuento, facturas emitidas y recibidas, contabilidad (IVA trimestral y caja), trabajadores y las tablas del INE.
- Integraciones con VISA (cobro con tarjeta), el banco (transferencias recibidas y ordenadas a la fábrica) y la fábrica (pedido, cancelación, estado y factura), cada una con su pantalla manual de respaldo.

## Reglas de negocio
- Los precios incluyen un 21 % de IVA.
- Factura: base = total / 1,21 redondeada a céntimos; IVA = total − base.
- No se entrega nada hasta que está todo pagado.
- Un código de descuento por pedido, sin caducidad: vale hasta que un trabajador lo da de baja. No se edita; para cambiarlo se da de baja y se crea uno nuevo. Más del 10 % avisa; más del 20 % no se permite.
- Los pedidos conservan los precios del momento en que se hicieron.
- Los muebles no se borran, se dan de baja.
- Un pedido solo se puede cancelar antes del primer pago.
- El carrito funciona sin sesión (en el navegador). Al iniciar sesión se guarda en la base de datos, sumando cantidades, y se vacía la copia del navegador.
- Un cliente solo accede a sus propios datos; los trabajadores solo consultan los datos de los clientes, no los crean ni los editan.
- Las facturas recibidas no se editan ni se borran.
- Cuentas: el IVA a pagar del trimestre es el de las facturas emitidas menos el de las recibidas; la caja que debería haber es lo cobrado menos lo pagado, comparado con el saldo real del banco.

## Fuera del producto
- VISA, el banco y la fábrica son aplicaciones de otros grupos; solo nos conectamos a ellas.

## Glosario
La clase va en singular y `UpperCamelCase`; la tabla, en plural y `snake_case` (ver `agents_wiki/backend/arquitectura/datos.md`).

| Clase | Tabla |
|---|---|
| `Customer` | `customers` |
| `Worker` | `workers` |
| `Furniture` | `furniture` |
| `Category` | `categories` |
| `Cart` | `carts` |
| `DiscountCode` | `discount_codes` |
| `Order` | `orders` |
| `Payment` | `payments` |
| `Purchase` | `purchases` |
| `Invoice` | `invoices` |
| `DeliveryNote` | `delivery_notes` |
| `ReceivedInvoice` | `received_invoices` |
| `AutonomousCommunity` | `autonomous_communities` |
| `Province` | `provinces` |
| `Municipality` | `municipalities` |

Estados de `Order`: `PENDING_PAYMENT` (Pendiente de pago), `RECEIVED` (Recibido), `PENDING_SECOND_PAYMENT` (Pendiente del segundo pago), `READY` (Preparado), `SHIPPED` (Enviado), `DELIVERED` (Entregado), `CANCELLED` (Cancelado).
