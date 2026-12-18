// Sin tildes ni mayúsculas: NFD separa cada letra de su tilde, y \p{M} son las tildes.
export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
