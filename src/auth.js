import { API_URL } from './config'

export const AUTH_STATE_CHANGED = 'auth-state-changed'

function getResponseError(data) {
  const errors = data?.errors ?? data?.error
  if (Array.isArray(errors)) {
    const messages = errors
      .map((error) =>
        typeof error === 'string' ? error : error?.msg ?? error?.message,
      )
      .filter(Boolean)

    if (messages.length > 0) {
      return messages.join(' ')
    }
  }

  if (typeof errors === 'string') {
    return errors
  }

  return typeof data?.message === 'string' ? data.message : null
}

export async function requestAuth(endpoint, credentials) {
  let response

  try {
    response = await fetch(`${API_URL}/api/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Network request failed.'
    throw new Error(
      `Unable to connect to the authentication server: ${reason}`,
      { cause: error },
    )
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error(
      `The authentication server returned an invalid response (HTTP ${response.status}).`,
    )
  }

  if (!response.ok) {
    throw new Error(
      getResponseError(data) ||
        `Authentication failed with status ${response.status}.`,
    )
  }

  if (typeof data?.authtoken !== 'string' || data.authtoken.length === 0) {
    throw new Error('The authentication response did not include a token.')
  }

  return data.authtoken
}

export function hasAuthSession() {
  return Boolean(sessionStorage.getItem('auth-token'))
}

export function saveAuthSession(token, user = {}) {
  sessionStorage.setItem('auth-token', token)

  for (const key of ['name', 'phone', 'email']) {
    sessionStorage.removeItem(key)
    if (typeof user[key] === 'string') {
      sessionStorage.setItem(key, user[key])
    }
  }

  window.dispatchEvent(new Event(AUTH_STATE_CHANGED))
}

export function clearAuthSession() {
  for (const key of ['auth-token', 'name', 'phone', 'email']) {
    sessionStorage.removeItem(key)
  }

  window.dispatchEvent(new Event(AUTH_STATE_CHANGED))
}
