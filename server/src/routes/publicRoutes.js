import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllPortfolioData,
  getProjects,
  getSkills,
  getEducation,
  getCertificates,
  getAchievements,
  getGitHubProfileHandler,
  getSiteConfig,
} from '../controllers/portfolioController.js';
import { submitContact } from '../controllers/contactController.js';
import { contactLimiter } from '../middleware/rateLimiter.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.get('/portfolio', getAllPortfolioData);
router.get('/config', getSiteConfig);
router.get('/github/profile', getGitHubProfileHandler);
router.get('/projects', getProjects);
router.get('/skills', getSkills);
router.get('/education', getEducation);
router.get('/certificates', getCertificates);
router.get('/achievements', getAchievements);

router.post(
  '/contact',
  contactLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('message')
      .trim()
      .isLength({ min: 10, max: 2000 })
      .withMessage('Message must be 10–2000 characters'),
  ],
  handleValidation,
  submitContact
);

export default router;
