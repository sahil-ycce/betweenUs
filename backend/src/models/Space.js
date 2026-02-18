import mongoose from 'mongoose';

const spaceSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, required: true },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const Space = mongoose.model('Space', spaceSchema);
