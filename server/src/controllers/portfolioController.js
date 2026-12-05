import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Education } from '../models/Education.js';
import { Certificate } from '../models/Certificate.js';
import { Achievement } from '../models/Achievement.js';
import { SiteConfig } from '../models/SiteConfig.js';
import {
  getGitHubProfile,
  getMergedProjects,
} from '../services/githubService.js';

export async function getGitHubProfileHandler(_req, res, next) {
  try {
    const profile = await getGitHubProfile();
    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
}

export async function getSiteConfig(_req, res, next) {
  try {
    const config = await SiteConfig.findOne({ key: 'default' }).lean();
    res.json({
      success: true,
      data: config || {
        statusPillEnabled: true,
        statusPillText: 'Open to internships and opportunities',
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getProjects(req, res, next) {
  try {
    const dbProjects = await Project.find().sort({ order: 1, createdAt: -1 });
    const { projects, githubFallback } = await getMergedProjects(dbProjects);

    const filtered =
      req.query.category && req.query.category !== 'All'
        ? projects.filter((p) => p.category === req.query.category)
        : projects;

    res.json({ success: true, data: filtered, githubFallback });
  } catch (err) {
    next(err);
  }
}

export async function getSkills(_req, res, next) {
  try {
    const skills = await Skill.find().sort({ order: 1, name: 1 });
    res.json({ success: true, data: skills });
  } catch (err) {
    next(err);
  }
}

export async function getEducation(_req, res, next) {
  try {
    const education = await Education.find().sort({ order: 1 });
    res.json({ success: true, data: education });
  } catch (err) {
    next(err);
  }
}

export async function getCertificates(_req, res, next) {
  try {
    const certificates = await Certificate.find().sort({ order: 1 });
    res.json({ success: true, data: certificates });
  } catch (err) {
    next(err);
  }
}

export async function getAchievements(_req, res, next) {
  try {
    const achievements = await Achievement.find().sort({ order: 1 });
    res.json({ success: true, data: achievements });
  } catch (err) {
    next(err);
  }
}

export async function getAllPortfolioData(_req, res, next) {
  try {
    const [dbProjects, skills, education, certificates, achievements, githubProfile, siteConfig] =
      await Promise.all([
        Project.find().sort({ order: 1, createdAt: -1 }),
        Skill.find().sort({ order: 1, name: 1 }),
        Education.find().sort({ order: 1 }),
        Certificate.find().sort({ order: 1 }),
        Achievement.find().sort({ order: 1 }),
        getGitHubProfile(),
        SiteConfig.findOne({ key: 'default' }).lean(),
      ]);

    const { projects, githubFallback } = await getMergedProjects(dbProjects);
    const totalStars = projects.reduce((sum, p) => sum + (p.stars || 0), 0);

    res.json({
      success: true,
      data: {
        projects,
        skills,
        education,
        certificates,
        achievements,
        siteConfig: siteConfig || {
          statusPillEnabled: true,
          statusPillText: 'Open to internships and opportunities',
        },
        githubProfile: {
          ...githubProfile,
          totalStars,
          githubFallback,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}
