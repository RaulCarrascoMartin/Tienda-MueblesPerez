# Formato del md de una pantalla

Lo lee un chat que no ha visto la conversación y que hará la pantalla en Angular. Escribe lo que no se ve en la foto: con qué se hace cada parte, qué token usa, cómo se comporta y por qué.

- Los colores se escriben con su nombre y su tono (`primary-3`), nunca en hexadecimal. Qué nombre lleva cada uno lo dice «Tokens», en `agents_wiki/frontend/arquitectura/estructura/diseno.md`.
- Las medidas van por su token (`padding-6`, `font-size-3`), sin el prefijo `--mp-sys-`.
- No repitas reglas de la wiki: apunta solo lo propio de esta pantalla.
- Si una sección no se aplica, escribe «No aplica» y por qué.

```markdown
# Pantalla: <nombre>

- **Parte:** tienda | panel
- **Para qué sirve:** <una frase> · **Quién la usa:** <cliente, trabajador...>
- **Ficheros:** `<pantalla>.html`, `<pantalla>.png` y `<pantalla>-movil.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
<lista cerrada: datos que muestra, acciones y filtros>

## Distribución
<las zonas de arriba abajo, su orden, sus anchos y huecos, y si lleva menú lateral>

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| <Botón «Nuevo mueble»> | <botón principal, `<button button>`> | <fondo `primary-3`, al pasar el ratón `primary-2`, texto `white-9`> | <`font-size-3`, radio `border-radius-4`> |

## Componentes
- **Ya existen:** <componente y ruta en `frontend/src/app/`>
- **Hay que crearlos:** <componente y para qué; si sirve para otras pantallas, dilo>

## Estados
<cargando, vacío, sin resultados, error y los propios de la pantalla: qué se ve y con qué texto>

## Comportamiento
<qué pasa al pulsar, filtrar, pasar el ratón o usar el teclado>

## Móvil
<qué cambia y en qué breakpoint>

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|

## Pendiente
<lo que ha quedado sin decidir, o «Nada»>
```
