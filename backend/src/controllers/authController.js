import { User } from '../models/User.js';
import { env } from '../config/env.js';
import { exchangeCodeForToken, getSpotifyProfile } from '../services/spotifyService.js';
import { signAuthToken } from '../utils/tokens.js';

export function spotifyLogin(_req, res) {
  const scope = 'user-read-email user-read-private';
  const authUrl = new URL('https://accounts.spotify.com/authorize');
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('client_id', env.spotifyClientId);
  authUrl.searchParams.set('scope', scope);
  authUrl.searchParams.set('redirect_uri', env.spotifyRedirectUri);

  return res.redirect(authUrl.toString());
}

export async function spotifyCallback(req, res) {
  try {
    const { code } = req.query;
    if (!code) return res.status(400).json({ message: 'Missing code' });

    const tokenData = await exchangeCodeForToken(code);
    const profile = await getSpotifyProfile(tokenData.access_token);

    const avatar = profile.images?.[0]?.url || '';
    const displayName = profile.display_name || profile.id;

    const user = await User.findOneAndUpdate(
      { spotifyId: profile.id },
      {
        spotifyId: profile.id,
        displayName,
        avatar,
        refreshToken: tokenData.refresh_token,
      },
      { upsert: true, new: true }
    );

    const appToken = signAuthToken(user.id);

    res.cookie('authToken', appToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.redirect(`${env.frontendUrl}/app`);
  } catch (error) {
    return res.status(500).json({ message: 'Spotify login failed', error: error.message });
  }
}

export async function me(req, res) {
  return res.json({
    id: req.user.id,
    displayName: req.user.displayName,
    avatar: req.user.avatar,
    spotifyId: req.user.spotifyId,
  });
}

export function logout(_req, res) {
  res.clearCookie('authToken');
  res.status(204).send();
}
