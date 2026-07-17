// src/app.js
const express = require('express');
require('./models/db');
const urlRouter = require('./routes/url');

const app = express();
app.use(express.json());
app.use('/', urlRouter);

// Global error handler (optional)
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 URL shortener listening on ${PORT}`));
