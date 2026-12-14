// Tipos provisionales: no hay backend todavía (ver AGENTS.md del issue).
// Coinciden campo a campo con los schemas de backend/src/main/resources/openapi.yaml;
// cuando exista la API se sustituyen por los modelos generados en api/generated/.

export interface AutonomousCommunity {
  code: string;
  name: string;
}

export interface Province {
  code: string;
  name: string;
  communityCode: string;
}

export interface Municipality {
  code: string;
  name: string;
  provinceCode: string;
}
