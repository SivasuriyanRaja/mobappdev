import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';
import { generateQuestionsWithAI } from '../services/aiService';

const prisma = new PrismaClient();

// @desc    Generate assessment questions (AI with fallback mock data)
// @route   POST /api/assessment/generate
// @access  Public (for now, can add auth later)
export const generateAssessment = async (req: Request, res: Response) => {
  try {
    const { jobTitle = 'Software Engineer', skills = ['React'], type = 'MCQ' } = req.body;

    const questions = await generateQuestionsWithAI(jobTitle, skills, type);

    res.status(200).json({ success: true, data: questions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to generate assessment' });
  }
};

// @desc    Submit an Assessment Attempt (with Integrity logs)
// @route   POST /api/assessment/submit
// @access  Private (Job Seeker)
export const submitAssessment = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { score, integrityScore, integrityLogs, answers } = req.body;

    if (!userId) return res.status(401).json({ success: false, error: 'Not authorized' });

    // For MVP, we'll just create a new attempt record directly without needing a pre-existing Assessment ID
    // In a full version, we'd query the specific Assessment first and link them.
    // However, Prisma schema requires assessmentId. We will dynamically create a dummy assessment if none exists.
    
    let defaultAssessment = await prisma.assessment.findFirst({ where: { title: "General Technical Assessment" }});
    
    if (!defaultAssessment) {
      // Find a random job to link it to just to satisfy schema constraints for MVP
      const job = await prisma.job.findFirst();
      if (!job) return res.status(400).json({ success: false, error: 'No jobs available to attach assessment to.' });
      
      defaultAssessment = await prisma.assessment.create({
        data: {
          title: "General Technical Assessment",
          duration: 30,
          type: "MCQ",
          questions: [],
          jobId: job.id
        }
      });
    }

    const attempt = await prisma.assessmentAttempt.create({
      data: {
        userId,
        assessmentId: defaultAssessment.id,
        score,
        integrityScore,
        integrityLogs,
        answers,
        status: "COMPLETED",
        completedAt: new Date()
      }
    });

    res.status(201).json({ success: true, data: attempt });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
