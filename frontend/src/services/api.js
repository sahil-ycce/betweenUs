const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    let message = 'Request failed';
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // no-op
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  baseUrl,
  me: () => request('/auth/me'),
  createSpace: () => request('/spaces', { method: 'POST' }),
  joinSpace: (spaceId) => request(`/spaces/${spaceId}/join`, { method: 'POST' }),
  getSpace: (spaceId) => request(`/spaces/${spaceId}`),
  listSongs: (spaceId) => request(`/spaces/${spaceId}/songs`),
  addSong: (spaceId, payload) =>
    request(`/spaces/${spaceId}/songs`, { method: 'POST', body: JSON.stringify(payload) }),
};
