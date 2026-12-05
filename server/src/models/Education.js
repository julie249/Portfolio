import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    score: { type: String, required: true, trim: true },
    period: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Education = mongoose.model('Education', educationSchema);
