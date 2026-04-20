const { createProxyMiddleware } = require('http-proxy-middleware');

// Tabla de enrutamiento: ruta del gateway → microservicio destino
const proxyRoutes = [
  {
    name: 'usuarios',
    context: '/api/usuarios',
    target: 'http://localhost:3001',
    pathRewrite: { '^/api/usuarios': '/usuarios' },
  },
  {
    name: 'productos',
    context: '/api/productos',
    target: 'http://localhost:3002',
    pathRewrite: { '^/api/productos': '/productos' },
  },
  {
    name: 'ordenes',
    context: '/api/ordenes',
    target: 'http://localhost:3003',
    pathRewrite: { '^/api/ordenes': '/ordenes' },
  },
];

/**
 * Registra dinámicamente un proxy por cada microservicio definido en proxyRoutes.
 * Ante un error de conexión devuelve HTTP 502 en lugar de crashear el proceso.
 */
const setupProxies = (app) => {
  proxyRoutes.forEach(({ name, context, target, pathRewrite }) => {
    app.use(
      context,
      createProxyMiddleware({
        target,
        changeOrigin: true,
        pathRewrite,
        onError: (err, req, res) => {
          console.error(`[PROXY ERROR] Servicio "${name}" no disponible: ${err.message}`);
          res.status(502).json({
            error: `Servicio "${name}" no disponible. Verifique que esté corriendo en ${target}.`,
          });
        },
      })
    );

    console.log(`[GATEWAY] Proxy registrado: ${context} → ${target}`);
  });
};

module.exports = { setupProxies };
