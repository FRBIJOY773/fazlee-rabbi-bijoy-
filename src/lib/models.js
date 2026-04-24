import mongoose from 'mongoose';

// ─── Experience Model ─────────────────────────────────────────────────────────
const ExperienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, default: '' },
    startDate: { type: String, required: true },
    endDate: { type: String, default: 'Present' },
    description: { type: String, required: true },
    technologies: [{ type: String }],
    type: { type: String, enum: ['Full-time', 'Part-time', 'Freelance', 'Internship', 'Contract'], default: 'Full-time' },
    current: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// ─── Project Model ────────────────────────────────────────────────────────────
const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    longDescription: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    cloudinaryPublicId: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    technologies: [{ type: String }],
    category: { type: String, enum: ['Frontend', 'Backend', 'Full-Stack', 'UI/UX', 'Other'], default: 'Full-Stack' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// ─── Achievement Model ────────────────────────────────────────────────────────
const AchievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    cloudinaryPublicId: { type: String, default: '' },
    category: { type: String, enum: ['Award', 'Certification', 'Publication', 'Competition', 'Other'], default: 'Award' },
    issuer: { type: String, default: '' },
    link: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience = mongoose.models.Experience || mongoose.model('Experience', ExperienceSchema);
export const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
export const Achievement = mongoose.models.Achievement || mongoose.model('Achievement', AchievementSchema);
