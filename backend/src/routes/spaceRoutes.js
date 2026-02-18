import { Router } from 'express';
import {
  addSong,
  createSpace,
  getSpace,
  joinSpace,
  listSongs,
} from '../controllers/spaceController.js';
import { requireAuth } from '../middleware/auth.js';
import { requireSpaceMember } from '../middleware/spaceMembership.js';

const router = Router();

router.post('/', requireAuth, createSpace);
router.post('/:spaceId/join', requireAuth, joinSpace);
router.get('/:spaceId', requireAuth, requireSpaceMember, getSpace);
router.get('/:spaceId/songs', requireAuth, requireSpaceMember, listSongs);
router.post('/:spaceId/songs', requireAuth, requireSpaceMember, addSong);

export default router;
