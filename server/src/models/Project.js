import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    caption: { type: String, default: '' },
    type: { type: String, enum: ['Screenshot', 'Illustration', 'Mockup'], default: 'Screenshot' },
    alt: { type: String, default: '' },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    tagline: { type: String, default: '' },
    period: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Real-time', 'AI-powered', 'Full-stack'],
      required: true,
    },
    role: { type: String, default: 'Full-Stack Developer' },
    status: { type: String, default: 'Completed' },
    description: { type: String, required: true },
    problem: { type: String, default: '' },
    solution: { type: String, default: '' },
    highlights: [{ type: String, required: true }],
    features: [{ type: String }],
    techStack: [{ type: String, required: true }],
    groupedTechStack: {
      frontend: [{ type: String }],
      backend: [{ type: String }],
      database: [{ type: String }],
      services: [{ type: String }],
    },
    architectureFlow: [{ type: String }],
    howItWorks: [
      {
        title: { type: String },
        description: { type: String },
      },
    ],
    techDecisions: [{ type: String }],
    challenges: [{ type: String }],
    setupSnippet: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    gallery: [galleryItemSchema],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
