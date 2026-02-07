/**
 * Tests del middleware de validación (Joi)
 */
const Joi = require('joi');
const { validate } = require('../../src/middlewares/validate');

describe('validate middleware', () => {
  it('pasa cuando query es válido', () => {
    const schema = { query: Joi.object({ page: Joi.number().integer().min(1) }) };
    const middleware = validate(schema);
    const req = { query: { page: 1 }, body: {}, params: {} };
    const res = {};
    const next = jest.fn();
    middleware(req, res, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('llama next con error de validación cuando query es inválido', () => {
    const schema = { query: Joi.object({ page: Joi.number().integer().min(1).required() }) };
    const middleware = validate(schema);
    const req = { query: { page: 'abc' }, body: {}, params: {} };
    const res = {};
    const next = jest.fn();
    middleware(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
    const err = next.mock.calls[0][0];
    expect(err.statusCode).toBe(400);
    expect(err.code).toBe('VALIDATION_ERROR');
  });

  it('valida body cuando se define schema body', () => {
    const schema = { body: Joi.object({ name: Joi.string().required() }) };
    const middleware = validate(schema);
    const req = { query: {}, body: { name: 'test' }, params: {} };
    const next = jest.fn();
    middleware(req, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('rechaza body inválido', () => {
    const schema = { body: Joi.object({ name: Joi.string().required() }) };
    const middleware = validate(schema);
    const req = { query: {}, body: { name: 123 }, params: {} };
    const next = jest.fn();
    middleware(req, {}, next);
    const err = next.mock.calls[0][0];
    expect(err.code).toBe('VALIDATION_ERROR');
  });
});
