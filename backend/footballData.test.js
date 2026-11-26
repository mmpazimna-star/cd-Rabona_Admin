const test = require('node:test');
const assert = require('node:assert/strict');
const { createDateRange, normalizeMatches } = require('./footballData');

test('normalizes Togo match data and ignores other countries', () => {
  const matches = normalizeMatches({
    success: true,
    data: [
      {
        match_id: 456,
        match_date: '2026-11-26T16:00:00Z',
        status: 'complete',
        league: { name: 'D1 Lonato', country: 'Togo' },
        home_team: { team_name: 'ASKO Kara' },
        away_team: { team_name: 'AS Togo-Port' },
        score: { home: 2, away: 1 },
      },
      {
        match_id: 789,
        league: { name: 'Premier League', country: 'England' },
        home_team: { team_name: 'Arsenal' },
        away_team: { team_name: 'Chelsea' },
      },
    ],
  });

  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0], {
    id: '456',
    home: 'ASKO Kara',
    away: 'AS Togo-Port',
    date: '26 nov. 2026 · 16:00',
    competition: 'D1 Lonato',
    score: '2 – 1',
    status: 'Terminé',
    country: 'Togo',
  });
});

test('accepts fixture envelope and leaves an unknown score empty', () => {
  const [match] = normalizeMatches({
    data: {
      matches: [{
        match_id: 17,
        match_date: '2026-11-27',
        status: 'scheduled',
        league: { competition_name: 'D1 Lonato', country: 'Togo' },
        home_team: { team_name: 'Gomido FC' },
        away_team: { team_name: 'Dyto FC' },
        score: { home: null, away: null },
      }],
    },
  });

  assert.equal(match.score, '–');
  assert.equal(match.status, 'À venir');
});

test('rejects a non-list data shape instead of reporting an empty success', () => {
  assert.throws(
    () => normalizeMatches({ success: true, data: { unexpected: [] } }),
    /format de matchs inattendu/,
  );
});

test('creates the documented recent-and-upcoming date window', () => {
  assert.deepEqual(createDateRange(new Date('2026-11-26T12:00:00Z')), {
    from: '2026-11-19',
    to: '2026-12-10',
  });
});
