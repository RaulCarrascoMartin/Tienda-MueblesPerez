# Producto

Aplicación web de la tienda Muebles Pérez: los clientes compran muebles por internet y los trabajadores gestionan el negocio desde un panel.
Enunciado: https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:tienda

## Capacidades
- Catálogo de muebles con categorías.
- Registro y login de clientes; carrito; códigos de descuento.
- Pedidos, con pago completo o en dos plazos del 50 %, con tarjeta (VISA) o transferencia.
- Compras a la fábrica.
- Facturas y albaranes en PDF.
- Panel de trabajadores, accesible solo para trabajadores.

## Reglas de negocio
- Los precios incluyen un 21 % de IVA.
- Factura: base = total / 1,21 redondeada a céntimos; IVA = total − base.
- No se entrega nada hasta que está todo pagado.
- Un código de descuento por pedido, sin caducidad. Más del 10 % da una advertencia; más del 20 % no se permite.
- Los pedidos conservan los precios del momento en que se hicieron.
- Los muebles no se borran, se dan de baja.
- Un pedido solo se puede cancelar antes del primer pago.
- El carrito funciona sin sesión (en el navegador). Al iniciar sesión se guarda en la base de datos, sumando cantidades, y se vacía la copia del navegador.
- Un cliente solo accede a sus propios datos.

## Fuera del producto
- VISA, el banco y la fábrica son aplicaciones de otros grupos; solo nos conectamos a ellas.

## Glosario
| Español | Código |
|---|---|
| Cliente | `Customer` |
| Trabajador | `Worker` |
| Mueble | `Furniture` |
| Categoría | `Category` |
| Carrito | `Cart` |
| Código de descuento | `DiscountCode` |
| Pedido | `Order` (tabla `orders`) |
| Pago | `Payment` |
| Compra | `Purchase` |
| Factura | `Invoice` |
| Albarán | `DeliveryNote` |
| Factura recibida | `ReceivedInvoice` |
| Comunidad autónoma | `AutonomousCommunity` |
| Provincia | `Province` |
| Municipio | `Municipality` |

Estados de `Order`: `PENDING_PAYMENT` (Pendiente de pago), `RECEIVED` (Recibido), `PENDING_SECOND_PAYMENT` (Pendiente del segundo pago), `READY` (Preparado), `SHIPPED` (Enviado), `DELIVERED` (Entregado), `CANCELLED` (Cancelado).
