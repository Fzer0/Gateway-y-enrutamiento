const express = require('express');
const cors = require('cors');
const { setupProxies } = require('./routes/proxy');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Middleware de logging aplicado a todas las rutas
app.use(logger);

// Registro de proxies dinámicos hacia los microservicios
setupProxies(app);

// Manejador de errores centralizado (debe ir al final)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`\n✅ API Gateway corriendo en http://localhost:${PORT}`);
  console.log('   Rutas disponibles:');
  console.log('   → /api/usuarios  → http://localhost:3001');
  console.log('   → /api/productos → http://localhost:3002');
  console.log('   → /api/ordenes   → http://localhost:3003\n');
});
