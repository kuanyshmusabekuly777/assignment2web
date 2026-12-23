const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());

app.use('/api/profiles', profileRoutes);

// No route matched: 404
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Centralized error handler. Express recognizes it by its four arguments.
app.use((err, req, res, next) => {
  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ error: 'Internal server error' });
  }

  const body = { error: err.message };
  if (err.details) body.details = err.details;
  res.status(status).json(body);
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server is running on http://localhost:${PORT}`);
});
