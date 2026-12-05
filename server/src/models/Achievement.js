import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    countValue: { type: Number, required: true },
    countSuffix: { type: String, default: '+' },
    date: { type: String, required: true, trim: true },
    profileUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
