/**
 * Tests de manejo de errores (404, formato de error)
 */
const request = require('supertest');
const app = require('../../src/app');

describe('Manejo de errores', () => {
  it('GET / redirige a /api-docs', async () => {
    const res = await request(app).get('/').redirects(0);
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/api-docs');
  });

  it('GET /api/ruta-inexistente retorna 404 y formato error', async () => {
    const res = await request(app).get('/api/ruta-inexistente');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toHaveProperty('message');
    expect(res.body.error).toHaveProperty('code', 'NOT_FOUND');
    expect(res.body.error).toHaveProperty('status', 404);
  });

  it('respuesta de error tiene estructura consistente', async () => {
    const res = await request(app).get('/api/xyz-no-existe');
    expect(res.body.error).toMatchObject({
      message: expect.any(String),
      code: expect.any(String),
      status: expect.any(Number),
    });
  });
});
