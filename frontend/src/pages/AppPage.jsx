import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api.js';
import SongCard from '../components/SongCard.jsx';

function extractSpaceFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('space') || '';
}

export default function AppPage() {
  const [user, setUser] = useState(null);
  const [space, setSpace] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [trackUrl, setTrackUrl] = useState('');
  const [caption, setCaption] = useState('');

  const inviteLink = useMemo(() => {
    if (!space?.id) return '';
    const url = new URL(window.location.origin + '/app');
    url.searchParams.set('space', space.id);
    return url.toString();
  }, [space?.id]);

  async function loadSpace(spaceId) {
    const [spaceData, songsData] = await Promise.all([api.getSpace(spaceId), api.listSongs(spaceId)]);
    setSpace(spaceData);
    setSongs(songsData);
  }

  useEffect(() => {
    async function init() {
      try {
        const me = await api.me();
        setUser(me);

        const inviteSpace = extractSpaceFromUrl();
        if (inviteSpace) {
          await api.joinSpace(inviteSpace);
          await loadSpace(inviteSpace);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, []);

  async function onCreateSpace() {
    try {
      setError('');
      const result = await api.createSpace();
      await loadSpace(result.spaceId);
      const url = new URL(window.location.href);
      url.searchParams.set('space', result.spaceId);
      window.history.replaceState(null, '', url);
    } catch (err) {
      setError(err.message);
    }
  }

  async function onAddSong(event) {
    event.preventDefault();
    if (!space?.id) return;

    try {
      setError('');
      const created = await api.addSong(space.id, { spotifyUrl: trackUrl, caption });
      setSongs((prev) => [created, ...prev]);
      setTrackUrl('');
      setCaption('');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <main className="loading">Loading your space…</main>;
  }

  if (!user) {
    return (
      <main className="loading">
        <p>Login required.</p>
        <a className="primary-btn" href="/">
          Back to landing
        </a>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <img src={user.avatar} alt={user.displayName} className="avatar" />
        <h2>{user.displayName}</h2>
        {!space ? (
          <button className="primary-btn" onClick={onCreateSpace}>
            Create Your Space
          </button>
        ) : (
          <div className="invite-block">
            <p>Your invite link</p>
            <input readOnly value={inviteLink} />
          </div>
        )}
      </aside>

      <section className="feed-section">
        <header className="topbar">
          <h1>{space ? 'Your Shared Sonic Space' : 'No space yet'}</h1>
          {space ? <p>{space.members?.length}/2 members</p> : null}
        </header>

        {space ? (
          <>
            <form className="add-song-form" onSubmit={onAddSong}>
              <input
                required
                placeholder="Paste Spotify track link"
                value={trackUrl}
                onChange={(e) => setTrackUrl(e.target.value)}
              />
              <input
                placeholder="Optional caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
              <button className="primary-btn" type="submit">
                Add Song
              </button>
            </form>

            <div className="song-list">
              {songs.length ? (
                songs.map((song) => <SongCard key={song._id} song={song} />)
              ) : (
                <p className="empty">No songs yet. Add one that means something.</p>
              )}
            </div>
          </>
        ) : (
          <p className="empty">Create a space to begin your private timeline.</p>
        )}

        {error ? <p className="error-text">{error}</p> : null}
      </section>
    </main>
  );
}
