import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: [
        'Languages',
        'Frontend',
        'Backend',
        'Databases',
        'Tools',
        'CS Fundamentals',
        'Soft Skills',
      ],
      required: true,
    },
    proficiency: { type: Number, min: 1, max: 100, default: 80 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Skill = mongoose.model('Skill', skillSchema);
