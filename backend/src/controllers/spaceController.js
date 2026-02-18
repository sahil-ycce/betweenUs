import { nanoid } from 'nanoid';
import { Space } from '../models/Space.js';
import { Song } from '../models/Song.js';
import { getTrackMetadata, refreshAccessToken } from '../services/spotifyService.js';
import { extractTrackId } from '../utils/spotify.js';

export async function createSpace(req, res) {
  const existing = await Space.findOne({ members: req.user.id });
  if (existing) {
    return res.json({ spaceId: existing.slug, alreadyExisted: true });
  }

  const slug = nanoid(7);
  const space = await Space.create({
    slug,
    ownerId: req.user.id,
    members: [req.user.id],
  });

  return res.status(201).json({ spaceId: space.slug, alreadyExisted: false });
}

export async function joinSpace(req, res) {
  const { spaceId } = req.params;
  const space = await Space.findOne({ slug: spaceId });
  if (!space) return res.status(404).json({ message: 'Space not found' });

  const alreadyMember = space.members.some((m) => m.toString() === req.user.id);
  if (alreadyMember) return res.json({ joined: true, spaceId: space.slug });

  if (space.members.length >= 2) {
    return res.status(409).json({ message: 'Space is full' });
  }

  space.members.push(req.user.id);
  await space.save();

  return res.json({ joined: true, spaceId: space.slug });
}

export async function getSpace(req, res) {
  await req.space.populate('members', 'displayName avatar');

  return res.json({
    id: req.space.slug,
    members: req.space.members,
    createdAt: req.space.createdAt,
  });
}

export async function listSongs(req, res) {
  const songs = await Song.find({ spaceId: req.space.id })
    .populate('addedBy', 'displayName avatar')
    .sort({ createdAt: -1 })
    .lean();

  return res.json(songs);
}

export async function addSong(req, res) {
  const { spotifyUrl, caption = '' } = req.body;
  const trackId = extractTrackId(spotifyUrl);

  if (!trackId) {
    return res.status(400).json({ message: 'Invalid Spotify track URL' });
  }

  if (!req.user.refreshToken) {
    return res.status(400).json({ message: 'Missing Spotify refresh token' });
  }

  const accessToken = await refreshAccessToken(req.user.refreshToken);
  const track = await getTrackMetadata(trackId, accessToken);

  const song = await Song.create({
    spaceId: req.space.id,
    trackId: track.trackId,
    title: track.title,
    artist: track.artist,
    albumImage: track.albumImage,
    durationMs: track.durationMs,
    addedBy: req.user.id,
    caption,
  });

  const populated = await song.populate('addedBy', 'displayName avatar');
  return res.status(201).json(populated);
}
