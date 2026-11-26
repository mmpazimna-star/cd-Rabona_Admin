import { useMemo, useState } from 'react'
import { Badge } from '../components/Badge.jsx'
import { Brand } from '../components/Brand.jsx'
import { Icon } from '../components/Icon.jsx'
import { useToast } from '../hooks/useToast.js'
import { ARTICLES, COMPETITIONS, IMPORTS, MATCHES, TEAMS, USERS, NAVIGATION } from '../services/demoData.js'
import '../styles/App.css'

function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem('rabona-admin-session') === 'active')
  const [page, setPage] = useState('dashboard')
  const [dark, setDark] = useState(() => localStorage.getItem('rabona-admin-theme') !== 'light')
  const [users, setUsers] = useState(USERS)
  const [matches, setMatches] = useState(MATCHES)
  const [teams, setTeams] = useState(TEAMS)
  const [competitions, setCompetitions] = useState(COMPETITIONS)
  const [articles, setArticles] = useState(ARTICLES)
  const [imports, setImports] = useState(IMPORTS)
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(null)
  const [alertsOpen, setAlertsOpen] = useState(false)
  const [period, setPeriod] = useState('7 derniers jours')
  const [mobileMenu, setMobileMenu] = useState(false)
  const { toast, notify } = useToast()
  const setTheme = () => {
    const next = !dark
    setDark(next)
    localStorage.setItem('rabona-admin-theme', next ? 'dark' : 'light')
  }
  const enterDemo = (event) => {
    event.preventDefault()
    localStorage.setItem('rabona-admin-session', 'active')
    setLoggedIn(true)
  }
  const signOut = () => {
    localStorage.removeItem('rabona-admin-session')
    setPage('dashboard')
    setQuery('')
    setModal(null)
    setAlertsOpen(false)
    setMobileMenu(false)
    setLoggedIn(false)
  }
  const syncResults = () => {
    const item = { id: Date.now(), date: 'À l’instant', type: 'Résultats & calendriers', status: 'Succès', details: 'Simulation locale — fournisseur non connecté' }
    setImports((previous) => [item, ...previous])
    notify('Simulation de récupération terminée — aucune API configurée')
  }

  const nav = NAVIGATION.find((item) => item.id === page)
  const filteredUsers = useMemo(() => users.filter((item) => `${item.name} ${item.email}`.toLowerCase().includes(query.toLowerCase())), [users, query])
  const filteredMatches = useMemo(() => matches.filter((item) => `${item.home} ${item.away} ${item.competition}`.toLowerCase().includes(query.toLowerCase())), [matches, query])
  const filteredTeams = useMemo(() => teams.filter((item) => `${item.name} ${item.city}`.toLowerCase().includes(query.toLowerCase())), [teams, query])
  const filteredCompetitions = useMemo(() => competitions.filter((item) => `${item.name} ${item.country}`.toLowerCase().includes(query.toLowerCase())), [competitions, query])
  const filteredArticles = useMemo(() => articles.filter((item) => `${item.title} ${item.source}`.toLowerCase().includes(query.toLowerCase())), [articles, query])

  if (!loggedIn) {
    return <main className={`login-page ${dark ? 'theme-dark' : 'theme-light'}`}>
      <div className="login-decoration"><div className="login-ball"><Icon name="ball" size={40} /></div><span>LE FOOT, AU CŒUR DU JEU.</span></div>
      <section className="login-card">
        <Brand className="brand-login" />
        <p className="eyebrow">ESPACE ADMINISTRATION</p>
        <h1>Content de vous revoir.</h1>
        <p className="login-copy">Connectez-vous pour gérer votre plateforme football.</p>
        <form onSubmit={enterDemo}>
          <label htmlFor="email">Adresse e-mail</label>
          <input id="email" type="email" placeholder="admin@rabona.tg" required />
          <label htmlFor="password">Mot de passe</label>
          <input id="password" type="password" placeholder="••••••••••••" required minLength="4" />
          <div className="login-options"><label className="check-label"><input type="checkbox" /> Se souvenir de moi</label><a href="#support" onClick={(event) => { event.preventDefault(); notify('Contactez votre administrateur système') }}>Mot de passe oublié ?</a></div>
          <button className="button button-primary login-submit" type="submit">Se connecter <span>→</span></button>
        </form>
        <div className="demo-note"><span className="status-dot dot-green" /> veuillez utiliser vos identifiants </div>
        <button className="demo-access" onClick={() => { localStorage.setItem('rabona-admin-session', 'active'); setLoggedIn(true) }}>Accéder à la démo administrateur</button>
        <p className="login-footer">© 2026 RABONA · Football togolais, autrement.</p>
      </section>
      {toast && <div className="toast">{toast}</div>}
    </main>
  }

  return <div className={`admin-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
    <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
      <Brand />
      <div className="workspace-label">ESPACE ADMIN</div>
      <div className="side-nav">
        <p className="nav-caption">MENU PRINCIPAL</p>
        {NAVIGATION.slice(0, 6).map((item) => <button key={item.id} className={`nav-item ${page === item.id ? 'nav-active' : ''}`} onClick={() => { setPage(item.id); setQuery(''); setMobileMenu(false) }}><Icon name={item.icon} /><span>{item.label}</span>{item.count && <span className="nav-count">{item.count}</span>}</button>)}
        <p className="nav-caption nav-caption-tools">SYSTÈME</p>
        {NAVIGATION.slice(6).map((item) => <button key={item.id} className={`nav-item ${page === item.id ? 'nav-active' : ''}`} onClick={() => { setPage(item.id); setQuery(''); setMobileMenu(false) }}><Icon name={item.icon} /><span>{item.label}</span></button>)}
      </div>
      <div className="sidebar-bottom">
        <div className="provider-card"><span className="provider-icon"><Icon name="refresh" size={16} /></span><div><strong>Football Data</strong><small><i className="status-dot dot-amber" /> Mode démo</small></div><span className="provider-pulse provider-pulse-demo" /></div>
        <button className="nav-item signout" onClick={signOut}><Icon name="logout" /><span>Déconnexion</span></button>
        <div className="admin-profile"><div className="avatar avatar-admin">KA</div><div className="profile-info"><strong>Koffi Agbodjan</strong><small>Administrateur</small></div><button className="icon-button profile-more" aria-label="Plus d’options" onClick={signOut}><Icon name="more" /></button></div>
      </div>
    </aside>
    {mobileMenu && <button className="sidebar-scrim" aria-label="Fermer le menu" onClick={() => setMobileMenu(false)} />}
    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Ouvrir le menu"><span className="hamburger" /></button><div className="breadcrumb">RABONA <span>/</span> <strong>{nav?.label}</strong></div></div>
        <div className="topbar-actions">
          <label className="global-search"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher..." /><kbd>⌘ K</kbd></label>
          <span className="demo-banner">MODE DÉMONSTRATION</span>
          <button className="icon-button theme-toggle" aria-label={dark ? 'Activer le thème clair' : 'Activer le thème sombre'} onClick={setTheme}><Icon name={dark ? 'sun' : 'moon'} size={18} /></button>
          <div className="alert-wrap"><button className={`icon-button alert-button ${alertsOpen ? 'icon-button-active' : ''}`} aria-label="Ouvrir les alertes" onClick={() => setAlertsOpen(!alertsOpen)}><Icon name="bell" size={18} /><i /></button>
            {alertsOpen && <div className="alerts-popover"><div className="popover-heading"><strong>Notifications</strong><span>2 nouvelles</span></div><div className="alert-entry"><span className="alert-symbol alert-warning">!</span><p><strong>Échec de récupération</strong><small>Le fournisseur n’a pas répondu · Hier, 22:30</small></p></div><div className="alert-entry"><span className="alert-symbol alert-info"><Icon name="ball" size={14} /></span><p><strong>Match en cours</strong><small>Gomido FC – AC Barracuda · 1–1</small></p></div><button className="popover-link" onClick={() => { setPage('imports'); setAlertsOpen(false) }}>Voir l’historique <span>→</span></button></div>}
          </div>
          <div className="topbar-divider" />
          <button className="logout-top-button" onClick={signOut}><Icon name="logout" size={15} /><span>Déconnexion</span></button>
          <div className="avatar avatar-admin top-avatar">KA</div>
        </div>
      </header>
      <div className="page-content">
        {page === 'dashboard' && <Dashboard period={period} setPeriod={setPeriod} imports={imports} matches={matches} teams={teams} users={users} onNavigate={setPage} onSync={syncResults} />}
        {page === 'users' && <UsersPage users={filteredUsers} setUsers={setUsers} setModal={setModal} query={query} onNotify={notify} />}
        {page === 'matches' && <MatchesPage matches={filteredMatches} setModal={setModal} onNotify={notify} />}
        {page === 'teams' && <TeamsPage teams={filteredTeams} setTeams={setTeams} setModal={setModal} onNotify={notify} />}
        {page === 'competitions' && <CompetitionsPage competitions={filteredCompetitions} setCompetitions={setCompetitions} setModal={setModal} onNotify={notify} />}
        {page === 'articles' && <ArticlesPage articles={filteredArticles} setArticles={setArticles} setModal={setModal} onNotify={notify} />}
        {page === 'imports' && <ImportsPage imports={imports} onSync={syncResults} />}
      </div>
      <footer className="app-footer"><span>RABONA Admin <span className="footer-version">v1.0</span></span><span>Football togolais, autrement <span className="footer-heart">♥</span></span></footer>
    </main>
    {modal && <EntityModal modal={modal} close={() => setModal(null)} save={(value) => {
      if (modal.type === 'match') setMatches((previous) => modal.item
        ? previous.map((item) => item.id === modal.item.id ? { ...item, ...value, manualOverride: true } : item)
        : [{ ...value, id: Date.now(), manualOverride: true }, ...previous])
      if (modal.type === 'user') {
        const initials = value.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
        const user = { ...value, initials }
        setUsers((previous) => modal.item
          ? previous.map((item) => item.id === modal.item.id ? { ...item, ...user } : item)
          : [{ ...user, id: Date.now(), joined: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }), color: 'blue' }, ...previous])
      }
      if (modal.type === 'team') setTeams((previous) => modal.item ? previous.map((item) => item.id === modal.item.id ? { ...item, ...value } : item) : [...previous, { ...value, id: Date.now(), followers: '0', color: '#d9f0e2', mark: value.name?.[0] || 'N' }])
      if (modal.type === 'competition') setCompetitions((previous) => modal.item ? previous.map((item) => item.id === modal.item.id ? { ...item, ...value } : item) : [...previous, { ...value, id: Date.now(), teams: Number(value.teams) || 0 }])
      if (modal.type === 'article') setArticles((previous) => modal.item ? previous.map((item) => item.id === modal.item.id ? { ...item, ...value } : item) : [{ ...value, id: Date.now(), date: 'À l’instant' }, ...previous])
      setModal(null)
      notify('Modifications enregistrées')
    }} />}
    {toast && <div className="toast"><span className="toast-check">✓</span>{toast}</div>}
  </div>
}

function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-description">{description}</p></div>{action}</div>
}

function Dashboard({ period, setPeriod, imports, matches, teams, users, onNavigate, onSync }) {
  const [teamPeriod, setTeamPeriod] = useState('30 derniers jours')
  const latest = imports[0]
  return <>
    <PageHeading eyebrow="DÉMONSTRATION · JEUDI 26 NOVEMBRE 2026" title="Vue d’ensemble" description="Voici ce qui se passe sur RABONA aujourd’hui." action={<button className="button button-secondary" onClick={() => onNavigate('matches')}><Icon name="ball" size={16} /> Gérer les matchs</button>} />
    <section className="stats-grid">
      <StatCard title="Utilisateurs inscrits" value="24 892" change="+12,8%" icon="users" tone="green" foot="vs. mois dernier" />
      <StatCard title="Matchs cette saison" value="1 284" change="+8,2%" icon="ball" tone="yellow" foot="vs. saison passée" />
      <StatCard title="Vues des compétitions" value="86,4k" change="+18,4%" icon="eye" tone="blue" foot="ce mois-ci" />
      <StatCard title="Équipes suivies" value="18 320" change="+5,7%" icon="shield" tone="purple" foot="vs. mois dernier" />
    </section>
    <section className="dashboard-grid">
      <div className="panel analytics-panel">
        <div className="panel-heading"><div><h2>Activité de la plateforme</h2><p>Consultations des compétitions</p></div><select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Période d’activité"><option>7 derniers jours</option><option>30 derniers jours</option><option>Cette saison</option></select></div>
        <div className="chart-summary"><strong>12 486</strong><span className="trend-label"><Icon name="arrow" size={13} /> 18,4%</span><small>consultations cette semaine</small></div>
        <ActivityChart />
        <div className="chart-legend"><span><i className="legend-dot legend-current" />Cette période</span><span><i className="legend-dot legend-previous" />Période précédente</span></div>
      </div>
      <div className="panel sync-panel">
        <div className="panel-heading"><div><h2>Récupération des scores</h2><p>État du fournisseur de données</p></div><span className="live-indicator"><i className="status-dot dot-amber" />Mode démo</span></div>
        <div className="sync-status"><div className="sync-icon"><Icon name="refresh" size={21} /></div><div><strong>Dernière récupération</strong><p>Aujourd’hui à 10:42</p></div></div>
        <div className="sync-details"><span><span>Statut</span><Badge>Succès</Badge></span><span><span>Matchs mis à jour</span><strong>12 matchs</strong></span><span><span>Prochaine récupération</span><strong>Dans 18 min</strong></span></div>
        {latest?.status === 'Échec' && <div className="sync-warning"><span>!</span>La dernière tentative a échoué. Vérifiez l’historique.</div>}
        <button className="button button-primary sync-button" onClick={onSync}><Icon name="refresh" size={16} /> Lancer une récupération</button>
        <button className="text-button sync-history" onClick={() => onNavigate('imports')}>Consulter l’historique <span>→</span></button>
      </div>
    </section>
    <section className="dashboard-grid lower-grid">
      <div className="panel table-panel">
        <div className="panel-heading"><div><h2>Matchs récents</h2><p>Suivi des rencontres</p></div><button className="text-button" onClick={() => onNavigate('matches')}>Tous les matchs <span>→</span></button></div>
        <div className="mini-matches">{matches.slice(0, 4).map((match) => <div className="mini-match" key={match.id}><div className="mini-date">{match.date.split(' · ')[1]}<small>{match.competition}</small></div><div className="match-teams"><span>{match.home}</span><strong>{match.score}</strong><span>{match.away}</span></div><Badge>{match.status}</Badge></div>)}</div>
      </div>
      <div className="panel popular-panel">
        <div className="panel-heading"><div><h2>Équipes les plus suivies</h2><p>Selon les abonnements des supporters</p></div><select className="team-period" value={teamPeriod} onChange={(event) => setTeamPeriod(event.target.value)} aria-label="Période des équipes les plus suivies"><option>7 derniers jours</option><option>30 derniers jours</option><option>Cette saison</option></select></div>
        <div className="popular-list">{teams.slice(0, 4).map((team, index) => <div className="popular-row" key={team.id}><span className="rank">{String(index + 1).padStart(2, '0')}</span><span className="team-mark" style={{ backgroundColor: team.color }}>{team.mark}</span><div className="popular-name"><strong>{team.name}</strong><small>{team.city}</small></div><div className="popular-followers"><strong>{team.followers}</strong><small>supporters</small></div></div>)}</div>
        <button className="text-button popular-link" onClick={() => onNavigate('teams')}>Voir toutes les équipes <span>→</span></button>
      </div>
    </section>
    <section className="panel recent-users"><div className="panel-heading"><div><h2>Derniers inscrits</h2><p>Les supporters récemment arrivés sur RABONA</p></div><button className="text-button" onClick={() => onNavigate('users')}>Tous les utilisateurs <span>→</span></button></div>
      <div className="recent-users-list">{users.slice(0, 4).map((user) => <div className="recent-user" key={user.id}><div className={`avatar avatar-${user.color}`}>{user.initials}</div><div><strong>{user.name}</strong><small>{user.email}</small></div><span className="user-date">{user.joined}</span><Badge>{user.role}</Badge></div>)}</div>
    </section>
  </>
}

function StatCard({ title, value, change, icon, tone, foot }) {
  const iconSvg = icon === 'eye' ? <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></> : null
  return <article className="stat-card"><div className={`stat-icon stat-${tone}`}>{iconSvg ? <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{iconSvg}</svg> : <Icon name={icon} size={19} />}</div><div className="stat-change"><Icon name="arrow" size={12} />{change}</div><p>{title}</p><div className="stat-value">{value}</div><small>{foot}</small></article>
}

function ActivityChart() {
  return <div className="activity-chart"><div className="chart-y-labels"><span>4k</span><span>3k</span><span>2k</span><span>1k</span><span>0</span></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Graphique des consultations sur sept jours"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#18794e" stopOpacity=".18" /><stop offset="100%" stopColor="#18794e" stopOpacity="0" /></linearGradient></defs><path className="chart-gridline" d="M0 10H700M0 50H700M0 90H700M0 130H700M0 170H700" /><path d="M0 133 C30 126 43 114 70 122 S110 139 140 104 S180 110 210 96 S250 111 280 88 S320 96 350 72 S390 89 420 63 S460 74 490 51 S530 71 560 45 S600 59 630 30 S675 39 700 19 V175 H0Z" fill="url(#chartFill)" /><path d="M0 133 C30 126 43 114 70 122 S110 139 140 104 S180 110 210 96 S250 111 280 88 S320 96 350 72 S390 89 420 63 S460 74 490 51 S530 71 560 45 S600 59 630 30 S675 39 700 19" fill="none" stroke="#18794e" strokeWidth="3" vectorEffect="non-scaling-stroke" /><path d="M0 150 C35 143 50 153 85 140 S130 156 165 136 S210 151 245 137 S290 151 325 124 S365 144 400 121 S445 139 480 114 S525 127 560 104 S610 123 650 94 S680 102 700 88" fill="none" stroke="#c6d3ca" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x-labels"><span>Lun.</span><span>Mar.</span><span>Mer.</span><span>Jeu.</span><span>Ven.</span><span>Sam.</span><span>Dim.</span></div></div>
}

function TableToolbar({ count, noun, action }) {
  return <div className="table-toolbar"><span>{count} {noun}</span>{action}</div>
}

function UsersPage({ users, setUsers, setModal, query, onNotify }) {
  const [filter, setFilter] = useState('Tous')
  const list = users.filter((user) => filter === 'Tous' || (filter === 'Administrateurs' ? user.role === 'Admin' : user.status === filter))
  const toggle = (id, field, choices) => setUsers((previous) => previous.map((user) => user.id === id ? { ...user, [field]: choices[(choices.indexOf(user[field]) + 1) % choices.length] } : user))
  const remove = (user) => {
    if (!window.confirm(`Supprimer définitivement le compte de ${user.name} ?`)) return
    setUsers((previous) => previous.filter((item) => item.id !== user.id))
    onNotify('Compte utilisateur supprimé')
  }
  return <>
    <PageHeading eyebrow="GESTION DE LA COMMUNAUTÉ" title="Utilisateurs" description="Gérez les comptes et les accès de votre communauté." action={<div className="user-page-actions"><button className="button button-secondary"><Icon name="users" size={16} /> Exporter la liste</button><button className="button button-primary" onClick={() => setModal({ type: 'user' })}><Icon name="plus" size={16} /> Ajouter un utilisateur</button></div>} />
    <section className="panel management-panel"><div className="toolbar-tabs">{['Tous', 'Actif', 'Bloqué', 'Administrateurs'].map((item) => <button key={item} className={filter === item ? 'toolbar-tab active' : 'toolbar-tab'} onClick={() => setFilter(item)}>{item}{item === 'Tous' && <span>{users.length}</span>}</button>)}</div>
      <TableToolbar count={list.length} noun="utilisateurs" action={<span className="table-hint">Recherche : {query ? `« ${query} »` : 'tous les comptes'}</span>} />
      <div className="table-scroll"><table className="data-table"><thead><tr><th>UTILISATEUR</th><th>DATE D’INSCRIPTION</th><th>RÔLE</th><th>STATUT</th><th className="align-right">ACTIONS</th></tr></thead><tbody>{list.map((user) => <tr key={user.id}><td><div className="table-user"><div className={`avatar avatar-${user.color}`}>{user.initials}</div><div><strong>{user.name}</strong><small>{user.email}</small></div></div></td><td>{user.joined}</td><td><button className={`role-pill ${user.role === 'Admin' ? 'role-admin' : ''}`} onClick={() => { toggle(user.id, 'role', ['Supporter', 'Admin']); onNotify(user.role === 'Admin' ? 'Droits administrateur retirés' : 'Droits administrateur accordés') }}>{user.role}<span>⌄</span></button></td><td><Badge>{user.status}</Badge></td><td className="align-right"><div className="user-actions"><button className="action-button" onClick={() => { toggle(user.id, 'status', ['Actif', 'Bloqué']); onNotify(user.status === 'Actif' ? 'Compte bloqué' : 'Compte réactivé') }}>{user.status === 'Actif' ? 'Bloquer' : 'Débloquer'}</button><button className="icon-button edit-button" aria-label={`Modifier ${user.name}`} onClick={() => setModal({ type: 'user', item: user })}><Icon name="edit" size={16} /></button><button className="icon-button delete-button" aria-label={`Supprimer ${user.name}`} onClick={() => remove(user)}><Icon name="trash" size={16} /></button></div></td></tr>)}</tbody></table></div>
      <div className="table-footer"><span>Affichage de <strong>{list.length}</strong> sur <strong>2 489</strong> utilisateurs</span><div className="pagination"><button disabled>←</button><button className="page-current">1</button><button>2</button><button>3</button><span>…</span><button>249</button><button>→</button></div></div>
    </section>
  </>
}

function getMatchDateTime(value) {
  const [datePart = '', timePart = ''] = value.split('·').map((part) => part.trim())
  let date = ''
  const isoDate = datePart.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  const numericDate = datePart.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  const frenchDate = datePart.match(/^(\d{1,2})\s+([a-zà-ÿ]+)\.?\s+(\d{4})$/i)
  if (isoDate) {
    date = datePart
  } else if (numericDate) {
    date = `${numericDate[3]}-${numericDate[2].padStart(2, '0')}-${numericDate[1].padStart(2, '0')}`
  } else if (frenchDate) {
    const months = { janv: 1, fevr: 2, mars: 3, avr: 4, mai: 5, juin: 6, juil: 7, aout: 8, sept: 9, oct: 10, nov: 11, dec: 12 }
    const month = frenchDate[2].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    if (months[month]) date = `${frenchDate[3]}-${String(months[month]).padStart(2, '0')}-${frenchDate[1].padStart(2, '0')}`
  }
  const time = timePart.match(/([01]\d|2[0-3]):([0-5]\d)/)?.[0] || ''
  return { date, time }
}

function getMatchWinner(match) {
  const score = match.score.match(/^\s*(\d+)\s*[–-]\s*(\d+)\s*$/)
  if (!score || Number(score[1]) === Number(score[2])) return null
  return Number(score[1]) > Number(score[2]) ? match.home : match.away
}

function MatchesPage({ matches, setModal }) {
  const [filter, setFilter] = useState('Tous les matchs')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState({ dateFrom: '', dateTo: '', timeFrom: '', timeTo: '', team: '', teamRole: '' })
  const teams = [...new Set(matches.flatMap((match) => [match.home, match.away]))].sort((a, b) => a.localeCompare(b, 'fr'))
  const activeFilterCount = Object.values(filters).filter(Boolean).length
  const list = matches.filter((match) => {
    if (filter !== 'Tous les matchs' && match.status !== filter) return false
    const { date, time } = getMatchDateTime(match.date)
    if (filters.dateFrom && (!date || date < filters.dateFrom)) return false
    if (filters.dateTo && (!date || date > filters.dateTo)) return false
    if (filters.timeFrom && (!time || time < filters.timeFrom)) return false
    if (filters.timeTo && (!time || time > filters.timeTo)) return false
    if (filters.team) {
      const team = filters.team.toLocaleLowerCase('fr')
      if (filters.teamRole === 'Vainqueur' && getMatchWinner(match)?.toLocaleLowerCase('fr') !== team) return false
      if (filters.teamRole === 'Perdant') {
        const winner = getMatchWinner(match)
        const loser = winner === match.home ? match.away : winner === match.away ? match.home : null
        if (loser?.toLocaleLowerCase('fr') !== team) return false
      }
      if (!filters.teamRole && ![match.home, match.away].some((name) => name.toLocaleLowerCase('fr') === team)) return false
    }
    return true
  })
  const updateFilter = (key, value) => setFilters((previous) => ({ ...previous, [key]: value }))
  const updateTeamFilter = (team) => setFilters((previous) => ({ ...previous, team, teamRole: team ? previous.teamRole : '' }))
  const clearFilters = () => setFilters({ dateFrom: '', dateTo: '', timeFrom: '', timeTo: '', team: '', teamRole: '' })
  return <>
    <PageHeading eyebrow="SAISON 2026–2027" title="Matchs" description="Consultez et corrigez les scores, dates et statuts des rencontres." action={<button className="button button-primary" onClick={() => setModal({ type: 'match' })}><Icon name="plus" size={17} /> Ajouter un match</button>} />
    <section className="panel management-panel"><div className="list-toolbar"><div className="toolbar-tabs">{['Tous les matchs', 'À venir', 'En cours', 'Terminé', 'Reporté', 'Annulé'].map((item) => <button key={item} className={filter === item ? 'toolbar-tab active' : 'toolbar-tab'} onClick={() => setFilter(item)}>{item}</button>)}</div><button className="button button-secondary compact-button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)}><span className="filter-glyph">☷</span> Filtres{activeFilterCount > 0 && <span className="filter-count">{activeFilterCount}</span>}</button></div>
      {filtersOpen && <div className="match-filters" aria-label="Filtres des matchs">
        <label>Date à partir du<input type="date" value={filters.dateFrom} onChange={(event) => updateFilter('dateFrom', event.target.value)} /></label>
        <label>Jusqu’au<input type="date" value={filters.dateTo} min={filters.dateFrom || undefined} onChange={(event) => updateFilter('dateTo', event.target.value)} /></label>
        <label>Heure à partir de<input type="time" value={filters.timeFrom} onChange={(event) => updateFilter('timeFrom', event.target.value)} /></label>
        <label>Jusqu’à<input type="time" value={filters.timeTo} min={filters.timeFrom || undefined} onChange={(event) => updateFilter('timeTo', event.target.value)} /></label>
        <label>Équipe<select value={filters.team} onChange={(event) => updateTeamFilter(event.target.value)}><option value="">Toutes les équipes</option>{teams.map((team) => <option key={team}>{team}</option>)}</select></label>
        <label>Rôle de l’équipe<select value={filters.teamRole} disabled={!filters.team} onChange={(event) => updateFilter('teamRole', event.target.value)}><option value="">Tous les rôles</option><option>Vainqueur</option><option>Perdant</option></select></label>
        <button className="text-button clear-match-filters" onClick={clearFilters} disabled={!activeFilterCount}>Effacer les filtres</button>
      </div>}
      <TableToolbar count={list.length} noun="rencontres" action={<span className="table-hint">Scores du fournisseur modifiables manuellement</span>} />
      <div className="table-scroll"><table className="data-table"><thead><tr><th>RENCONTRE</th><th>COMPÉTITION</th><th>DATE</th><th>SCORE</th><th>STATUT</th><th className="align-right">ACTIONS</th></tr></thead><tbody>{list.map((match) => <tr key={match.id}><td><div className="fixture-cell"><strong>{match.home}</strong><span>vs</span><strong>{match.away}</strong></div></td><td>{match.competition}</td><td>{match.date}</td><td><strong className="score-cell">{match.score}</strong></td><td><Badge>{match.status}</Badge>{match.manualOverride && <small className="manual-mark"> · manuel</small>}</td><td className="align-right"><button className="icon-button edit-button" aria-label="Corriger le match" onClick={() => setModal({ type: 'match', item: match })}><Icon name="edit" size={16} /></button><button className="icon-button row-more" aria-label="Options"><Icon name="more" /></button></td></tr>)}{list.length === 0 && <tr><td colSpan="6"><div className="empty-table">Aucun match ne correspond à ces filtres.</div></td></tr>}</tbody></table></div>
      <div className="table-footer"><span>Affichage de <strong>{list.length}</strong> matchs</span><div className="pagination"><button disabled>←</button><button className="page-current">1</button><button>2</button><button>→</button></div></div>
    </section>
    <div className="info-banner"><span className="info-mark">i</span><p><strong>Priorité aux corrections manuelles.</strong> Un score corrigé ici ne sera pas remplacé par la prochaine récupération automatique.</p></div>
  </>
}

function TeamsPage({ teams, setTeams, setModal, onNotify }) {
  const remove = (team) => { if (window.confirm(`Supprimer ${team.name} ?`)) { setTeams((previous) => previous.filter((item) => item.id !== team.id)); onNotify('Équipe supprimée') } }
  return <>
    <PageHeading eyebrow="CONTENU SPORTIF" title="Équipes" description="Gérez les clubs suivis par les supporters RABONA." action={<button className="button button-primary" onClick={() => setModal({ type: 'team' })}><Icon name="plus" size={17} /> Ajouter une équipe</button>} />
    <section className="panel management-panel"><TableToolbar count={teams.length} noun="équipes" action={<span className="table-hint">Les supporters peuvent suivre leurs clubs favoris</span>} /><div className="table-scroll"><table className="data-table"><thead><tr><th>ÉQUIPE</th><th>VILLE</th><th>COMPÉTITION</th><th>SUPPORTERS</th><th>VISIBILITÉ</th><th className="align-right">ACTIONS</th></tr></thead><tbody>{teams.map((team) => <tr key={team.id}><td><div className="team-table-cell"><span className="team-mark" style={{ backgroundColor: team.color }}>{team.mark}</span><strong>{team.name}</strong></div></td><td>{team.city}</td><td>{team.competition}</td><td><strong>{team.followers}</strong></td><td><Badge>Publié</Badge></td><td className="align-right"><button className="icon-button edit-button" aria-label={`Modifier ${team.name}`} onClick={() => setModal({ type: 'team', item: team })}><Icon name="edit" size={16} /></button><button className="icon-button row-more" aria-label={`Supprimer ${team.name}`} onClick={() => remove(team)}><Icon name="more" /></button></td></tr>)}</tbody></table></div></section>
    <div className="info-banner"><span className="info-mark">i</span><p>Les statistiques d’abonnés sont indicatives dans cette démonstration et seront synchronisées avec MongoDB.</p></div>
  </>
}

function CompetitionsPage({ competitions, setCompetitions, setModal, onNotify }) {
  const remove = (competition) => { if (window.confirm(`Supprimer ${competition.name} ?`)) { setCompetitions((previous) => previous.filter((item) => item.id !== competition.id)); onNotify('Compétition supprimée') } }
  return <>
    <PageHeading eyebrow="CONTENU SPORTIF" title="Compétitions" description="Organisez les championnats et tournois disponibles sur RABONA." action={<button className="button button-primary" onClick={() => setModal({ type: 'competition' })}><Icon name="plus" size={17} /> Ajouter une compétition</button>} />
    <section className="panel management-panel"><TableToolbar count={competitions.length} noun="compétitions" /><div className="table-scroll"><table className="data-table"><thead><tr><th>COMPÉTITION</th><th>PAYS / RÉGION</th><th>SAISON</th><th>ÉQUIPES</th><th>STATUT</th><th className="align-right">ACTIONS</th></tr></thead><tbody>{competitions.map((competition) => <tr key={competition.id}><td><div className="competition-cell"><span className="competition-icon"><Icon name="trophy" size={17} /></span><strong>{competition.name}</strong></div></td><td>{competition.country}</td><td>{competition.season}</td><td>{competition.teams} équipes</td><td><Badge>{competition.status}</Badge></td><td className="align-right"><button className="icon-button edit-button" aria-label={`Modifier ${competition.name}`} onClick={() => setModal({ type: 'competition', item: competition })}><Icon name="edit" size={16} /></button><button className="icon-button row-more" aria-label={`Supprimer ${competition.name}`} onClick={() => remove(competition)}><Icon name="more" /></button></td></tr>)}</tbody></table></div></section>
  </>
}

function ArticlesPage({ articles, setArticles, setModal, onNotify }) {
  const [filter, setFilter] = useState('Tous les articles')
  const visibleArticles = articles.filter((article) => filter === 'Tous les articles' || article.status === filter)
  const remove = (article) => { if (window.confirm(`Supprimer « ${article.title} » ?`)) { setArticles((previous) => previous.filter((item) => item.id !== article.id)); onNotify('Article supprimé') } }
  return <>
    <PageHeading eyebrow="ACTUALITÉS FOOTBALL" title="Articles" description="Publiez et gérez les actualités de vos sources préférées." action={<button className="button button-primary" onClick={() => setModal({ type: 'article' })}><Icon name="plus" size={17} /> Ajouter un article</button>} />
    <div className="article-callout"><span className="article-callout-icon"><Icon name="file" size={18} /></span><p><strong>La source et le lien sont obligatoires.</strong> Chaque article publié doit mentionner l’origine de l’information et pointer vers la publication originale.</p></div>
    <section className="panel management-panel"><div className="toolbar-tabs">{['Tous les articles', 'Publié', 'Brouillon'].map((item) => <button key={item} className={filter === item ? 'toolbar-tab active' : 'toolbar-tab'} onClick={() => setFilter(item)}>{item}{item === 'Tous les articles' && <span>{articles.length}</span>}</button>)}</div><div className="article-list">{visibleArticles.map((article) => <article className="article-row" key={article.id}><div className="article-cover"><Icon name="file" size={22} /></div><div className="article-main"><strong>{article.title}</strong><div className="article-meta"><span>Par <b>{article.source}</b></span><span>·</span><span>{article.date}</span></div><a href={article.url} target="_blank" rel="noreferrer">{article.url}</a></div><Badge>{article.status}</Badge><div className="article-actions"><button className="icon-button edit-button" aria-label={`Modifier ${article.title}`} onClick={() => setModal({ type: 'article', item: article })}><Icon name="edit" size={16} /></button><button className="icon-button row-more" aria-label={`Supprimer ${article.title}`} onClick={() => remove(article)}><Icon name="more" /></button></div></article>)}</div>{visibleArticles.length === 0 && <div className="empty-table">Aucun article dans cette catégorie.</div>}</section>
  </>
}

function ImportsPage({ imports, onSync }) {
  return <>
    <PageHeading eyebrow="SUIVI DES DONNÉES" title="Récupérations" description="Surveillez les échanges avec Football Data et relancez une synchronisation." action={<button className="button button-primary" onClick={onSync}><Icon name="refresh" size={16} /> Lancer maintenant</button>} />
    <div className="import-summary"><div className="panel import-status-card"><div className="import-status-top"><span className="provider-icon"><Icon name="refresh" size={17} /></span><span className="status-note">Mode démo</span></div><p>État du fournisseur</p><h2>Connexion à configurer</h2><small>Football Data · Données d’exemple</small><div className="uptime"><span>Fournisseur API</span><strong>Non connecté</strong></div></div><div className="panel import-status-card"><div className="import-status-top"><span className="stat-icon stat-yellow"><Icon name="clock" size={18} /></span><span className="status-note">Simulation</span></div><p>Prochaine synchronisation</p><h2>Non planifiée</h2><small>À configurer avec le service backend</small><div className="uptime next-run"><span>Dernière simulation</span><strong>{imports[0]?.date || 'Aucune'}</strong></div></div></div>
    <section className="panel management-panel import-history"><div className="panel-heading history-heading"><div><h2>Historique des récupérations</h2><p>Dernières tentatives de synchronisation</p></div><button className="button button-secondary compact-button"><Icon name="clock" size={15} /> 30 derniers jours</button></div><div className="table-scroll"><table className="data-table"><thead><tr><th>DATE & HEURE</th><th>TYPE</th><th>RÉSULTAT</th><th>DÉTAILS</th><th className="align-right">ACTIONS</th></tr></thead><tbody>{imports.map((item) => <tr key={item.id}><td><div className="history-date"><Icon name="clock" size={15} />{item.date}</div></td><td>{item.type}</td><td><Badge>{item.status}</Badge></td><td>{item.details}</td><td className="align-right">{item.status === 'Échec' && <button className="action-button" onClick={onSync}>Relancer</button>}</td></tr>)}</tbody></table></div><div className="table-footer"><span>Affichage des <strong>{imports.length}</strong> dernières tentatives</span><div className="pagination"><button disabled>←</button><button className="page-current">1</button><button>→</button></div></div></section>
    <div className="info-banner"><span className="info-mark">i</span><p>Les corrections manuelles des scores sont conservées et protégées contre les mises à jour automatiques du fournisseur.</p></div>
  </>
}

function EntityModal({ modal, close, save }) {
  const [values, setValues] = useState(modal.item || {})
  const [error, setError] = useState('')
  const fields = modal.type === 'user'
    ? [['name', 'Nom complet'], ['email', 'Adresse e-mail'], ['role', 'Rôle'], ['status', 'Statut']]
    : modal.type === 'match'
    ? [['home', 'Équipe à domicile'], ['away', 'Équipe à l’extérieur'], ['competition', 'Compétition'], ['date', 'Date & heure'], ['score', 'Score'], ['status', 'Statut']]
    : modal.type === 'team'
      ? [['name', 'Nom de l’équipe'], ['city', 'Ville'], ['competition', 'Compétition']]
      : modal.type === 'competition'
        ? [['name', 'Nom de la compétition'], ['country', 'Pays / région'], ['season', 'Saison'], ['teams', 'Nombre d’équipes'], ['status', 'Statut']]
        : [['title', 'Titre'], ['source', 'Source'], ['url', 'Lien source'], ['status', 'Publication']]
  const entityLabels = { user: 'un utilisateur', team: 'une équipe', competition: 'une compétition', article: 'un article' }
  const title = modal.type === 'match'
    ? `${modal.item ? 'Corriger' : 'Ajouter'} un match`
    : `${modal.item ? 'Modifier' : 'Ajouter'} ${entityLabels[modal.type]}`
  const update = (key, value) => setValues((previous) => ({ ...previous, [key]: value }))
  const submit = (event) => {
    event.preventDefault()
    if (modal.type === 'article' && !/^https?:\/\//.test(values.url || '')) {
      setError('Le lien source doit commencer par http:// ou https://.')
      return
    }
    if (modal.type === 'user' && !values.name?.trim()) {
      setError('Le nom de l’utilisateur est obligatoire.')
      return
    }
    setError('')
    if (modal.type === 'match') save({ ...values, score: values.score?.trim() || '–' })
    else if (modal.type === 'user') save({ ...values, name: values.name.trim(), email: values.email.trim().toLowerCase() })
    else save(values)
  }
  const statusOptions = modal.type === 'match'
    ? ['À venir', 'En cours', 'Terminé', 'Reporté', 'Annulé']
    : modal.type === 'competition'
      ? ['En cours', 'À venir', 'Terminé']
      : modal.type === 'user'
        ? ['Actif', 'Bloqué']
        : ['Publié', 'Brouillon']
  const defaultStatus = modal.type === 'match' || modal.type === 'competition' ? 'À venir' : modal.type === 'user' ? 'Actif' : 'Publié'
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}><section className="entity-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><p className="eyebrow">GESTION DU CONTENU</p><h2 id="modal-title">{title}</h2></div><button className="icon-button" onClick={close} aria-label="Fermer"><Icon name="close" /></button></div><form onSubmit={submit}><div className="modal-fields">{fields.map(([key, label]) => <label key={key}>{label}{key === 'status' || key === 'role' ? <select required value={values[key] || (key === 'role' ? 'Supporter' : defaultStatus)} onChange={(event) => update(key, event.target.value)}>{(key === 'role' ? ['Supporter', 'Admin'] : statusOptions).map((item) => <option key={item}>{item}</option>)}</select> : <input required={key !== 'score' || modal.type !== 'match'} type={key === 'url' ? 'url' : key === 'email' ? 'email' : key === 'teams' ? 'number' : 'text'} min={key === 'teams' ? '0' : undefined} value={values[key] || ''} placeholder={key === 'url' ? 'https://...' : key === 'score' ? '– ou 2 – 1' : ''} onChange={(event) => { update(key, event.target.value); setError('') }} />}{modal.type === 'article' && (key === 'source' || key === 'url') && <small className="field-note">Obligatoire pour publier cet article.</small>}</label>)}</div>{error && <p className="form-error" role="alert">{error}</p>}<div className="modal-actions"><button type="button" className="button button-secondary" onClick={close}>Annuler</button><button type="submit" className="button button-primary">Enregistrer</button></div></form></section></div>
}

export default AdminPage
