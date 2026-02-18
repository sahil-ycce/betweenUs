import { User } from '../models/User.js';
import { verifyAuthToken } from '../utils/tokens.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.authToken || req.headers.authorization?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    const decoded = verifyAuthToken(token);
    const user = await User.findById(decoded.sub);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Unauthorized' });
  }
}
