export function extractTrackId(input) {
  if (!input) return null;

  if (/^[a-zA-Z0-9]{22}$/.test(input)) {
    return input;
  }

  try {
    const url = new URL(input);
    if (!url.hostname.includes('spotify.com')) return null;
    const parts = url.pathname.split('/').filter(Boolean);
    const trackIndex = parts.indexOf('track');
    if (trackIndex === -1 || !parts[trackIndex + 1]) return null;
    return parts[trackIndex + 1];
  } catch {
    return null;
  }
}
