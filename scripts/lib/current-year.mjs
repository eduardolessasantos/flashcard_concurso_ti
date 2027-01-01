export function getCurrentYearBrazil(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
  }).formatToParts(now);
  const yearPart = parts.find((p) => p.type === 'year');
  return yearPart ? Number(yearPart.value) : now.getFullYear();
}

export const CURRENT_YEAR_BR = getCurrentYearBrazil();
