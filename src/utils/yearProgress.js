/**
 * Utilidades puras para el cálculo del progreso del año.
 * Considera años bisiestos (365 o 366 días).
 */

/**
 * Determina si un año es bisiesto.
 * @param {number} year - Año a evaluar
 * @returns {boolean}
 */
function isLeapYear(year) {
  if (typeof year !== 'number' || !Number.isInteger(year)) {
    return false;
  }
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Obtiene el número total de días del año (365 o 366).
 * @param {number} year - Año
 * @returns {number}
 */
function getDaysInYear(year) {
  return isLeapYear(year) ? 366 : 365;
}

/**
 * Calcula el día del año (1-365 o 1-366) para una fecha dada.
 * @param {Date} date - Fecha
 * @returns {number} Día del año (1-indexed)
 */
function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.floor(diff / oneDay);
}

/**
 * Calcula el progreso del año para una fecha dada.
 * @param {Date} [date=new Date()] - Fecha de referencia (default: ahora)
 * @returns {{ percentage: number, elapsedDays: number, remainingDays: number, currentDate: string, year: number }}
 */
function getYearProgress(date = new Date()) {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const year = d.getFullYear();
  const totalDays = getDaysInYear(year);
  const elapsedDays = getDayOfYear(d);
  const remainingDays = Math.max(0, totalDays - elapsedDays);
  const percentage = totalDays > 0 ? (elapsedDays / totalDays) * 100 : 0;

  return {
    percentage: Math.round(percentage * 100) / 100,
    elapsedDays,
    remainingDays,
    currentDate: d.toISOString(),
    year,
  };
}

module.exports = {
  isLeapYear,
  getDaysInYear,
  getDayOfYear,
  getYearProgress,
};
