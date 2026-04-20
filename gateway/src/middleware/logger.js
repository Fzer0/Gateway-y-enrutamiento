// Middleware que registra cada solicitud entrante con timestamp, método y URL
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const { method, url } = req;
  console.log(`[${timestamp}] ${method.padEnd(6)} ${url}`);
  next();
};

module.exports = logger;
