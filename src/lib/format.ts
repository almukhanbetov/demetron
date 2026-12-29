const NBSP = "\u00A0";

/** Собственная группировка разрядов: одинаковый результат на сервере и в браузере. */
export function formatNumber(value: number): string {
  const [integer, fraction] = String(value).split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return fraction ? `${grouped},${fraction}` : grouped;
}

export const formatTenge = (value: number) => `${formatNumber(value)}${NBSP}₸`;
export const formatTons = (value: number) => `${formatNumber(value)}${NBSP}т`;
export const formatCubic = (value: number) => `${formatNumber(value)}${NBSP}м³`;
export const formatKm = (value: number) => `${formatNumber(value)}${NBSP}км`;

/** «1,5» и «1.5» → 1.5; пустая или неверная строка → null */
export function parseDecimal(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  return Number(normalized);
}

export function formatIsoDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

/** Локальная дата в формате YYYY-MM-DD */
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
