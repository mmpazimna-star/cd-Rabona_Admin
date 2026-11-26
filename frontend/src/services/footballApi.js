const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, options) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, options)
  } catch {
    throw new Error('Le serveur Rabona est injoignable. Démarrez le backend sur le port 5000.')
  }

  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error(payload?.error?.message || `La requête a échoué (${response.status}).`)
    error.code = payload?.error?.code
    throw error
  }

  return payload
}

export function getFootballApiStatus() {
  return request('/api/football/status')
}

export function syncFootballMatches() {
  return request('/api/football/sync', { method: 'POST' })
}
