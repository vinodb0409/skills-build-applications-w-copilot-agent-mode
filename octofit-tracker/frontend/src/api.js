const codespaceName = String(import.meta.env.VITE_CODESPACE_NAME || '').trim()

export const API_BASE_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : 'http://localhost:8000/api'

export function collectionFromResponse(payload) {
  if (Array.isArray(payload)) return payload

  for (const key of ['results', 'data', 'items', 'docs']) {
    if (Array.isArray(payload?.[key])) return payload[key]
  }

  if (payload && typeof payload === 'object') return [payload]
  return []
}

export async function fetchCollection(endpoint, signal) {
  const response = await fetch(`${API_BASE_URL}/${endpoint.replace(/^\/+|\/+$/g, '')}/`, { signal })
  if (!response.ok) throw new Error(`Unable to load ${endpoint} (${response.status})`)
  return collectionFromResponse(await response.json())
}