import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = Router();
const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, headline: user.headline, skills: user.skills });
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    if (!['candidate','recruiter'].includes(role || 'candidate')) return res.status(400).json({ message: 'Invalid account role.' });
    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return res.status(409).json({ message: 'An account with this email already exists.' });
    const user = await User.create({ name: name.trim(), email, password: await bcrypt.hash(password, 12), role: role || 'candidate' });
    res.status(201).json({ token: tokenFor(user._id), user: publicUser(user) });
  } catch (e) { next(e); }
});
router.post('/login', async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email?.toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(req.body.password || '', user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
    res.json({ token: tokenFor(user._id), user: publicUser(user) });
  } catch (e) { next(e); }
});
router.get('/me', protect, (req, res) => res.json({ user: req.user }));
router.patch('/profile', protect, async (req, res, next) => {
  try {
    const { headline, skills, name } = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, {
      ...(name ? { name: String(name).trim().slice(0,80) } : {}),
      ...(headline !== undefined ? { headline: String(headline).slice(0,160) } : {}),
      ...(Array.isArray(skills) ? { skills: skills.map(s => String(s).trim()).filter(Boolean).slice(0,30) } : {})
    }, { new: true }).select('-password');
    res.json({ user });
  } catch (e) { next(e); }
});
export default router;
