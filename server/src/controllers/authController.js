import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import { env } from '../config/env.js';

const COOKIE_NAME = 'admin_token';

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export async function loginAdmin(req, res, next) {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: String(email).toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: admin._id, email: admin.email }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    res.cookie(COOKIE_NAME, token, cookieOptions());
    return res.json({
      success: true,
      data: { email: admin.email },
    });
  } catch (err) {
    return next(err);
  }
}

export function logoutAdmin(_req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions());
  res.json({ success: true, message: 'Logged out' });
}

export function getAdminSession(req, res) {
  res.json({
    success: true,
    data: { id: req.admin.id, email: req.admin.email },
  });
}
