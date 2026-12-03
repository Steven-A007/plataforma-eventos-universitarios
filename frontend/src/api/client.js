export const STORAGE_KEYS = {
  TOKEN: 'eventos.token',
  USER: 'eventos.user',
}

const BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api').replace(
  /\/$/,
  '',
)

async function request(path, { method = 'GET', body, headers, ...options } = {}) {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN)

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor')
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(data?.message ?? `Error ${response.status}`)
    error.status = response.status
    error.data = data
    throw error
  }

  return data
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options) => request(path, { ...options, method: 'PATCH', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
}
