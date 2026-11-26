const API_BASE_URL = 'https://footballdata.io/api/v1';

function extractMatches(payload) {
  const data = payload?.data;
  const matches = Array.isArray(data)
    ? data
    : Array.isArray(data?.matches)
      ? data.matches
      : Array.isArray(data?.fixtures)
        ? data.fixtures
        : null;

  if (!matches) {
    throw new Error('Le fournisseur a renvoyé un format de matchs inattendu.');
  }

  return matches;
}

function formatMatchDate(match) {
  const timestamp = Number(match.date_unix);
  const dateValue = Number.isFinite(timestamp) && timestamp > 0
    ? new Date(timestamp * 1000)
    : new Date(match.match_date || match.date || match.fixture_date);

  if (Number.isNaN(dateValue.getTime())) {
    return 'Date inconnue';
  }

  const date = new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dateValue);
  const hasTime = Boolean(match.date_unix || /T\d{2}:\d{2}/.test(match.match_date || match.date || ''));

  if (!hasTime) {
    return date;
  }

  const time = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(dateValue);

  return `${date} · ${time}`;
}

function formatMatchStatus(status) {
  const value = String(status || '').toLowerCase().replace(/[\s-]+/g, '_');

  if (['complete', 'completed', 'finished', 'ft', 'full_time', 'terminé'].includes(value)) {
    return 'Terminé';
  }
  if (['live', 'in_progress', '1h', '2h', 'ht', 'half_time', 'extra_time', 'penalty'].includes(value)) {
    return 'En cours';
  }
  if (['postponed', 'delayed', 'reporté'].includes(value)) {
    return 'Reporté';
  }
  if (['cancelled', 'canceled', 'abandoned', 'annulé'].includes(value)) {
    return 'Annulé';
  }

  return 'À venir';
}

function formatScore(score, match) {
  const home = score?.home ?? match.home_score;
  const away = score?.away ?? match.away_score;

  return home === null || home === undefined || away === null || away === undefined
    ? '–'
    : `${home} – ${away}`;
}

function normalizeMatch(match) {
  const id = match.match_id ?? match.id;
  const home = match.home_team?.team_name ?? match.home?.name ?? match.home_team_name;
  const away = match.away_team?.team_name ?? match.away?.name ?? match.away_team_name;

  if (id === null || id === undefined || !home || !away) {
    return null;
  }

  return {
    id: String(id),
    home,
    away,
    date: formatMatchDate(match),
    competition: match.league?.competition_name
      ?? match.league?.name
      ?? match.competition?.name
      ?? 'Compétition inconnue',
    score: formatScore(match.score, match),
    status: formatMatchStatus(match.status_localized || match.status),
    country: match.league?.country ?? match.country ?? '',
  };
}

function normalizeMatches(payload, country = 'Togo') {
  const sourceMatches = extractMatches(payload);
  const normalized = sourceMatches.map(normalizeMatch).filter(Boolean);

  if (sourceMatches.length > 0 && normalized.length === 0) {
    throw new Error('Le fournisseur a renvoyé des matchs sans identifiant ou noms d’équipes.');
  }

  const normalizedCountry = country.trim().toLocaleLowerCase('fr');
  return normalized.filter((match) => match.country.trim().toLocaleLowerCase('fr') === normalizedCountry);
}

function createDateRange(now = new Date()) {
  const from = new Date(now);
  from.setUTCDate(from.getUTCDate() - 7);
  const to = new Date(now);
  to.setUTCDate(to.getUTCDate() + 14);

  return {
    from: from.toISOString().slice(0, 10),
    to: to.toISOString().slice(0, 10),
  };
}

async function fetchFootballMatches(apiKey, leagueId) {
  if (!apiKey) {
    const error = new Error('Clé API Footballdata.io manquante. Configurez FOOTBALLDATA_API_KEY dans backend/.env.');
    error.statusCode = 503;
    error.code = 'api_key_missing';
    throw error;
  }

  const params = new URLSearchParams({ ...createDateRange(), limit: '100' });
  if (leagueId) {
    params.set('league_id', leagueId);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`${API_BASE_URL}/matches?${params}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok || payload?.success === false) {
      const error = new Error(payload?.error?.message || `Footballdata.io a répondu avec le statut ${response.status}.`);
      error.statusCode = response.status === 401 || response.status === 403 ? 502 : response.status;
      error.code = payload?.error?.code || 'provider_error';
      throw error;
    }

    return normalizeMatches(payload);
  } catch (error) {
    if (error.name === 'AbortError') {
      const timeoutError = new Error('La requête vers Footballdata.io a dépassé le délai de 15 secondes.');
      timeoutError.statusCode = 504;
      timeoutError.code = 'provider_timeout';
      throw timeoutError;
    }
    if (error.statusCode) {
      throw error;
    }

    const networkError = new Error('Impossible de joindre Footballdata.io. Vérifiez la connexion du serveur.');
    networkError.statusCode = 502;
    networkError.code = 'provider_unavailable';
    throw networkError;
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = { createDateRange, fetchFootballMatches, normalizeMatches };
