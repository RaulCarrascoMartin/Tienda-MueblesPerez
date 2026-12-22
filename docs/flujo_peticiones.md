# Flujo de las peticiones

Cómo viaja cada petición desde la web hasta la base de datos y cómo vuelve. Describe el código de la rama `actualizacion-docs-40` a 21/12/2026 (contrato `openapi.yaml` versión 2.1.0). Si cambia el código, hay que actualizar este documento. Cómo se organiza la web por dentro se explica en `docs/guia_frontend.md`.

## Antes de leer: qué está hecho y qué no

| Parte | Estado |
|---|---|
| Backend de territorio (comunidades, provincias y municipios) | Hecho: 15 peticiones. Los tres códigos se pueden cambiar al editar |
| Web (Angular) | Hecha para territorio: usa 13 de las 15 peticiones (ver el índice). Las pantallas son `/provincias`, `/provincias/nueva`, `/provincias/:code` y `/provincias/comunidades` |
| `GET /api/hola` | Está en el contrato, pero no tiene controlador: responde **404** |
| Inicio de sesión | Simulado: `SessionService` guarda el nombre sin llamar al backend |
| Seguridad (permisos) | No hay. Cualquiera puede crear, cambiar y borrar, aunque el contrato diga «solo trabajadores» |

## Lo que hace hoy la web

Cada pantalla pide los datos a un servicio de `frontend/src/app/api/`. Las lecturas son `httpResource` (se lanzan solas al abrir la pantalla y se repiten con `reload()`); las escrituras son `HttpClient` y salen al pulsar «Guardar» o «Borrar».

```mermaid
flowchart LR
    subgraph PANTALLAS["Pantallas y diálogos"]
        PL["ProvinceList<br/>/provincias"]
        PC["ProvinceCreate<br/>/provincias/nueva"]
        PD["ProvinceDetail<br/>/provincias/:code"]
        MD["ProvinceMunicipalityDialog"]
        CL["CommunityList<br/>/provincias/comunidades"]
        CD["CommunityDialog"]
    end
    subgraph API["frontend/src/app/api/"]
        A1["AutonomousCommunitiesService"]
        A2["ProvincesService"]
        A3["MunicipalitiesService"]
    end
    PL --> A2
    PL --> A1
    PC --> A2
    PC --> A1
    PD --> A2
    PD --> A1
    PD --> A3
    MD --> A3
    CL --> A1
    CD --> A1
    A1 & A2 & A3 --> B["/api/... → backend"]
    U[Persona] --> G["Login /login"] --> S["SessionService<br/>(sin backend)"]
```

## Camino común de todas las peticiones

```mermaid
flowchart TD
    subgraph WEB["Web"]
        A[Pantalla] --> B["Servicio api/&lt;controller&gt;<br/>lecturas: httpResource<br/>escrituras: HttpClient"]
        B --> C["apiUrl() monta /api/..."]
    end
    C --> D["Proxy: ng serve en desarrollo (:4200), nginx en producción"]
    D --> E["Backend :8080, context-path /api"]
    subgraph BACK["Backend"]
        E --> F{"¿Hay un controlador<br/>para esa ruta?"}
        F -- No --> F1[404]
        F -- Sí --> V{"¿Cumple el formato<br/>del contrato?"}
        V -- No --> V1["GlobalExceptionHandler<br/>400"]
        V -- Sí --> G["Controller"]
        G --> H["UseCase<br/>(abre la transacción)"]
        H --> I["Service<br/>(reglas de negocio)"]
        I --> J["Repository<br/>(modelo ↔ entidad)"]
        J --> K["DAO<br/>(EntityManager)"]
        K --> L[(MariaDB)]
        I -- Regla incumplida --> X["TerritoryExceptionHandler<br/>404, 409, 422"]
    end
    X & V1 & F1 --> Z["Web: errorMessages() o un mensaje<br/>propio de la pantalla para ese estado"]
```

La respuesta hace el camino inverso: la entidad pasa a modelo (`TerritoryPersistenceMapper`), el modelo a DTO (`TerritoryDtoMapper`) y el controlador lo devuelve como JSON.

### Cómo se validan los datos

1. **Formato** (antes de entrar en el controlador): las reglas de `openapi.yaml` (`required`, `pattern`, `maxLength`) se convierten en anotaciones de la interfaz generada (`ProvincesApi`, etc.). Si fallan, responde 400.
2. **Objetos de valor** (`AutonomousCommunityCode`, `ProvinceCode`, `MunicipalityCode`): vuelven a comprobar las cifras del código al crearse en el caso de uso.
3. **Reglas de negocio** (en el servicio): existe o no existe, código repetido, elementos que dependen de otro.

### Errores

| Estado | Cuándo | Quién lo escribe |
|---|---|---|
| 400 | Formato incorrecto, falta un parámetro o el JSON está mal | `GlobalExceptionHandler` |
| 400 | Un objeto de valor rechaza el código (`InvalidTerritoryCodeException`) | `TerritoryExceptionHandler` |
| 404 | El código no existe | `TerritoryExceptionHandler` |
| 409 | El código (o el código nuevo, al editar) ya existe, o hay elementos que dependen de él | `TerritoryExceptionHandler` |
| 422 | La comunidad o provincia indicada como padre no existe (también la del código nuevo de un municipio) | `TerritoryExceptionHandler` |

Ejemplo de respuesta de error:

```json
{
  "title": "Petición no válida",
  "status": 400,
  "detail": "Hay datos con formato inválido.",
  "errors": ["code: debe coincidir con \"^\\d{2}$\""]
}
```

En la web, `errorMessages()` (`frontend/src/app/api/api.ts`) saca el texto: primero `errors`, después `detail`; si no se llega al servidor (estado 0, 502 o 504) dice «No se puede conectar con el servidor.». Dónde se ve:

- **Errores al cargar** (lecturas): `mp-resource` enseña el error con un botón «Reintentar». `ProvinceDetail` trata aparte el 404 y el 400 de `GET /provinces/{code}`: enseña «No existe esa provincia».
- **Errores al guardar o borrar** (escrituras): la pantalla o el diálogo los enseña encima de sus botones y se queda abierto. Algunos estados tienen un mensaje propio en vez del del backend:

| Dónde | Estado | Mensaje |
|---|---|---|
| `ProvinceDeleteDialog`, borrar provincia | 409 | «Tiene municipios. Borra antes sus municipios.» |
| `ProvinceMunicipalityDialog`, crear o cambiar | 409 | «Ya existe un municipio con ese código.» |
| `ProvinceMunicipalityDialog`, borrar | 409 | «Hay direcciones que lo usan.» |

## Índice de peticiones

| N.º | Petición | Qué hace | Respuestas | Quién la lanza en la web |
|---|---|---|---|---|
| 1 | `GET /api/autonomous-communities` | Listar comunidades | 200 | `CommunityList`; también `ProvinceList` (para agrupar), `ProvinceCreate` y `ProvinceDetail` (para el desplegable) |
| 2 | `GET /api/autonomous-communities/{code}` | Ver una comunidad | 200, 400, 404 | Nadie (el servicio tiene el método, pero ninguna pantalla lo usa) |
| 3 | `POST /api/autonomous-communities` | Crear comunidad | 201, 400, 409 | `CommunityDialog`, «Dar de alta la comunidad» |
| 4 | `PUT /api/autonomous-communities/{code}` | Cambiar comunidad (también el código) | 200, 400, 404, 409 | `CommunityDialog`, «Guardar» |
| 5 | `DELETE /api/autonomous-communities/{code}` | Borrar comunidad | 204, 400, 404, 409 | `CommunityDialog`, «Borrar» en la confirmación |
| 6 | `GET /api/provinces` | Listar provincias | 200, 400 | `ProvinceList` (sin filtro) |
| 7 | `GET /api/provinces/{code}` | Ver una provincia | 200, 400, 404 | `ProvinceDetail` |
| 8 | `POST /api/provinces` | Crear provincia | 201, 400, 409, 422 | `ProvinceCreate`, «Dar de alta» |
| 9 | `PUT /api/provinces/{code}` | Cambiar provincia (también el código) | 200, 400, 404, 409, 422 | `ProvinceDetail`, «Aceptar» en la confirmación de «Guardar» |
| 10 | `DELETE /api/provinces/{code}` | Borrar provincia | 204, 400, 404, 409 | `ProvinceDeleteDialog`, «Borrar» |
| 11 | `GET /api/municipalities?provinceCode=` | Listar municipios | 200, 400 | `ProvinceDetail` |
| 12 | `GET /api/municipalities/{code}` | Ver un municipio | 200, 400, 404 | Nadie (no hay método en `MunicipalitiesService`) |
| 13 | `POST /api/municipalities` | Crear municipio | 201, 400, 409, 422 | `ProvinceMunicipalityDialog` (alta) |
| 14 | `PUT /api/municipalities/{code}` | Cambiar municipio (también el código) | 200, 400, 404, 409, 422 | `ProvinceMunicipalityDialog` (edición) |
| 15 | `DELETE /api/municipalities/{code}` | Borrar municipio | 204, 400, 404 (el contrato añade 409) | `ProvinceMunicipalityDialog`, tras el `ConfirmDialog` |
| 16 | `GET /api/hola` | Comprobar que responde | 404 (sin programar) | Nadie |

Las respuestas 401 y 403 del contrato no se listan: todavía no hay seguridad.

En todos los diagramas, «Web» resume el servicio `api/<controller>` y el proxy. La comprobación de formato (400) ocurre entre la web y el controlador.

**Tras una escritura que sale bien**, la web enseña un aviso abajo («Cambios guardados», «Municipio borrado»…) y pone al día lo que se ve:

- Desde un diálogo (comunidades y municipios): el diálogo se cierra y la pantalla repite la lectura del listado con `reload()`.
- Crear o borrar una provincia: vuelve a `/provincias`, que pide el listado al abrirse.
- Cambiar una provincia: se queda en la pantalla con la provincia que devuelve el `PUT`. Si el código cambió, cambia la URL a `/provincias/<código nuevo>` (sin dejar la antigua en el historial), y eso vuelve a pedir la provincia y sus municipios.

## Comunidades autónomas

### 1. Listar comunidades

`GET /api/autonomous-communities`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as AutonomousCommunitiesController
    participant U as GetAutonomousCommunitiesUseCase
    participant S as AutonomousCommunityService
    participant R as AutonomousCommunityRepository
    participant D as AutonomousCommunityDao
    participant DB as MariaDB

    W->>C: GET /api/autonomous-communities
    C->>U: execute()
    Note over U: Transacción de solo lectura
    U->>S: findAutonomousCommunities()
    S->>R: findAllAutonomousCommunities()
    R->>D: findAllOrderedByName()
    D->>DB: SELECT ordenado por nombre
    DB-->>D: filas
    D-->>R: entidades
    R-->>S: modelos
    S-->>U: modelos
    U-->>C: lista de AutonomousCommunityDto
    C-->>W: 200 con la lista
```

### 2. Ver una comunidad

`GET /api/autonomous-communities/{code}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as AutonomousCommunitiesController
    participant U as GetAutonomousCommunityUseCase
    participant S as AutonomousCommunityService
    participant R as AutonomousCommunityRepository
    participant D as AutonomousCommunityDao
    participant DB as MariaDB

    W->>C: GET /api/autonomous-communities/10
    Note over W,C: code debe tener 2 cifras, si no, 400
    C->>U: execute(code)
    Note over U: Transacción de solo lectura
    U->>S: getAutonomousCommunity(AutonomousCommunityCode)
    S->>R: findAutonomousCommunityByCode(code)
    R->>D: findById(code)
    D->>DB: SELECT por clave
    DB-->>D: fila o nada
    D-->>R: Optional de entidad
    R-->>S: Optional de modelo
    alt No existe
        S-->>W: 404 (AutonomousCommunityNotFoundException)
    else Existe
        S-->>U: modelo
        U-->>C: AutonomousCommunityDto
        C-->>W: 200 con la comunidad
    end
```

### 3. Crear una comunidad

`POST /api/autonomous-communities` con `{"code": "99", "name": "Prueba"}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as AutonomousCommunitiesController
    participant U as CreateAutonomousCommunityUseCase
    participant S as AutonomousCommunityService
    participant R as AutonomousCommunityRepository
    participant D as AutonomousCommunityDao
    participant DB as MariaDB

    W->>C: POST con AutonomousCommunityDto
    Note over W,C: code de 2 cifras y name de 1 a 100, si no, 400
    C->>U: execute(request)
    Note over U: Transacción
    U->>S: createAutonomousCommunity(code, name)
    S->>R: findAutonomousCommunityByCode(code)
    R->>D: findById(code)
    D->>DB: SELECT
    alt Ya existe
        S-->>W: 409 (TerritoryCodeAlreadyExistsException)
    else No existe
        S->>R: createAutonomousCommunity(modelo)
        R->>D: insert(entidad) y flush()
        D->>DB: INSERT
        R-->>S: modelo creado
        S-->>U: modelo
        U-->>C: AutonomousCommunityDto
        C-->>W: 201 con la comunidad
    end
```

### 4. Cambiar una comunidad

`PUT /api/autonomous-communities/{code}` con `{"code": "20", "name": "Nuevo nombre"}`

`code` en el cuerpo es opcional: es el código nuevo. Si no se envía, el código no cambia. La web lo envía siempre (`CommunityDialog`).

```mermaid
sequenceDiagram
    participant W as Web
    participant C as AutonomousCommunitiesController
    participant U as UpdateAutonomousCommunityUseCase
    participant S as AutonomousCommunityService
    participant R as AutonomousCommunityRepository
    participant D as AutonomousCommunityDao
    participant DB as MariaDB

    W->>C: PUT con AutonomousCommunityUpdateDto
    Note over W,C: códigos de 2 cifras y name de 1 a 100, si no, 400
    C->>U: execute(code, request)
    Note over U: Transacción. Código nuevo = el del cuerpo o, si falta, el actual
    U->>S: updateAutonomousCommunity(currentCode, newCode, name)
    S->>R: findAutonomousCommunityByCode(currentCode)
    R->>D: findById(code)
    D->>DB: SELECT
    alt No existe
        S-->>W: 404
    else Existe
        opt El código cambia
            S->>R: findAutonomousCommunityByCode(newCode)
            alt El código nuevo ya existe
                S-->>W: 409
            end
            S->>R: changeAutonomousCommunityCode(currentCode, newCode)
            R->>D: updateCode()
            D->>DB: UPDATE del código (ON UPDATE CASCADE lo cambia en sus provincias)
        end
        S->>R: updateAutonomousCommunity(modelo)
        R->>D: findById(newCode), cambia el nombre y flush()
        D->>DB: UPDATE
        R-->>S: modelo actualizado
        S-->>U: modelo
        U-->>C: AutonomousCommunityDto
        C-->>W: 200 con la comunidad
    end
```

### 5. Borrar una comunidad

`DELETE /api/autonomous-communities/{code}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as AutonomousCommunitiesController
    participant U as DeleteAutonomousCommunityUseCase
    participant S as AutonomousCommunityService
    participant R as AutonomousCommunityRepository
    participant P as ProvinceRepository
    participant DB as MariaDB

    W->>C: DELETE /api/autonomous-communities/99
    Note over W,C: code de 2 cifras, si no, 400
    C->>U: execute(code)
    Note over U: Transacción
    U->>S: deleteAutonomousCommunity(code)
    S->>R: findAutonomousCommunityByCode(code)
    R->>DB: SELECT (por AutonomousCommunityDao)
    alt No existe
        S-->>W: 404
    else Existe
        S->>P: autonomousCommunityHasProvinces(code)
        P->>DB: SELECT count (por ProvinceDao)
        alt Tiene provincias
            S-->>W: 409 (TerritoryInUseException)
        else Sin provincias
            S->>R: deleteAutonomousCommunity(code)
            R->>DB: DELETE (por AutonomousCommunityDao)
            S-->>U: hecho
            U-->>C: hecho
            C-->>W: 204 sin cuerpo
        end
    end
```

## Provincias

### 6. Listar provincias

`GET /api/provinces` o `GET /api/provinces?communityCode=10`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as ProvincesController
    participant U as GetProvincesUseCase
    participant S as ProvinceService
    participant R as ProvinceRepository
    participant D as ProvinceDao
    participant DB as MariaDB

    W->>C: GET /api/provinces?communityCode=10
    Note over W,C: communityCode es opcional, 2 cifras, si no, 400
    C->>U: execute(communityCode)
    Note over U: Transacción de solo lectura
    U->>S: findProvinces(code o null)
    alt Sin filtro
        S->>R: findAllProvinces()
        R->>D: findAllOrderedByName()
    else Con comunidad
        S->>R: findProvincesByAutonomousCommunityCode(code)
        R->>D: findByAutonomousCommunityCodeOrderedByName(code)
    end
    D->>DB: SELECT con join de la comunidad
    DB-->>D: filas
    D-->>R: entidades
    R-->>S: modelos
    S-->>U: modelos
    U-->>C: lista de ProvinceDto
    C-->>W: 200 (lista vacía si la comunidad no existe)
```

### 7. Ver una provincia

`GET /api/provinces/{code}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as ProvincesController
    participant U as GetProvinceUseCase
    participant S as ProvinceService
    participant R as ProvinceRepository
    participant D as ProvinceDao
    participant DB as MariaDB

    W->>C: GET /api/provinces/46
    Note over W,C: code de 2 cifras, si no, 400
    C->>U: execute(code)
    Note over U: Transacción de solo lectura
    U->>S: getProvince(ProvinceCode)
    S->>R: findProvinceByCode(code)
    R->>D: findById(code)
    D->>DB: SELECT con join de la comunidad
    alt No existe
        S-->>W: 404 (ProvinceNotFoundException)
    else Existe
        R-->>S: modelo
        S-->>U: modelo
        U-->>C: ProvinceDto
        C-->>W: 200 con la provincia
    end
```

### 8. Crear una provincia

`POST /api/provinces` con `{"code": "99", "name": "Prueba", "communityCode": "10"}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as ProvincesController
    participant U as CreateProvinceUseCase
    participant S as ProvinceService
    participant R as ProvinceRepository
    participant A as AutonomousCommunityRepository
    participant DB as MariaDB

    W->>C: POST con ProvinceDto
    Note over W,C: code y communityCode de 2 cifras, name de 1 a 100, si no, 400
    C->>U: execute(request)
    Note over U: Transacción
    U->>S: createProvince(code, name, communityCode)
    S->>R: findProvinceByCode(code)
    R->>DB: SELECT (por ProvinceDao)
    alt La provincia ya existe
        S-->>W: 409
    else No existe
        S->>A: findAutonomousCommunityByCode(communityCode)
        A->>DB: SELECT
        alt La comunidad no existe
            S-->>W: 422 (InvalidTerritoryReferenceException)
        else La comunidad existe
            S->>R: createProvince(modelo)
            R->>DB: INSERT (carga la comunidad, insert y flush)
            R-->>S: modelo creado
            S-->>U: modelo
            U-->>C: ProvinceDto
            C-->>W: 201 con la provincia
        end
    end
```

### 9. Cambiar una provincia

`PUT /api/provinces/{code}` con `{"code": "47", "name": "Nuevo nombre", "communityCode": "10"}`

`code` en el cuerpo es opcional: es el código nuevo. La web lo envía siempre (`ProvinceDetail`).

Como las dos primeras cifras de un municipio son su provincia, **cambiar el código de una provincia cambia también el código de todos sus municipios** (46250 pasa a 47250).

```mermaid
sequenceDiagram
    participant W as Web
    participant C as ProvincesController
    participant U as UpdateProvinceUseCase
    participant S as ProvinceService
    participant R as ProvinceRepository
    participant A as AutonomousCommunityRepository
    participant M as MunicipalityRepository
    participant DB as MariaDB

    W->>C: PUT con ProvinceUpdateDto
    Note over W,C: formato de code, name y communityCode, si no, 400
    C->>U: execute(code, request)
    Note over U: Transacción. Código nuevo = el del cuerpo o, si falta, el actual
    U->>S: updateProvince(currentCode, newCode, name, communityCode)
    S->>R: findProvinceByCode(currentCode)
    R->>DB: SELECT (por ProvinceDao)
    alt La provincia no existe
        S-->>W: 404
    else Existe
        opt El código cambia
            S->>R: findProvinceByCode(newCode)
            alt El código nuevo ya existe
                S-->>W: 409
            end
        end
        S->>A: findAutonomousCommunityByCode(communityCode)
        A->>DB: SELECT
        alt La comunidad no existe
            S-->>W: 422
        else La comunidad existe
            opt El código cambia
                S->>M: findMunicipalitiesByProvinceCode(currentCode)
                S->>R: changeProvinceCode(currentCode, newCode)
                R->>DB: UPDATE del código (ON UPDATE CASCADE lo cambia en sus municipios)
                loop Cada municipio
                    S->>M: changeMunicipalityCode(46xxx, 47xxx)
                    M->>DB: UPDATE del código del municipio
                end
            end
            S->>R: updateProvince(modelo)
            R->>DB: UPDATE (carga las entidades, update y flush)
            R-->>S: modelo actualizado
            S-->>U: modelo
            U-->>C: ProvinceDto
            C-->>W: 200 con la provincia
        end
    end
```

### 10. Borrar una provincia

`DELETE /api/provinces/{code}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as ProvincesController
    participant U as DeleteProvinceUseCase
    participant S as ProvinceService
    participant R as ProvinceRepository
    participant M as MunicipalityRepository
    participant DB as MariaDB

    W->>C: DELETE /api/provinces/99
    Note over W,C: code de 2 cifras, si no, 400
    C->>U: execute(code)
    Note over U: Transacción
    U->>S: deleteProvince(code)
    S->>R: findProvinceByCode(code)
    R->>DB: SELECT (por ProvinceDao)
    alt No existe
        S-->>W: 404
    else Existe
        S->>M: provinceHasMunicipalities(code)
        M->>DB: SELECT count (por MunicipalityDao)
        alt Tiene municipios
            S-->>W: 409
        else Sin municipios
            S->>R: deleteProvince(code)
            R->>DB: DELETE
            S-->>U: hecho
            U-->>C: hecho
            C-->>W: 204 sin cuerpo
        end
    end
```

## Municipios

### 11. Listar los municipios de una provincia

`GET /api/municipalities?provinceCode=46`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as MunicipalitiesController
    participant U as GetMunicipalitiesUseCase
    participant S as MunicipalityService
    participant R as MunicipalityRepository
    participant D as MunicipalityDao
    participant DB as MariaDB

    W->>C: GET /api/municipalities?provinceCode=46
    Note over W,C: provinceCode es obligatorio, 2 cifras, si no, 400
    C->>U: execute(provinceCode)
    Note over U: Transacción de solo lectura
    U->>S: findMunicipalities(ProvinceCode)
    S->>R: findMunicipalitiesByProvinceCode(code)
    R->>D: findByProvinceCodeOrderedByName(code)
    D->>DB: SELECT con join de la provincia
    DB-->>D: filas
    D-->>R: entidades
    R-->>S: modelos
    S-->>U: modelos
    U-->>C: lista de MunicipalityDto
    C-->>W: 200 (lista vacía si la provincia no existe)
```

### 12. Ver un municipio

`GET /api/municipalities/{code}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as MunicipalitiesController
    participant U as GetMunicipalityUseCase
    participant S as MunicipalityService
    participant R as MunicipalityRepository
    participant D as MunicipalityDao
    participant DB as MariaDB

    W->>C: GET /api/municipalities/46250
    Note over W,C: code de 5 cifras, si no, 400
    C->>U: execute(code)
    Note over U: Transacción de solo lectura
    U->>S: getMunicipality(MunicipalityCode)
    S->>R: findMunicipalityByCode(code)
    R->>D: findById(code)
    D->>DB: SELECT con join de la provincia
    alt No existe
        S-->>W: 404 (MunicipalityNotFoundException)
    else Existe
        R-->>S: modelo
        S-->>U: modelo
        U-->>C: MunicipalityDto
        C-->>W: 200 con el municipio
    end
```

### 13. Crear un municipio

`POST /api/municipalities` con `{"code": "46999", "name": "Prueba"}`

La provincia no se envía: son las dos primeras cifras del código.

```mermaid
sequenceDiagram
    participant W as Web
    participant C as MunicipalitiesController
    participant U as CreateMunicipalityUseCase
    participant S as MunicipalityService
    participant R as MunicipalityRepository
    participant P as ProvinceRepository
    participant DB as MariaDB

    W->>C: POST con MunicipalityCreateDto
    Note over W,C: code de 5 cifras y name de 1 a 150, si no, 400
    C->>U: execute(request)
    Note over U: Transacción
    U->>S: createMunicipality(code, name)
    S->>R: findMunicipalityByCode(code)
    R->>DB: SELECT (por MunicipalityDao)
    alt El municipio ya existe
        S-->>W: 409
    else No existe
        S->>P: findProvinceByCode(code.provinceCode())
        P->>DB: SELECT
        alt La provincia no existe
            S-->>W: 422
        else La provincia existe
            S->>R: createMunicipality(modelo)
            R->>DB: INSERT (carga la provincia, insert y flush)
            R-->>S: modelo creado
            S-->>U: modelo
            U-->>C: MunicipalityDto
            C-->>W: 201 con el municipio
        end
    end
```

### 14. Cambiar un municipio

`PUT /api/municipalities/{code}` con `{"code": "46999", "name": "Nuevo nombre"}`

`code` en el cuerpo es opcional: es el código nuevo. La web lo envía siempre (`ProvinceMunicipalityDialog`). Si sus dos primeras cifras son otras, **el municipio se pasa a esa provincia**; por eso la web, al editar, no obliga a que el código empiece por la provincia actual (al dar de alta, sí).

```mermaid
sequenceDiagram
    participant W as Web
    participant C as MunicipalitiesController
    participant U as UpdateMunicipalityUseCase
    participant S as MunicipalityService
    participant R as MunicipalityRepository
    participant P as ProvinceRepository
    participant DB as MariaDB

    W->>C: PUT con MunicipalityUpdateDto
    Note over W,C: códigos de 5 cifras y name de 1 a 150, si no, 400
    C->>U: execute(code, request)
    Note over U: Transacción. Código nuevo = el del cuerpo o, si falta, el actual
    U->>S: updateMunicipality(currentCode, newCode, name)
    S->>R: findMunicipalityByCode(currentCode)
    R->>DB: SELECT (por MunicipalityDao)
    alt No existe
        S-->>W: 404
    else Existe
        opt El código cambia
            S->>R: findMunicipalityByCode(newCode)
            alt El código nuevo ya existe
                S-->>W: 409
            end
            S->>P: findProvinceByCode(newCode.provinceCode())
            alt La provincia del código nuevo no existe
                S-->>W: 422
            end
            S->>R: changeMunicipalityCode(currentCode, newCode)
            R->>DB: UPDATE del código y de la provincia
        end
        S->>R: updateMunicipality(modelo)
        R->>DB: UPDATE (carga la entidad, cambia el nombre y flush)
        R-->>S: modelo actualizado
        S-->>U: modelo
        U-->>C: MunicipalityDto
        C-->>W: 200 con el municipio
    end
```

### 15. Borrar un municipio

`DELETE /api/municipalities/{code}`

```mermaid
sequenceDiagram
    participant W as Web
    participant C as MunicipalitiesController
    participant U as DeleteMunicipalityUseCase
    participant S as MunicipalityService
    participant R as MunicipalityRepository
    participant DB as MariaDB

    W->>C: DELETE /api/municipalities/46999
    Note over W,C: code de 5 cifras, si no, 400
    C->>U: execute(code)
    Note over U: Transacción
    U->>S: deleteMunicipality(code)
    S->>R: findMunicipalityByCode(code)
    R->>DB: SELECT (por MunicipalityDao)
    alt No existe
        S-->>W: 404
    else Existe
        S->>R: deleteMunicipality(code)
        R->>DB: DELETE
        S-->>U: hecho
        U-->>C: hecho
        C-->>W: 204 sin cuerpo
    end
```

## Comprobación de salud

### 16. `GET /api/hola`

El contrato dice que responde `hola`. Se genera la interfaz `HealthcheckApi`, pero ninguna clase la implementa.

```mermaid
sequenceDiagram
    participant W as Web
    participant B as Backend

    W->>B: GET /api/hola
    Note over B: Ningún controlador atiende la ruta
    B-->>W: 404
```

## Diferencias entre el contrato y el código

| Qué dice el contrato | Qué hace hoy el código |
|---|---|
| `GET /hola` responde 200 | Responde 404 |
| Crear, cambiar y borrar piden token y rol de trabajador (401, 403) | No se comprueba nada, y la web no envía token |
| Borrar un municipio usado en una dirección da 409 | No se comprueba: todavía no hay direcciones. La web ya tiene preparado el mensaje «Hay direcciones que lo usan.» |

Además, si dos personas crean el mismo código (o cambian otro a ese código) a la vez, el contrato espera 409, pero la segunda petición puede pasar la comprobación del servicio y fallar al insertar en la base de datos sin un manejador que la traduzca.
