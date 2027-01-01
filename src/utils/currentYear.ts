export function getCurrentYear(): number {
  return new Date().getFullYear();
}

export const CURRENT_YEAR: number = getCurrentYear();
