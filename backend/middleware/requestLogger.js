/**
 * Request Logger Middleware
 * Logs incoming requests with timestamp and details
 */

function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;

  // Log request start
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);

  // Capture response time
  const startTime = Date.now();

  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const statusCode = res.statusCode;
    console.log(`[${timestamp}] ${method} ${url} - ${statusCode} - ${duration}ms`);
  });

  next();
}

module.exports = requestLogger;
