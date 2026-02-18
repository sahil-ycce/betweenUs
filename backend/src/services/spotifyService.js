import axios from 'axios';
import { env } from '../config/env.js';

const spotifyAccountsUrl = 'https://accounts.spotify.com/api/token';
const spotifyApiBase = 'https://api.spotify.com/v1';

function getBasicAuthHeader() {
  const token = Buffer.from(`${env.spotifyClientId}:${env.spotifyClientSecret}`).toString('base64');
  return `Basic ${token}`;
}

export async function exchangeCodeForToken(code) {
  const payload = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: env.spotifyRedirectUri,
  });

  const { data } = await axios.post(spotifyAccountsUrl, payload, {
    headers: {
      Authorization: getBasicAuthHeader(),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  return data;
}

export async function refreshAccessToken(refreshToken) {
  const payload = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  });

  const { data } = await axios.post(spotifyAccountsUrl, payload, {
    headers: {
      Authorization: getBasicAuthHeader(),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  return data.access_token;
}

export async function getSpotifyProfile(accessToken) {
  const { data } = await axios.get(`${spotifyApiBase}/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return data;
}

export async function getTrackMetadata(trackId, accessToken) {
  const { data } = await axios.get(`${spotifyApiBase}/tracks/${trackId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return {
    trackId: data.id,
    title: data.name,
    artist: data.artists?.map((a) => a.name).join(', ') || 'Unknown Artist',
    albumImage: data.album?.images?.[0]?.url || '',
    durationMs: data.duration_ms || 0,
  };
}
