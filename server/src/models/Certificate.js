import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    certificateUrl: { type: String, default: '' },
    credentialId: { type: String, default: '' },
    badgeImage: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Certificate = mongoose.model('Certificate', certificateSchema);
