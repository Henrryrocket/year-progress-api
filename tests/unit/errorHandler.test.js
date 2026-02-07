/**
 * Tests unitarios del middleware de errores
 */
const { formatError, errorHandler } = require('../../src/middlewares/errorHandler');

describe('formatError', () => {
  it('usa statusCode del error', () => {
    const err = new Error('Test');
    err.statusCode = 400;
    const out = formatError(err);
    expect(out.status).toBe(400);
    expect(out.message).toBe('Test');
  });

  it('usa status del error cuando no hay statusCode', () => {
    const err = new Error('Test');
    err.status = 418;
    const out = formatError(err);
    expect(out.status).toBe(418);
  });

  it('usa code del error', () => {
    const err = new Error('Bad');
    err.code = 'CUSTOM_CODE';
    const out = formatError(err);
    expect(out.code).toBe('CUSTOM_CODE');
  });

  it('normaliza code a MAYÚSCULAS y reemplaza espacios', () => {
    const err = new Error('x');
    err.code = 'some code';
    const out = formatError(err);
    expect(out.code).toBe('SOME_CODE');
  });

  it('usa status por defecto 500 cuando no hay statusCode ni status', () => {
    const out = formatError(new Error('Unknown'));
    expect(out.status).toBe(500);
  });

  it('usa mensaje por defecto cuando error sin message', () => {
    const out = formatError({});
    expect(out.message).toBe('An unexpected error occurred');
  });
});

describe('errorHandler', () => {
  it('responde con JSON y status del error', () => {
    const err = new Error('Validation failed');
    err.statusCode = 400;
    err.code = 'VALIDATION_ERROR';
    const req = {};
    const res = {
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(data) {
        this.body = data;
        return this;
      },
    };
    const next = jest.fn();
    errorHandler(err, req, res, next);
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({
      error: {
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        status: 400,
      },
    });
  });
});
