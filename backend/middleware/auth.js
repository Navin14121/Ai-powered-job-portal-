import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function protect(req, res, next) {
  try {
    const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Please sign in to continue.' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select('-password');
    if (!req.user) return res.status(401).json({ message: 'Account no longer exists.' });
    next();
  } catch { res.status(401).json({ message: 'Invalid or expired session. Please sign in again.' }); }
}
export const recruiterOnly = (req, res, next) => req.user?.role === 'recruiter'
  ? next() : res.status(403).json({ message: 'Recruiter account required.' });
