/**
 * Punto de entrada del servidor.
 */
const app = require('./src/app');
const config = require('./src/config');

const server = app.listen(config.port, () => {
  console.log(`Server running on port ${config.port} (${config.env})`);
});

module.exports = server;
