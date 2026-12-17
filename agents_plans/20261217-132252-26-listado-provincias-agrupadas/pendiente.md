---
description: Lo que queda para otros issues después del listado de provincias (issue #26).
sources:
  - resource: tareas.md
  - resource: /docs/output/listado-provincias-agrupadas/listado-provincias-agrupadas.md
---

# Lo que queda abierto tras el issue #26

Nada de aquí se aplica con `/do-planificar-aplicar`: son temas para otros issues.

## Intención
El issue #26 hace el listado de provincias y deja fuera, a propósito, lo que depende de pantallas que todavía no existen o no es de esta pantalla. Aquí se apunta para que no se pierda.

## Pendiente
- **Botón del login:** cambiar el `mat-flat-button` de `frontend/src/app/shared/common/login/login.html` por `<button button>`, para que toda la aplicación use el mismo botón.
- **Filas como enlaces al detalle:** en el issue del detalle de provincia, cada fila navega a su detalle, con hover `alternative-9` y `chevron_right`. `mp-table` perdió la selección de filas en el #26, así que allí se añade lo que haga falta.
- **Pantallas de comunidades autónomas y de municipios:** irán en `features/province/`. Cuando existan, se activan los botones «Nueva provincia» y «Comunidades autónomas» del listado.
- **Versión móvil del listado:** se hará junto con el menú lateral en móvil.

## Decisiones
- Estos puntos se dejan para otros issues, y las pantallas de comunidades y municipios irán en `features/province/` (decidido por el usuario el 17/12/2026).

## Descartado
Nada.

## Fuera de alcance
Programar cualquiera de estos puntos en el issue #26.
