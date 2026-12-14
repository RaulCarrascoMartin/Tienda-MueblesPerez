# Estilos y sistema de diseño: material de referencia

Resúmenes de los temas 11 a 19 del curso DIW (logongas.es, `clase:daw:diw:*`) sobre componentes Angular y sistema de diseño. Es material de consulta: lo que manda para el proyecto está en `../estructura/`, sobre todo en `styles.md` y `diseno.md`. Cada resumen acaba con "Para Muebles Pérez", con reglas derivadas; las aprobadas ya están en `../estructura/diseno.md`, y si alguna no coincide, manda `estructura/`.

Los resúmenes no llevan código: cada bloque está en `examples/<nombre>Example.md` (por ejemplo `examples/componentesExample.md`) y el resumen lo enlaza en su sitio. Abre el Example solo cuando necesites el código.

Consúltalo si necesitas el porqué de una regla o un ejemplo. Ojo: el curso usa nombres en español (`c-boton`, `paginas/`) y el prefijo `mlt-`; en el proyecto no se copian.

| Documento | Cuándo leerlo |
|---|---|
| `componentes.md` | crear un componente con `input()`, `output()`, `signal()` y pipes |
| `atributos.md` | componentes de atributo sobre `<a>` o `<button>` (`host`, `ViewEncapsulation.None`) |
| `dialogos.md` | diálogos con `MatDialog` y servicios de mensaje o confirmación |
| `carpetas_angular.md` | carpetas de `src/` en Angular y dependencias permitidas |
| `bem.md` | nombrar clases: BEM y prefijos `c-`, `l-`, `g--` |
| `tokens.md` | tokens de sistema y de diseño, estado privado, modificadores |
| `globales.md` | clases globales `g--` y su versión responsiva |
| `layout.md` | layouts `l-` con flex y grid |
| `carpetas_estilos.md` | carpeta `styles/` con SASS y encaje de Angular Material |

## Fiabilidad
- Los nueve resúmenes salen del texto fuente de cada página (DokuWiki, `&do=export_raw`), con el código y los árboles de carpetas copiados literalmente.
- Los apartados "Para Muebles Pérez" son propuestas de los agentes, contrastadas con `../estructura/`; revísalas antes de pasarlas a la wiki.
- El curso usa nombres en español y el prefijo de tokens `--mlt-sys-`; en el proyecto el código va en inglés y los tokens son `--mp-sys-*`.
