/**
 * Tests de integración para GET /api/health
 */
const request = require('supertest');
const app = require('../../src/app');

describe('GET /api/health', () => {
  it('retorna 200', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
  });

  it('retorna JSON con status y message', async () => {
    const res = await request(app).get('/api/health');
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('message', 'API is running');
    expect(res.body).toHaveProperty('timestamp');
  });

  it('timestamp es una cadena ISO válida', async () => {
    const res = await request(app).get('/api/health');
    expect(typeof res.body.timestamp).toBe('string');
    expect(() => new Date(res.body.timestamp)).not.toThrow();
  });
});
