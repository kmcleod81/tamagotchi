const path = require('path');
const express = require('express');
const db = require('./models');
const routes = require('./routes');

const app = express();

const PORT = process.env.PORT || 8080;

if (!process.env.ACCESS_TOKEN_SECRET) {
  throw new Error('Set ACCESS_TOKEN_SECRET before starting the app. See .env.example.');
}

app.disable('x-powered-by');
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', async (req, res, next) => {
  await db.prepare();
  req.body = req.body || {};
  next();
});

app.use('/', routes);

// Log the real problem, but don't show its details to visitors.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  return res.status(status).json({ msg: 'Something went wrong: please try again.', status });
});

// Vercel starts the app through api/index.js instead.
if (require.main === module) {
  db.prepare().then(() => {
    app.listen(PORT, () => {
      console.log(`App listening on PORT ${PORT}`);
    });
  });
}

module.exports = app;
