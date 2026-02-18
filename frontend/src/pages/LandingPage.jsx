import { api } from '../services/api.js';

export default function LandingPage() {
  const loginHref = `${api.baseUrl}/auth/spotify/login`;

  return (
    <main className="landing-page">
      <div className="hero-card">
        <p className="eyebrow">Shared Sonic Space</p>
        <h1>Share the songs that matter.</h1>
        <p className="sub">
          A private, invite-only music timeline for two people. Not a playlist. Not social media.
        </p>
        <a className="primary-btn" href={loginHref}>
          Login with Spotify
        </a>
      </div>
    </main>
  );
}
