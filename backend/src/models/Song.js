import mongoose from 'mongoose';

const songSchema = new mongoose.Schema(
  {
    spaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Space', required: true },
    trackId: { type: String, required: true },
    title: { type: String, required: true },
    artist: { type: String, required: true },
    albumImage: { type: String, default: '' },
    durationMs: { type: Number, default: 0 },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    caption: { type: String, default: '' },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

songSchema.index({ spaceId: 1, createdAt: -1 });

export const Song = mongoose.model('Song', songSchema);
