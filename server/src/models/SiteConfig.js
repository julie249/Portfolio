import mongoose from 'mongoose';

const siteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    statusPillEnabled: { type: Boolean, default: true },
    statusPillText: {
      type: String,
      default: 'Open to internships and opportunities',
      trim: true,
    },
  },
  { timestamps: true }
);

export const SiteConfig = mongoose.model('SiteConfig', siteConfigSchema);
