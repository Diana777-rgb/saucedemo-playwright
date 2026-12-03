/**
 * Извлекает сумму из строки вида "$29.99", "Item total: $39.98", "Tax: $3.20"
 * и возвращает её в центах (целое число), чтобы сравнивать суммы без ошибок округления.
 */
export function toCents(text: string): number {
  const match = text.match(/\$(\d+)\.(\d{2})/);
  if (!match) {
    throw new Error(`Не удалось найти сумму в строке: "${text}"`);
  }
  return Number(match[1]) * 100 + Number(match[2]);
}

/** Строка "$29.99" → число 29.99 (для проверки сортировки по цене). */
export function toDollars(text: string): number {
  return toCents(text) / 100;
}
