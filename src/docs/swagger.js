/**
 * Configuración de Swagger/OpenAPI para la API.
 */
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Year Progress API',
      version: '1.0.0',
      description: 'API REST que calcula y proporciona información sobre el progreso del año actual.',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Desarrollo' },
      { url: '/', description: 'Relativo (producción)' },
    ],
    paths: {
      '/api/year-progress': {
        get: {
          summary: 'Obtener progreso del año',
          description: 'Retorna el porcentaje del año transcurrido, días transcurridos, días restantes y fecha actual. Considera años bisiestos.',
          operationId: 'getYearProgress',
          tags: ['Year Progress'],
          responses: {
            200: {
              description: 'Progreso del año calculado correctamente',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/YearProgressResponse' },
                  example: {
                    percentage: 10.38,
                    elapsedDays: 38,
                    remainingDays: 328,
                    currentDate: '2024-02-07T12:00:00.000Z',
                    year: 2024,
                  },
                },
              },
            },
            500: {
              description: 'Error interno del servidor',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ErrorResponse' },
                },
              },
            },
          },
        },
      },
      '/api/health': {
        get: {
          summary: 'Health check',
          description: 'Verifica que la API está en funcionamiento. Retorna status 200 con mensaje de confirmación.',
          operationId: 'getHealth',
          tags: ['Health'],
          responses: {
            200: {
              description: 'API en funcionamiento',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/HealthResponse' },
                  example: {
                    status: 'ok',
                    message: 'API is running',
                    timestamp: '2024-02-07T12:00:00.000Z',
                  },
                },
              },
            },
          },
        },
      },
    },
    components: {
      schemas: {
        YearProgressResponse: {
          type: 'object',
          required: ['percentage', 'elapsedDays', 'remainingDays', 'currentDate', 'year'],
          properties: {
            percentage: { type: 'number', description: 'Porcentaje del año transcurrido (2 decimales)', example: 10.38 },
            elapsedDays: { type: 'integer', description: 'Días transcurridos desde el 1 de enero', example: 38 },
            remainingDays: { type: 'integer', description: 'Días que faltan para finalizar el año', example: 328 },
            currentDate: { type: 'string', format: 'date-time', description: 'Fecha actual en formato ISO', example: '2024-02-07T12:00:00.000Z' },
            year: { type: 'integer', description: 'Año actual', example: 2024 },
          },
        },
        HealthResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'ok' },
            message: { type: 'string', example: 'API is running' },
            timestamp: { type: 'string', format: 'date-time' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                message: { type: 'string' },
                code: { type: 'string' },
                status: { type: 'integer' },
              },
            },
          },
        },
      },
    },
  },
  apis: [],
};

const spec = swaggerJsdoc(options);

function setupSwagger(app, basePath = '/api-docs') {
  app.use(basePath, swaggerUi.serve, swaggerUi.setup(spec, { explorer: true }));
  return spec;
}

module.exports = { setupSwagger, spec };
