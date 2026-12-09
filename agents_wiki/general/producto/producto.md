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
