require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { fetchFootballMatches } = require('./footballData');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/football/status', (req, res) => {
  res.json({
    provider: 'Footballdata.io',
    configured: Boolean(process.env.FOOTBALLDATA_API_KEY),
    leagueConfigured: Boolean(process.env.FOOTBALLDATA_LEAGUE_ID),
  });
});

app.post('/api/football/sync', async (req, res) => {
  try {
    const matches = await fetchFootballMatches(
      process.env.FOOTBALLDATA_API_KEY,
      process.env.FOOTBALLDATA_LEAGUE_ID,
    );
    res.json({ matches, count: matches.length });
  } catch (error) {
    console.error(`Échec de synchronisation Footballdata.io (${error.code || 'unknown'}): ${error.message}`);
    res.status(error.statusCode || 500).json({
      error: {
        code: error.code || 'sync_failed',
        message: error.message || 'La synchronisation des matchs a échoué.',
      },
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port  http://localhost:${PORT}`));