import { Router } from 'express';
import { body } from 'express-validator';
import { loginAdmin, logoutAdmin, getAdminSession } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post(
  '/login',
  authLimiter,
  [
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  handleValidation,
  loginAdmin
);

router.post('/logout', logoutAdmin);
router.get('/me', requireAdmin, getAdminSession);

export default router;
