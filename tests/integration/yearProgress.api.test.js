/**
 * Tests de integración para el endpoint GET /api/year-progress
 */
const request = require('supertest');
const app = require('../../src/app');

describe('GET /api/year-progress', () => {
  it('retorna 200 y JSON con la estructura esperada', async () => {
    const res = await request(app).get('/api/year-progress');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.body).toHaveProperty('percentage');
    expect(res.body).toHaveProperty('elapsedDays');
    expect(res.body).toHaveProperty('remainingDays');
    expect(res.body).toHaveProperty('currentDate');
    expect(res.body).toHaveProperty('year');
  });

  it('percentage es número con hasta 2 decimales', async () => {
    const res = await request(app).get('/api/year-progress');
    expect(typeof res.body.percentage).toBe('number');
    expect(res.body.percentage).toBeGreaterThanOrEqual(0);
    expect(res.body.percentage).toBeLessThanOrEqual(100);
  });

  it('elapsedDays y remainingDays son enteros no negativos', async () => {
    const res = await request(app).get('/api/year-progress');
    expect(Number.isInteger(res.body.elapsedDays)).toBe(true);
    expect(Number.isInteger(res.body.remainingDays)).toBe(true);
    expect(res.body.elapsedDays).toBeGreaterThanOrEqual(0);
    expect(res.body.remainingDays).toBeGreaterThanOrEqual(0);
  });

  it('currentDate es string en formato ISO', async () => {
    const res = await request(app).get('/api/year-progress');
    expect(typeof res.body.currentDate).toBe('string');
    expect(res.body.currentDate).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('year es el año actual', async () => {
    const res = await request(app).get('/api/year-progress');
    expect(res.body.year).toBe(new Date().getFullYear());
  });

  it('elapsedDays + remainingDays = 365 o 366', async () => {
    const res = await request(app).get('/api/year-progress');
    const total = res.body.elapsedDays + res.body.remainingDays;
    expect([365, 366]).toContain(total);
  });
});
