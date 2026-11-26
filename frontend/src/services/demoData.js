export const USERS = [
  { id: 1, name: 'Ama Mensah', email: 'ama.mensah@email.com', joined: '24 nov. 2026', role: 'Supporter', status: 'Actif', initials: 'AM', color: 'peach' },
  { id: 2, name: 'Koffi Agbodjan', email: 'koffi.agbodjan@email.com', joined: '22 nov. 2026', role: 'Admin', status: 'Actif', initials: 'KA', color: 'blue' },
  { id: 3, name: 'Nadia Lawson', email: 'nadia.lawson@email.com', joined: '20 nov. 2026', role: 'Supporter', status: 'Actif', initials: 'NL', color: 'purple' },
  { id: 4, name: 'Yao Kouassi', email: 'yao.kouassi@email.com', joined: '18 nov. 2026', role: 'Supporter', status: 'Bloqué', initials: 'YK', color: 'green' },
  { id: 5, name: 'Afi Tchalla', email: 'afi.tchalla@email.com', joined: '16 nov. 2026', role: 'Supporter', status: 'Actif', initials: 'AT', color: 'orange' },
]

export const MATCHES = [
  { id: 1, home: 'AS Togo-Port', away: 'ASKO Kara', date: '26 nov. 2026 · 16:00', competition: 'D1 Lonato', score: '2 – 1', status: 'Terminé' },
  { id: 2, home: 'Gomido FC', away: 'AC Barracuda', date: '26 nov. 2026 · 18:00', competition: 'D1 Lonato', score: '1 – 1', status: 'En cours' },
  { id: 3, home: 'Dyto FC', away: 'Unisport FC', date: '27 nov. 2026 · 15:00', competition: 'D1 Lonato', score: '–', status: 'À venir' },
  { id: 4, home: 'Entente II', away: 'AS OTR', date: '28 nov. 2026 · 16:00', competition: 'D1 Lonato', score: '–', status: 'À venir' },
  { id: 5, home: 'ASKO Kara', away: 'Gomido FC', date: '30 nov. 2026 · 15:30', competition: 'Coupe du Togo', score: '–', status: 'Reporté' },
]

export const TEAMS = [
  { id: 1, name: 'ASKO Kara', city: 'Kara', followers: '12 480', competition: 'D1 Lonato', color: '#d9f0e2', mark: 'A' },
  { id: 2, name: 'AS Togo-Port', city: 'Lomé', followers: '9 320', competition: 'D1 Lonato', color: '#e5e9fb', mark: 'T' },
  { id: 3, name: 'Gomido FC', city: 'Kpalimé', followers: '7 860', competition: 'D1 Lonato', color: '#fce8d9', mark: 'G' },
  { id: 4, name: 'AC Barracuda', city: 'Lomé', followers: '6 240', competition: 'D1 Lonato', color: '#fae5e8', mark: 'B' },
  { id: 5, name: 'Dyto FC', city: 'Lomé', followers: '5 910', competition: 'D1 Lonato', color: '#e8e2fa', mark: 'D' },
]

export const COMPETITIONS = [
  { id: 1, name: 'D1 Lonato', country: 'Togo', season: '2026–2027', teams: 16, status: 'En cours' },
  { id: 2, name: 'Coupe du Togo', country: 'Togo', season: '2026–2027', teams: 24, status: 'En cours' },
  { id: 3, name: 'Ligue des champions CAF', country: 'Afrique', season: '2026–2027', teams: 32, status: 'En cours' },
]

export const ARTICLES = [
  { id: 1, title: 'ASKO Kara confirme son statut de leader', source: 'Togo Foot', url: 'https://togofoot.tg/asko-kara', date: 'Aujourd’hui', status: 'Publié' },
  { id: 2, title: 'Un derby de Lomé très attendu ce week-end', source: 'L’Equipe 228', url: 'https://lequipe228.tg/derby-lome', date: 'Hier', status: 'Publié' },
  { id: 3, title: 'La préparation des Éperviers a commencé', source: 'Fédération Togolaise', url: 'https://ftf.tg/eperviers', date: '22 nov. 2026', status: 'Brouillon' },
]

export const IMPORTS = [
  { id: 1, date: 'Aujourd’hui, 10:42', type: 'Résultats & calendriers', status: 'Succès', details: '12 matchs actualisés' },
  { id: 2, date: 'Aujourd’hui, 08:15', type: 'Résultats & calendriers', status: 'Succès', details: '8 matchs actualisés' },
  { id: 3, date: 'Hier, 22:30', type: 'Résultats & calendriers', status: 'Échec', details: 'Délai de réponse dépassé' },
  { id: 4, date: 'Hier, 18:00', type: 'Résultats & calendriers', status: 'Succès', details: '16 matchs actualisés' },
]

export const NAVIGATION = [
  { id: 'dashboard', label: 'Vue d’ensemble', icon: 'grid' },
  { id: 'users', label: 'Utilisateurs', icon: 'users', count: '2.4k' },
  { id: 'matches', label: 'Matchs', icon: 'ball' },
  { id: 'teams', label: 'Équipes', icon: 'shield' },
  { id: 'competitions', label: 'Compétitions', icon: 'trophy' },
  { id: 'articles', label: 'Articles', icon: 'file' },
  { id: 'imports', label: 'Récupérations', icon: 'refresh' },
]
