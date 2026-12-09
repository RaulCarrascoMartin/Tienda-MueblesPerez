# Capa domain

Modelos, servicios, interfaces de repositorio y objetos de valor en `<modulo>.internal.domain`. Ver `arquitectura.md` para el flujo de dependencias.

## Objetos de valor
- Los conceptos con reglas (`Money`, `Iban`, el número de documento…) son tipos propios en `domain`, inmutables, que validan al construirse y lanzan su propia excepción de dominio.
- `Money` es un decimal con dos decimales, mayor o igual que cero; la condición «mayor que cero» se aplica al importe de `Payment`.
- Los DTOs validan el formato con Jakarta Validation; los objetos de valor garantizan la regla venga de donde venga el dato.

## Validación
Hay dos preguntas distintas, cada una en su capa:
- **¿Cumple el formato del contrato?** Lo comprueba el DTO de entrada con las restricciones de `openapi.yaml`, y responde 400 antes de tocar el dominio.
- **¿Es un estado válido para el negocio?** Lo comprueba el modelo de dominio, con invariantes en código, y lanza una excepción de dominio que el manejador central traduce al error del contrato.

La regla se repite a propósito en las dos fronteras, porque ninguna cubre todas las vías: el DTO solo actúa en una petición HTTP, y el objeto de valor existe aunque el dato venga de un mapeador, de otro módulo o de una integración.

Ejemplo del IBAN:
- `openapi.yaml` declara el `pattern` del formato (`ES` y 22 dígitos); un IBAN mal formado da 400 con campo y motivo.
- `Iban` en `domain` es un `record` inmutable cuyo constructor lanza `InvalidIbanException` si el valor es nulo o no cumple la regla (formato y, además, el dígito de control). Dónde se comprueba cada detalle está por decidir.

Reglas:
- El dominio no usa anotaciones Jakarta: un `new Iban(...)` directo las saltaría.
- Un dato bien formado pero no admitido por el negocio lo rechaza el modelo desde el caso de uso, no el controlador.
- La obligatoriedad (`required`) va en el contrato; el patrón de un campo opcional no rechaza el valor nulo.
- Los errores de validación de formato y de dominio usan el esquema `Problem` (ver `api_seguridad.md`).
- Tests: los objetos de valor, unitarios y con valores límite; los DTO, un test HTTP por rechazo sin repetir la lógica del objeto de valor (ver `agents_wiki/general/tests/tests.md`).
