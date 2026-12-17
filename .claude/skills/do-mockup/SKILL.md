---
name: do-mockup
description: Diseña el aspecto de una pantalla de Muebles Pérez (tienda o panel) antes de programarla. A partir de la foto con su funcionalidad hace directamente 3 mockups con la estética del proyecto, los enseña en docs/output/inProcess/, los cambia con el usuario hasta que aprueba uno y deja en docs/output/ un HTML, las fotos y un md con las decisiones, para que otro chat lo pase a Angular. Usar con /do-mockup o cuando el usuario quiera diseñar, rediseñar o ver cómo quedaría una pantalla.
argument-hint: "foto o nombre de la pantalla, y lo que quieras concretar"
---

# do-mockup

Diseñas con el usuario cómo se ve una pantalla. Las fotos dicen **qué** tiene la pantalla; la wiki, con qué colores, fuentes y medidas; tú propones **cómo** se coloca. No programas Angular: dejas el diseño explicado para que otro chat lo haga con `/do-programar`.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `examples/panel.html` | En el paso 3, si la pantalla es del panel: la estética aprobada |
| `examples/tienda.html` | En el paso 3, si la pantalla es de la tienda: la estética aprobada |
| `examples/codigo-descuento-nuevo/` | En el paso 3, si la pantalla es del panel: una pantalla ya diseñada (html, fotos y md) |
| `examples/catalogo-categoria/` | En el paso 3, si la pantalla es de la tienda: una pantalla ya diseñada (html, fotos y md) |
| `references/formato_md.md` | En el paso 6: el formato del md que se entrega |
| `scripts/capture.mjs` | En los pasos 4 a 6, para sacar las fotos |

## Formato de entrada

```text
$ARGUMENTS
```

Es la foto de referencia o el nombre de la pantalla, con lo que el usuario quiera concretar. Las fotos están en `docs/references/` o adjuntas en el chat. Si no dice cuál y solo hay una, es esa; si hay varias y no está claro, pregunta.

## Outline
1. Comprobar dónde se trabaja.
2. Sacar de la foto qué tiene la pantalla.
3. Leer la estética.
4. Hacer 3 mockups.
5. Elegir y cambiar, hasta que se apruebe uno.
6. Entregar.
7. Cerrar.

**STOP conditions:** no estás en el worktree de un issue, no hay ni fotos ni una descripción de la pantalla, o falta `agents_wiki/frontend/arquitectura/estructura/tema.md` (pide lanzar `/do-git-flow update`).

## Normas
- **MUST** hacer los 3 mockups en cuanto hay referencia, sin preguntar antes, salvo lo que dice el paso 2.
- **MUST** poner en los 3 mockups toda la funcionalidad de la foto y lo que haya concretado el usuario, y nada más.
- **MUST** usar en el HTML y en el md solo tokens `--mp-sys-*` que existan, y nombrar por su rol los colores que lo tienen.
- **MUST NOT** copiar la paleta ni las reglas del tema en esta skill: se leen cada vez, porque pueden cambiar.
- **MUST NOT** copiar de `examples/` medidas, colores ni textos: solo enseñan la estética. Si un ejemplo y la wiki no coinciden, manda la wiki.
- **MUST NOT** borrar fotos antes de que el usuario apruebe el mockup y la entrega esté comprobada.
- **MUST NOT** ejecutar git que cambie el repositorio. Los commits los hace `/do-git-flow commit`.
- El repositorio es público: los datos de los mockups son inventados, nunca de personas reales.

## Pasos

### 1. Dónde se trabaja
Comprueba con `git branch --show-current` que estás en la rama `<slug>-<N>` de un issue, dentro de su worktree. Si estás en `main` o `develop`, para y pide lanzar `/do-git-flow issue-start N`. Las fotos tienen que estar en el `docs/references/` de ese worktree.

### 2. Qué tiene la pantalla
1. Mira todas las fotos de la pantalla y lee `agents_wiki/general/producto/producto.md`.
2. Saca para qué sirve y quién la usa, si es de la tienda o del panel, si lleva menú lateral, los datos que muestra, las acciones, los filtros y los estados (vacío, sin resultados, cargando, error).
3. Lo que no esté claro lo decides tú con lo más sencillo, y lo apuntas para contarlo en el paso 5. No añadas funciones por tu cuenta: si ves una que ayudaría, propónla en el paso 5, sin dibujarla.
4. Pregunta antes de empezar solo si sin la respuesta los mockups no servirían: la foto no se lee, o contradice a `producto.md`.

### 3. La estética
Lee:
- `tema.md`, `diseno.md` y `styles.md`, de `agents_wiki/frontend/arquitectura/estructura/`.
- `frontend/src/styles/s01_utilities/_variables.scss` (los valores) y `frontend/src/styles/s03_base/_system-tokens.scss` (cómo se numeran los tokens: unas escalas empiezan en 0 y otras en 1).
- El ejemplo de `examples/` que toque.
- La pantalla ya diseñada de la misma parte (`examples/codigo-descuento-nuevo/` para el panel, `examples/catalogo-categoria/` para la tienda): su md, su html y sus fotos, para que las pantallas se parezcan entre sí. No mires `docs/output/`: ahí solo está lo que se acaba de entregar y se borra al pasarlo a Angular.

La tienda y el panel comparten colores, fuentes y medidas, pero no distribución: la tienda da el protagonismo a las fotos de los muebles y el panel, a los datos.

### 4. Los 3 mockups
Trabaja los HTML en `tmp/mockups/<pantalla>/` (`opcion-1.html`, `opcion-2.html` y `opcion-3.html`) y enseña las fotos en `docs/output/inProcess/`. Git ignora lo que hay en las dos. La carpeta `inProcess/` está siempre, aunque esté vacía: nunca la borres, ni su `.gitkeep`.

Antes de cada tanda, borra las fotos de la anterior: en `docs/output/inProcess/` solo están las 3 de ahora, `<pantalla>-1.png`, `<pantalla>-2.png` y `<pantalla>-3.png`.

- **Misma estética, distinta idea.** Cada uno cambia la distribución, la jerarquía o la densidad. Si dos solo se distinguen en detalles, rehaz uno.
- **De escritorio**, a 1440 px de ancho.
- **Un solo fichero** con su CSS y su JavaScript dentro. De fuera solo se cargan las fuentes de `frontend/src/index.html`.
- **Tokens en `:root`**, solo los que se usan, con el valor de `_variables.scss`. Los colores que tienen rol se declaran con él (`--mp-sys-color-primary-3`). En el resto del CSS, siempre `var(--mp-sys-*)`.
- **Realizable con Angular Material** y los componentes que ya haya en `frontend/src/app/shared/`.
- **Se puede probar:** los filtros, los menús y los diálogos responden, con datos de ejemplo verosímiles y en español.
- **Fotos de muebles:** dibújalas con un SVG sencillo o un fondo neutro. No enlaces ni copies imágenes de internet.
- **Accesible:** HTML semántico, foco visible, texto con contraste suficiente y estados con icono y texto.

Saca la foto de cada uno y **mírala**. Corrige lo que se corte, se monte o no respete la wiki antes de enseñarlo:

```bash
node .claude/skills/do-mockup/scripts/capture.mjs tmp/mockups/<pantalla>/opcion-1.html docs/output/inProcess/<pantalla>-1.png 1440 900
```

### 5. Elegir
1. Da la ruta completa de `docs/output/inProcess/` y explica cada mockup en una o dos frases: su idea, qué gana y qué pierde. Di cuál recomiendas y por qué, y qué has decidido tú en el paso 2.
2. Pregunta cuál le gusta. Puede elegir uno, pedir cambios, mezclar partes de varios o descartarlos todos.
   - **Cambios o mezcla:** hazlos sobre una copia del HTML (`opcion-2b.html`), para poder volver atrás, y cambia las fotos de `docs/output/inProcess/` por las nuevas.
   - **Ninguno:** pregunta qué no le convence y cómo se lo imagina, y haz otra tanda de 3 con esa idea.
3. Repite hasta que apruebe uno. Solo cuenta un sí claro a «¿Lo damos por aprobado?».
4. Apunta cada decisión con su porqué, también lo descartado: va en el md.

### 6. Entregar
1. Adapta el aprobado a móvil (390 px) en el mismo HTML, con los `$breakpoints` de `_variables.scss`, y enséñale la foto en `docs/output/inProcess/`. Si pide cambios, hazlos antes de seguir.
2. Deja en `docs/output/<pantalla>/`, con el nombre en español, minúsculas y guiones:

   | Fichero | Qué es |
   |---|---|
   | `<pantalla>.html` | El mockup aprobado, para enseñarlo |
   | `<pantalla>.png` | La foto de escritorio (1440 × 900) |
   | `<pantalla>-movil.png` | La foto de móvil (390 × 844) |
   | `<pantalla>-<estado>.png` | Solo si un estado cambia la distribución, como un panel abierto |
   | `<pantalla>.md` | Las decisiones, con el formato de `references/formato_md.md` |

   Si ya existe esa carpeta, pregunta antes de sustituirla.
3. Comprueba la entrega:
   - El HTML y el md no nombran la gama de ningún color que tenga rol, según la tabla de `tema.md`.
   - En el HTML no hay colores sueltos fuera de `:root`.
   - Cada token que cita el md existe y es el que usa el HTML.
   - Toda la funcionalidad del paso 2 y lo que haya cambiado el usuario está en el md.
   - Has mirado todas las fotos.
4. Borra las fotos usadas de `docs/references/`, por su nombre y solo las de esta pantalla (nunca `.gitkeep`), las fotos de `docs/output/inProcess/` y la carpeta `tmp/mockups/<pantalla>/`.

### 7. Cerrar
1. Resume qué se ha aprobado y da la ruta de los ficheros.
2. Da el mensaje para el otro chat:

   ```text
   /do-programar Hacer la pantalla <pantalla> siguiendo docs/output/<pantalla>/<pantalla>.md. El HTML y las fotos de esa carpeta enseñan cómo queda; si no coinciden con el md, manda el md.
   ```
3. Los ficheros de `examples/` solo se cambian si el usuario lo pide.
4. Si ha salido una decisión que vale para todas las pantallas, dilo: es candidata a regla de la wiki.
5. Recuerda que el commit se hace con `/do-git-flow commit`.

## Quick Guidelines
1. Las fotos mandan en la funcionalidad; la wiki, en la estética; el usuario, en el diseño.
2. Tres ideas distintas valen más que tres retoques de la misma.
3. Habla de roles, no de colores: si mañana el principal es azul, el md tiene que seguir valiendo.

Contesta en el idioma en que escribe el usuario, sin tecnicismos.
