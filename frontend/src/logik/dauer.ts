/**
 * Formatiert eine Dauer in Minuten für die Anzeige, z. B. 11 → "11 Min.",
 * 90 → "1 Std. 30 Min.".
 */
export function formatiereDauer(minuten: number): string {
  if (!Number.isFinite(minuten) || minuten <= 0) {
    throw new RangeError(`Ungültige Dauer: ${minuten}`);
  }
  const gerundet = Math.round(minuten);
  const stunden = Math.floor(gerundet / 60);
  const rest = gerundet % 60;
  if (stunden === 0) {
    return `${gerundet} Min.`;
  }
  if (rest === 0) {
    return `${stunden} Std.`;
  }
  return `${stunden} Std. ${rest} Min.`;
}
