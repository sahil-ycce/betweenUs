import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    spotifyId: { type: String, unique: true, required: true },
    displayName: { type: String, required: true },
    avatar: { type: String, default: '' },
    refreshToken: { type: String, default: '' },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const User = mongoose.model('User', userSchema);
