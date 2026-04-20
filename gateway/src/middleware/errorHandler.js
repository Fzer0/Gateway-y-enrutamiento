// Manejador de errores centralizado para el API Gateway
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  console.error(`[ERROR] ${status} — ${err.message}`);

  res.status(status).json({
    error: {
      status,
      message: err.message || 'Error interno del servidor',
      path: req.url,
    },
  });
};

module.exports = errorHandler;
