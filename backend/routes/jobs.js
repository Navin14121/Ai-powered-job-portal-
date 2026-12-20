
import { Router } from 'express';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { protect, recruiterOnly } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.q) {
      const search = String(req.query.q).trim();
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');

      filter.$or = [
        { title: regex },
        { company: regex },
        { skills: regex }
      ];
    }

    if (req.query.type) {
      filter.type = req.query.type;
    }

    const jobs = await Job.find(filter)
      .populate('recruiter', 'name')
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({ jobs });
  } catch (e) {
    next(e);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('recruiter', 'name');

    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    res.json({ job });
  } catch (e) {
    next(e);
  }
});

router.post('/', protect, recruiterOnly, async (req, res, next) => {
  try {
    const { title, company, description } = req.body;

    if (!title?.trim() || !company?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: 'Title, company and description are required.'
      });
    }

    const job = await Job.create({
      ...req.body,
      recruiter: req.user._id,
      title: title.trim(),
      company: company.trim(),
      description: description.trim(),
      skills: Array.isArray(req.body.skills) ? req.body.skills : []
    });

    res.status(201).json({ job });
  } catch (e) {
    next(e);
  }
});

router.post('/:id/apply', protect, async (req, res, next) => {
  try {
    if (req.user.role !== 'candidate') {
      return res.status(403).json({
        message: 'Only candidates can apply.'
      });
    }

    if (!(await Job.exists({ _id: req.params.id }))) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    const application = await Application.create({
      job: req.params.id,
      candidate: req.user._id,
      coverNote: String(req.body.coverNote || '').slice(0, 1000)
    });

    res.status(201).json({
      application,
      message: 'Application submitted successfully.'
    });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(409).json({
        message: 'You have already applied for this job.'
      });
    }
    next(e);
  }
});

router.get('/mine/applications', protect, async (req, res, next) => {
  try {
    const applications = await Application.find({
      candidate: req.user._id
    })
      .populate('job')
      .sort({ createdAt: -1 });

    res.json({ applications });
  } catch (e) {
    next(e);
  }
});

export default router;
