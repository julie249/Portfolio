import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Certificate } from '../models/Certificate.js';
import { Message } from '../models/Message.js';
import { SiteConfig } from '../models/SiteConfig.js';
import { AppError } from '../middleware/errorHandler.js';

// --- Projects (strictly update the 3 curated CV projects) ---
export async function updateProject(req, res, next) {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return next(new AppError('Project not found', 404));
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
}

// --- Skills CRUD ---
export async function createSkill(req, res, next) {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json({ success: true, data: skill });
  } catch (err) {
    next(err);
  }
}

export async function updateSkill(req, res, next) {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!skill) return next(new AppError('Skill not found', 404));
    res.json({ success: true, data: skill });
  } catch (err) {
    next(err);
  }
}

export async function deleteSkill(req, res, next) {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return next(new AppError('Skill not found', 404));
    res.json({ success: true, message: 'Skill deleted' });
  } catch (err) {
    next(err);
  }
}

// --- Certificates CRUD ---
export async function createCertificate(req, res, next) {
  try {
    const cert = await Certificate.create(req.body);
    res.status(201).json({ success: true, data: cert });
  } catch (err) {
    next(err);
  }
}

export async function updateCertificate(req, res, next) {
  try {
    const cert = await Certificate.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!cert) return next(new AppError('Certificate not found', 404));
    res.json({ success: true, data: cert });
  } catch (err) {
    next(err);
  }
}

export async function deleteCertificate(req, res, next) {
  try {
    const cert = await Certificate.findByIdAndDelete(req.params.id);
    if (!cert) return next(new AppError('Certificate not found', 404));
    res.json({ success: true, message: 'Certificate deleted' });
  } catch (err) {
    next(err);
  }
}

// --- Messages ---
export async function getMessages(_req, res, next) {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
}

export async function markMessageRead(req, res, next) {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!msg) return next(new AppError('Message not found', 404));
    res.json({ success: true, data: msg });
  } catch (err) {
    next(err);
  }
}

export async function deleteMessage(req, res, next) {
  try {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) return next(new AppError('Message not found', 404));
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    next(err);
  }
}

// --- SiteConfig (Status Pill) ---
export async function updateSiteConfig(req, res, next) {
  try {
    const { statusPillEnabled, statusPillText } = req.body;
    const config = await SiteConfig.findOneAndUpdate(
      { key: 'default' },
      {
        statusPillEnabled: Boolean(statusPillEnabled),
        ...(typeof statusPillText === 'string' && { statusPillText: statusPillText.trim() }),
      },
      { upsert: true, new: true }
    );
    res.json({ success: true, data: config });
  } catch (err) {
    next(err);
  }
}
