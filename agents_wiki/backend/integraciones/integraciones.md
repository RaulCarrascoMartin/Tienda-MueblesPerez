# Integraciones externas

Contratos completos: https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:start

- **VISA:** `POST /api/pagos` en `http://visa.daw.cip.fpmislata.com`, sin clave de API. Envía importe, referencia (número de pedido), `comercio.fuc`, `comercio.terminal` y los datos de la tarjeta. Responde 200 con `id`, `estado` (`AUTORIZADO` o `DENEGADO`) y `motivo`.
- **Banco:** `POST /api/transferencias` con `X-API-Key`; campos `ibanOrigen`, `ibanDestino`, `nombreDestino`, `importe` y `concepto`. Responde 200 con el id, o 422 con un motivo (`CUENTA_AJENA`, `IBAN_INCORRECTO`, `IMPORTE_INCORRECTO`, `SALDO_INSUFICIENTE`). Las transferencias recibidas llegan por la cola `comercio.transferencia.recibida.{CIF}`.
- **Fábrica:** `POST /api/pedidos` y `POST /api/pedidos/{numero}/cancelacion`, con `X-API-Key`. El estado y la factura llegan por las colas `comercio.pedido.estado.{CIFtienda}` y `comercio.factura.emitida.{CIFtienda}`.
- **RabbitMQ:** broker de clase `rabbitmq.daw.cip.fpmislata.com`; credenciales en variables de entorno; `JacksonJsonMessageConverter` y `default-requeue-rejected=false`. Solo una aplicación puede consumir las colas de un CIF. El nombre del starter en Spring Boot 4.2 está abierto (Q68).
- **Idempotencia:** una transferencia con un `id` ya aplicado no se aplica otra vez; una segunda factura de una compra no se guarda; un estado igual al actual no cambia nada.
