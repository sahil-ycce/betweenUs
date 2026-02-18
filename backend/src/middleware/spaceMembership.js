import { Space } from '../models/Space.js';

export async function requireSpaceMember(req, res, next) {
  const { spaceId } = req.params;
  const space = await Space.findOne({ slug: spaceId });

  if (!space) return res.status(404).json({ message: 'Space not found' });

  const isMember = space.members.some((memberId) => memberId.toString() === req.user.id);
  if (!isMember) return res.status(403).json({ message: 'Forbidden' });

  req.space = space;
  next();
}
