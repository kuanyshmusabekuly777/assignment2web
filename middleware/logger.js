// Logs every request after the response is sent: "GET /api/profiles 200"
function logger(req, res, next) {
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`);
  });
  next();
}

module.exports = logger;
