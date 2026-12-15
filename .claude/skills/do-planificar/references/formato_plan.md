# Formato de un plan

## Carpeta y ficheros
Cada proyecto tiene una carpeta `agents_plans/AAAAMMDD-HHMMSS-n-slug/`. La fecha y la hora son las de su primer plan y no cambian; `n` es el número del issue, o `0` si el plan es general; el `slug` va en minúsculas, sin tildes y con guiones.

```text
agents_plans/20261215-101500-13-alta-de-clientes/
├── especificacion.md
├── diseno.md              <- sources: especificacion.md
├── diseno/                <- anexos de diseno.md
│   └── diseno-api.md
├── tareas.md              <- sources: diseno.md
├── tareas-001.md          <- partes de tareas.md
└── tareas-002.md
```

- **Plan:** un `.md` en la raíz de la carpeta, con un nombre que diga qué es, en minúsculas, sin tildes ni ñ y con guiones. Los habituales son `especificacion.md`, `analisis.md`, `diseno.md` y `tareas.md`, pero vale cualquier otro (`prd.md`, `plan-de-curso.md`).
- **Anexo**, opcional: un fichero en una subcarpeta que se llama como el plan, sin `.md`. El plan lo enlaza.
- **Parte**, opcional: un trozo de un plan demasiado grande, con el nombre del plan, un guion y tres cifras. Lleva su cabecera (solo `description`), un título y su trozo del cuerpo. El plan se queda con el resto de secciones y, en el cuerpo, un enlace a cada parte con una línea de lo que contiene.

## Cabecera
Todo plan y todo anexo empieza así:

```yaml
---
description: Columnas, formato del fichero y botón de descarga en el listado.
sources:
  - resource: diseno.md
  - resource: /agents_wiki/backend/arquitectura/datos.md
---
```

- `description`: una frase que resume el plan sin abrirlo.
- `sources`, opcional: el plan o los planes de los que parte, que pueden ser anexos, y otras fuentes en las que se apoya, como un documento de la wiki. La ruta es relativa a la carpeta del plan; si empieza por `/`, a la raíz del repositorio.

## Contenido
En este orden:

1. **Título** (`# `) y una o dos frases con el objetivo.
2. **Intención**, siempre: el problema que lo origina, cómo están las cosas ahora y qué se quiere conseguir. Quien lo aplique en otra sesión tiene que entender el motivo, no solo los pasos.
3. **Contexto:** lo averiguado que hace falta para entender el resto, con los ficheros y enlaces.
4. **Cuerpo:** la estructura habitual de ese tipo de documento. Si no hay una clara, acuérdala con el usuario. Un documento que no es técnico no lleva detalles de implementación.
5. **Decisiones** tomadas o confirmadas por el usuario, con su porqué. Lo que no se le ha preguntado va en «Dudas pendientes». La que condicione cambios futuros se marca como **candidata a ADR**.
6. **Documentación**, solo en el plan que se va a aplicar: qué habrá que cambiar en `AGENTS.md`, `agents_wiki/` y `docs/`, una línea por documento, y el texto propuesto de cada ADR. Sigue «Cómo se mantiene» de `docs/guia_wiki.md`. Recoge lo de toda la cadena, no solo lo de este plan. Con fases, di qué toca en cada una. Si no hay nada, «Nada».
7. **Dudas pendientes**, si las hay, y **Discrepancias con los planes anteriores**, si las hay.
8. **Descartado**, siempre: cada opción descartada y su motivo en una línea, o «Nada».
9. **Fuera de alcance**, siempre: lo que se ha dicho que no entra en este plan aunque sea buena idea, o «Nada».

## Tareas
Si el plan se va a aplicar por pasos, cada paso es una línea `- [ ] ...`, siempre sin marcar.
- Cada tarea se entiende leyendo solo su texto, el plan y su cadena: qué hay que hacer, sobre qué y cómo se sabe que está hecha.
- Si necesita más detalle, va debajo, sangrado y sin casillas, o en un anexo enlazado.
- Las marcas `✅` y `❌` las pone `/do-planificar-aplicar`.

## Fases
Una fase es una parte con tareas: `tareas-001.md`, `tareas-002.md`... El número es el orden en que se aplican. `/do-planificar-aplicar` hace cada fase con un `/do-programar`.

- **Cuándo:** si el usuario lo pide, o si hay más de unas diez tareas o bloques claramente separados. En ese caso propónlo con `AskUserQuestion`, diciendo qué fases saldrían y qué deja hecho cada una, antes de ofrecer guardar. No repartas sin que lo acepte.
- **Cada fase deja todo funcionando** y solo depende de las anteriores. Si un corte no lo cumple, agrupa las tareas de otra forma.
- **Fichero:** la cabecera, el título `# Fase n · nombre`, una o dos frases con lo que deja hecho y sus tareas en orden. La última tarea es comprobar que todo funciona, diciendo cómo.
- **El plan** se queda con la lista numerada de fases, cada una con su enlace y lo que deja hecho, y sin tareas propias.
- **La documentación no es una tarea:** va en la sección «Documentación» del plan.
- **Repartir un plan ya guardado:** mueve sus tareas a las fases tal como estén, sin cambiar las marcas.
