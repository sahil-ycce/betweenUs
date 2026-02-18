import { useMemo, useState } from 'react';

function formatRelative(dateInput) {
  const date = new Date(dateInput);
  const now = new Date();
  const mins = Math.floor((now - date) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function SongCard({ song }) {
  const [expanded, setExpanded] = useState(false);
  const embedUrl = useMemo(
    () => `https://open.spotify.com/embed/track/${song.trackId}`,
    [song.trackId]
  );

  return (
    <article className={`song-card ${expanded ? 'expanded' : ''}`}>
      <img src={song.albumImage} alt={`${song.title} cover`} className="cover" />
      <div className="song-main">
        <h3>{song.title}</h3>
        <p className="artist">{song.artist}</p>
        <p className="meta">
          Added by {song.addedBy?.displayName || 'Someone'} · {formatRelative(song.createdAt)}
        </p>
        {song.caption ? <p className="caption">“{song.caption}”</p> : null}
        <button className="ghost-btn" onClick={() => setExpanded((s) => !s)}>
          {expanded ? 'Hide player' : 'Play in place'}
        </button>
        {expanded ? (
          <iframe
            title={`Spotify player ${song.title}`}
            src={embedUrl}
            width="100%"
            height="152"
            allow="encrypted-media"
            loading="lazy"
          />
        ) : null}
      </div>
    </article>
  );
}
