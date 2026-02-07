/**
 * Tests unitarios para utilidades de cálculo de progreso del año.
 */
const {
  isLeapYear,
  getDaysInYear,
  getDayOfYear,
  getYearProgress,
} = require('../../src/utils/yearProgress');

describe('isLeapYear', () => {
  it('retorna true para años bisiestos divisibles por 4 y no por 100', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2020)).toBe(true);
    expect(isLeapYear(2016)).toBe(true);
  });

  it('retorna false para años divisibles por 100 pero no por 400', () => {
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2100)).toBe(false);
  });

  it('retorna true para años divisibles por 400', () => {
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(2400)).toBe(true);
  });

  it('retorna false para años no bisiestos', () => {
    expect(isLeapYear(2023)).toBe(false);
    expect(isLeapYear(2022)).toBe(false);
    expect(isLeapYear(2019)).toBe(false);
  });

  it('retorna false para entradas no válidas', () => {
    expect(isLeapYear('2024')).toBe(false);
    expect(isLeapYear(2024.5)).toBe(false);
    expect(isLeapYear(null)).toBe(false);
  });
});

describe('getDaysInYear', () => {
  it('retorna 366 para años bisiestos', () => {
    expect(getDaysInYear(2024)).toBe(366);
    expect(getDaysInYear(2000)).toBe(366);
  });

  it('retorna 365 para años no bisiestos', () => {
    expect(getDaysInYear(2023)).toBe(365);
    expect(getDaysInYear(1900)).toBe(365);
  });
});

describe('getDayOfYear', () => {
  it('retorna 1 para el 1 de enero', () => {
    expect(getDayOfYear(new Date(2024, 0, 1))).toBe(1);
    expect(getDayOfYear(new Date(2023, 0, 1))).toBe(1);
  });

  it('retorna 366 para el 31 de diciembre de un año bisiesto', () => {
    expect(getDayOfYear(new Date(2024, 11, 31))).toBe(366);
  });

  it('retorna 365 para el 31 de diciembre de un año no bisiesto', () => {
    expect(getDayOfYear(new Date(2023, 11, 31))).toBe(365);
  });

  it('retorna valores correctos para fechas intermedias', () => {
    // 1 marzo 2024 = día 61 (31 ene + 29 feb + 1 mar)
    expect(getDayOfYear(new Date(2024, 2, 1))).toBe(61);
    // 1 julio 2024: 31+29+31+30+31+30+1 = 183
    expect(getDayOfYear(new Date(2024, 6, 1))).toBe(183);
  });
});

describe('getYearProgress', () => {
  it('retorna estructura correcta con todas las propiedades', () => {
    const result = getYearProgress(new Date(2024, 0, 1)); // 1 ene 2024
    expect(result).toHaveProperty('percentage');
    expect(result).toHaveProperty('elapsedDays');
    expect(result).toHaveProperty('remainingDays');
    expect(result).toHaveProperty('currentDate');
    expect(result).toHaveProperty('year');
    expect(typeof result.percentage).toBe('number');
    expect(Number.isInteger(result.elapsedDays)).toBe(true);
    expect(Number.isInteger(result.remainingDays)).toBe(true);
    expect(typeof result.currentDate).toBe('string');
    expect(Number.isInteger(result.year)).toBe(true);
  });

  it('1 de enero: percentage bajo, elapsedDays=1, remainingDays=365 o 366', () => {
    const result = getYearProgress(new Date(2024, 0, 1));
    expect(result.elapsedDays).toBe(1);
    expect(result.remainingDays).toBe(365); // 366 - 1
    expect(result.year).toBe(2024);
    expect(result.percentage).toBeCloseTo((1 / 366) * 100, 2);
  });

  it('31 de diciembre año bisiesto: percentage ~100, remainingDays=0', () => {
    const result = getYearProgress(new Date(2024, 11, 31));
    expect(result.elapsedDays).toBe(366);
    expect(result.remainingDays).toBe(0);
    expect(result.percentage).toBeCloseTo(100, 1);
  });

  it('31 de diciembre año no bisiesto: remainingDays=0', () => {
    const result = getYearProgress(new Date(2023, 11, 31));
    expect(result.elapsedDays).toBe(365);
    expect(result.remainingDays).toBe(0);
  });

  it('currentDate está en formato ISO', () => {
    const d = new Date(2024, 5, 15, 12, 30, 0);
    const result = getYearProgress(d);
    expect(result.currentDate).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/);
    expect(new Date(result.currentDate).getTime()).toBe(d.getTime());
  });

  it('percentage tiene como máximo 2 decimales', () => {
    const result = getYearProgress(new Date(2024, 2, 15));
    const decimals = (String(result.percentage).split('.')[1] || '').length;
    expect(decimals).toBeLessThanOrEqual(2);
  });

  it('usa fecha actual cuando se llama sin argumentos', () => {
    const result = getYearProgress();
    expect(result.year).toBe(new Date().getFullYear());
    expect(result.currentDate).toBeDefined();
  });

  it('tolera entrada inválida y usa fecha actual', () => {
    const result = getYearProgress('invalid');
    expect(result).toHaveProperty('year');
    expect(result).toHaveProperty('percentage');
  });
});
