const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const { googleFormConfigured } = require('./lib/googleForm');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.LISTEN_HOST || '0.0.0.0';

app.get('/healthz', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    ok: true,
    service: 'findmycoach',
    googleFormConfigured: googleFormConfigured(),
    time: new Date().toISOString()
  });
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const pageRoutes = require('./routes/pages');
app.use('/', pageRoutes());

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page Not Found | Find My Coach',
    activePage: ''
  });
});

app.listen(PORT, HOST, () => {
  const hostLabel = HOST === '0.0.0.0' ? '127.0.0.1' : HOST;
  console.log(`Find My Coach listening on http://${hostLabel}:${PORT}`);
  if (!googleFormConfigured()) {
    console.warn('[config] GOOGLE_FORM_URL is not set — waitlist buttons fall back to #early-access.');
  }
});
