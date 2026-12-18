# Tecnología del frontend

- Angular 22 con Angular Material.
- TypeScript 6; Node 22.22.3 o superior (`^22.22.3 || ^24.15.0 || >=26`, como `engines` de `package.json`).
- Node se fija en `.nvmrc`; `packageManager` y `engines`, en `package.json`.
- `@openapitools/openapi-generator-cli` genera los modelos de la API; la versión del generador, 7.28.0 como en el backend, se fija en `openapitools.json`. Compilar o probar el frontend necesita Java, porque el generador lo usa.
