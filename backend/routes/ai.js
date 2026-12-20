
import { Router } from 'express';
import multer from 'multer';
import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';

import { protect } from '../middleware/auth.js';
import Report from '../models/Report.js';
import { askGemini, keywordAnalysis } from '../services/ai.js';

const router = Router();

// ==================== FILE UPLOAD CONFIGURATION ====================

const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();

    if (ext === '.pdf' || ext === '.docx') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and DOCX files are supported.'));
    }
  }
});

// ==================== RESUME TEXT EXTRACTION ====================

async function extractResumeText(filePath, extension) {
  let extracted = '';

  if (extension === '.pdf') {
    const buffer = await fs.readFile(filePath);
    const parsed = await pdf(buffer);
    extracted = parsed.text;
  } else if (extension === '.docx') {
    const parsed = await mammoth.extractRawText({
      path: filePath
    });

    extracted = parsed.value;
  }

  return extracted.replace(/\s+/g, ' ').trim();
}

// ==================== AI RESUME ANALYZER ====================

router.post(
  '/resume',
  protect,
  upload.single('resume'),
  async (req, res, next) => {
    let tempPath = req.file?.path;

    try {
      if (!req.file) {
        return res.status(400).json({
          message: 'Please upload a PDF or DOCX resume.'
        });
      }

      const extension = path.extname(
        req.file.originalname
      ).toLowerCase();

      const extracted = await extractResumeText(
        tempPath,
        extension
      );

      if (extracted.length < 40) {
        return res.status(400).json({
          message:
            'Could not extract enough text. Please upload a text-based PDF or DOCX.'
        });
      }

      const jobDescription = String(
        req.body.jobDescription || ''
      ).slice(0, 6000);

      // Local keyword analysis
      const base = keywordAnalysis(
        extracted,
        jobDescription
      );

      // Detailed AI resume review
      const prompt = `
You are an experienced technical recruiter and professional resume reviewer.

Analyze the following candidate resume carefully.

Give a detailed and practical review using these sections:

1. RESUME SUMMARY
Summarize the candidate's education, skills and experience.

2. KEY STRENGTHS
Identify the strongest points in the resume.

3. TECHNICAL SKILLS
List the technical skills actually mentioned in the resume.

4. MISSING OR WEAK SKILLS
Identify skills that may be missing or insufficiently explained.
Compare with the job description if provided.

5. PROJECT REVIEW
Evaluate the candidate's projects, technologies and descriptions.

6. ATS IMPROVEMENTS
Suggest improvements to make the resume easier for applicant tracking systems to read.

7. CONTENT IMPROVEMENTS
Identify vague descriptions, missing details and formatting concerns.

8. ACTION PLAN
Give five specific steps the candidate should take to improve the resume.

IMPORTANT RULES:
- Use simple and professional language.
- Give specific feedback based on the supplied resume.
- Do not invent qualifications, skills or experience.
- Do not assume that a candidate knows a skill unless it appears in the resume.
- If information is missing, clearly say so.
- If no job description is provided, give a general resume review.

RESUME:
${extracted.slice(0, 9000)}

JOB DESCRIPTION:
${jobDescription || 'Not provided. Perform a general resume review.'}
`;

      let aiFeedback;

      try {
        aiFeedback = await askGemini(prompt);
      } catch (error) {
        console.error('Resume AI error:', error.message);

        return res.status(502).json({
          message: `Resume AI analysis failed: ${error.message}`
        });
      }

      if (!aiFeedback || !aiFeedback.trim()) {
        return res.status(502).json({
          message: 'Gemini returned an empty resume analysis.'
        });
      }

      const result = {
        ...base,
        aiFeedback,
        extractedPreview: extracted.slice(0, 1200),
        mode: 'Gemini AI + keyword analysis'
      };

      // Save report in MongoDB
      const report = await Report.create({
        user: req.user._id,
        kind: 'resume',
        fileName: req.file.originalname,
        score: result.score,
        inputPreview: extracted.slice(0, 500),
        result
      });

      return res.json({
        message: 'Resume analyzed successfully.',
        report
      });

    } catch (error) {
      next(error);
    } finally {
      if (tempPath) {
        await fs.unlink(tempPath).catch(() => { });
      }
    }
  }
);

// ==================== AI CODE ANALYZER ====================

router.post(
  '/code',
  protect,
  async (req, res, next) => {
    try {
      const { code, language } = req.body;

      if (!code || !code.trim()) {
        return res.status(400).json({
          message: 'Please paste your code before analyzing.'
        });
      }

      if (code.length > 12000) {
        return res.status(400).json({
          message: 'Code must be under 12,000 characters.'
        });
      }

      const selectedLanguage = language || 'Unknown';

      const prompt = `
You are an experienced software developer and programming mentor.

Review the following ${selectedLanguage} code.

Explain everything in beginner-friendly language.

Use these sections:

1. CODE SUMMARY
Explain what this code is intended to do.

2. POTENTIAL BUGS
Find syntax errors, logical errors, runtime risks and boundary-condition problems.
For each issue, explain:
- Where the problem occurs.
- Why it is a problem.
- How to fix it.

3. CODE QUALITY
Review naming, readability, structure and best practices.

4. TIME AND SPACE COMPLEXITY
Explain the estimated time and space complexity when applicable.
Do not guess if it cannot be determined.

5. IMPROVED CODE
Provide a corrected version of the code if problems are found.
Keep the same programming language.

6. EXPLANATION
Explain the important changes in simple language.

IMPORTANT:
- Do not claim that you executed or tested this code.
- Do not invent errors that are not supported by the code.
- If the code is correct, say so and suggest possible improvements.
- Preserve the original purpose of the code.
- Make the explanation useful for a beginner.

PROGRAMMING LANGUAGE:
${selectedLanguage}

CODE:
${code}
`;

      let feedback;

      try {
        feedback = await askGemini(prompt);
      } catch (error) {
        console.error('Code AI error:', error.message);

        return res.status(502).json({
          message: `Code AI analysis failed: ${error.message}`
        });
      }

      if (!feedback || !feedback.trim()) {
        return res.status(502).json({
          message: 'Gemini returned an empty code review.'
        });
      }

      const result = {
        language: selectedLanguage,
        feedback,
        mode: 'Gemini AI'
      };

      // Save code analysis report
      const report = await Report.create({
        user: req.user._id,
        kind: 'code',
        inputPreview: code.slice(0, 500),
        result
      });

      return res.json({
        message: 'Code analyzed successfully.',
        report
      });

    } catch (error) {
      next(error);
    }
  }
);

// ==================== ANALYSIS HISTORY ====================

router.get(
  '/history',
  protect,
  async (req, res, next) => {
    try {
      const reports = await Report.find({
        user: req.user._id
      })
        .sort({ createdAt: -1 })
        .limit(30);

      return res.json({
        reports
      });

    } catch (error) {
      next(error);
    }
  }
);

export default router;
