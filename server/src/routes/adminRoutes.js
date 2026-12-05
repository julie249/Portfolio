import { Router } from 'express';
import { body } from 'express-validator';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { handleValidation } from '../middleware/validate.js';
import {
  updateProject,
  createSkill,
  updateSkill,
  deleteSkill,
  createCertificate,
  updateCertificate,
  deleteCertificate,
  getMessages,
  markMessageRead,
  deleteMessage,
  updateSiteConfig,
} from '../controllers/adminController.js';

const router = Router();

router.use(requireAdmin);

// Projects (edit curated projects)
router.put('/projects/:id', updateProject);

// Skills
router.post(
  '/skills',
  [
    body('name').trim().notEmpty().withMessage('Skill name is required'),
    body('category')
      .isIn([
        'Languages',
        'Frontend',
        'Backend',
        'Databases',
        'Tools',
        'CS Fundamentals',
        'Soft Skills',
      ])
      .withMessage('Invalid skill category'),
    body('proficiency').optional().isInt({ min: 1, max: 100 }),
  ],
  handleValidation,
  createSkill
);
router.put('/skills/:id', updateSkill);
router.delete('/skills/:id', deleteSkill);

// Certificates
router.post(
  '/certificates',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('issuer').trim().notEmpty().withMessage('Issuer is required'),
    body('date').trim().notEmpty().withMessage('Date is required'),
  ],
  handleValidation,
  createCertificate
);
router.put('/certificates/:id', updateCertificate);
router.delete('/certificates/:id', deleteCertificate);

// Messages
router.get('/messages', getMessages);
router.patch('/messages/:id/read', markMessageRead);
router.delete('/messages/:id', deleteMessage);

// Site config (Status Pill)
router.put('/config', updateSiteConfig);

export default router;
