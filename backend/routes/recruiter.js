import { Router } from 'express';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { protect, recruiterOnly } from '../middleware/auth.js';
const router = Router();
router.use(protect, recruiterOnly);
router.get('/jobs', async (req, res, next) => {
  try { const jobs = await Job.find({ recruiter: req.user._id }).sort({ createdAt: -1 }); res.json({ jobs }); } catch (e) { next(e); }
});
router.get('/applications', async (req, res, next) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id }).select('_id');
    const applications = await Application.find({ job: { $in: jobs.map(j => j._id) } }).populate('candidate','name email headline skills').populate('job','title company').sort({ createdAt: -1 });
    res.json({ applications });
  } catch (e) { next(e); }
});
router.patch('/applications/:id', async (req, res, next) => {
  try {
    const allowed = ['Submitted','Under Review','Shortlisted','Rejected'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid application status.' });
    const app = await Application.findById(req.params.id).populate('job');
    if (!app || String(app.job.recruiter) !== String(req.user._id)) return res.status(404).json({ message: 'Application not found.' });
    app.status = req.body.status; await app.save(); res.json({ application: app });
  } catch (e) { next(e); }
});
export default router;
