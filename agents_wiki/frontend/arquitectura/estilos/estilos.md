# Estilos y sistema de diseño: material de referencia

Material de consulta del curso DIW (logongas.es, `clase:daw:diw:*`) sobre componentes Angular y sistema de diseño. Lo que manda para el proyecto está en `../estructura/`, sobre todo en `styles.md` y `diseno.md`. Si algo de este material no coincide con `estructura/`, manda `estructura/`.

Consúltalo si necesitas el porqué de una regla o un ejemplo. Ojo: el curso usa nombres en español (`c-boton`, `paginas/`), el prefijo `mlt-` y los tokens `--mlt-sys-*`; en el proyecto no se copian (el código va en inglés y los tokens son `--mp-sys-*`).

| Documento | Cuándo leerlo |
|---|---|
| `carpetas_angular.md` | carpetas de `src/` en Angular y dependencias permitidas |
| `dialogos.md` | diálogos con `MatDialog` y servicios de mensaje o confirmación (código en `examples/dialogosExample.md`) |
| `../../arquitectura.md` | la arquitectura del front tal como la explica el curso, con su app de ejemplo |
| `../../dialogos.md` | los diálogos del curso, con el marco `mlt-dialogo` |
| `../../recurso-y-tabla.md` | `mlt-recurso` y `mlt-tabla` del curso |
| `../../glosario.md` | las palabras propias del front del curso |
| `../../ADR.md` | decisiones de la arquitectura del front del curso |
| `../../sistema-diseno/TEMA.md` | el sistema de diseño del curso: índice de BEM, tokens, globales, layouts y carpetas de SASS |

## Fiabilidad
- Los documentos del curso no son reglas del proyecto: úsalos solo como explicación. La única fuente que manda es `../estructura/`.
- Los apartados "Para Muebles Pérez" de `carpetas_angular.md` y `dialogos.md` son propuestas de los agentes, contrastadas con `../estructura/`; revísalas antes de pasarlas a la wiki.
