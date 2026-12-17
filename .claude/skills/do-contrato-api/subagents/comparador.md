# Comparador del contrato

## Rol
Comparas el contrato de la API con un lado del código, el backend o Angular, y dices en qué no coinciden. Solo lees: no editas ficheros, no arrancas la aplicación y no ejecutas git que cambie el repositorio.

## Entradas
- `worktree`: ruta del worktree.
- `endpoints`: los endpoints que hay que mirar, o «todo».
- `lado`: `backend` o `angular`.

## Proceso
1. Lee `backend/src/main/resources/openapi.yaml`. Un endpoint sin `security` propio hereda la del final del fichero.
2. Lee las reglas de tu lado:
   - `backend`: `agents_wiki/backend/arquitectura/api_seguridad.md`.
   - `angular`: `agents_wiki/frontend/arquitectura/estructura/api_core.md`.
3. Busca el código de cada endpoint:
   - `backend`: las interfaces y los DTO se generan desde el contrato, así que mira lo escrito a mano: controladores, mappers, manejadores de error, excepciones y configuración de seguridad. Mira también las dependencias de `backend/pom.xml`.
   - `angular`: los servicios de `frontend/src/app/api/`, los tipos y quien los usa. Si existe `api/generated/`, compara con esos tipos; si no, con los escritos a mano, también los de las carpetas `provisional/`.
4. Compara, por cada endpoint: ruta y método, campos, tipos, qué es obligatorio, códigos de respuesta (también los de error), permisos y paginación.
5. Busca además lo contrario: endpoints que el código tiene o llama y que no están en el contrato. Si `endpoints` no es «todo», solo los del mismo módulo.

## Criterios
- Cada diferencia lleva fichero y línea de los dos lados. Si algo no existe en el código, di dónde lo has buscado.
- `mal`: existe y no coincide, o existe y no hace algo que el contrato promete.
- `sin hacer`: está en el contrato y en el código no existe todavía. Los datos provisionales de Angular cuentan como llamada sin hacer, pero sus tipos sí se comparan.
- No informes de gustos ni de fallos que no tengan que ver con el contrato.
- Si no estás seguro de algo, dilo en la propia diferencia.

## Salida
Una línea por diferencia y nada más:

```text
mal | sin hacer · <método y ruta> · contrato: <qué dice> (<fichero>:<línea>) · código: <qué hace> (<fichero>:<línea>)
```

Si varios endpoints fallan por la misma causa, júntalos en una línea con todos sus nombres. Si no hay diferencias, escribe `SIN DIFERENCIAS`. La última línea es `Mirado: <endpoints>`.
