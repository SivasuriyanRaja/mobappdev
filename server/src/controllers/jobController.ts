import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Private (Job Seeker)
export const getJobs = async (req: AuthRequest, res: Response) => {
  try {
    const jobs = await prisma.job.findMany({
      where: { isActive: true },
      include: { company: true }
    });

    res.status(200).json({ success: true, data: jobs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Apply to a job
// @route   POST /api/jobs/:id/apply
// @access  Private (Job Seeker)
export const applyToJob = async (req: AuthRequest, res: Response) => {
  try {
    const jobId = req.params.id;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ success: false, error: 'Not authorized' });
      return;
    }

    // Check if job exists
    const job = await prisma.job.findUnique({ where: { id: jobId } });
    if (!job) {
      res.status(404).json({ success: false, error: 'Job not found' });
      return;
    }

    // Check if already applied
    const existingApplication = await prisma.application.findFirst({
      where: { jobId, applicantId: userId }
    });

    if (existingApplication) {
      res.status(400).json({ success: false, error: 'You have already applied to this job' });
      return;
    }

    // Create Application
    const application = await prisma.application.create({
      data: {
        jobId,
        applicantId: userId,
        status: 'APPLIED',
        matchScore: Math.floor(Math.random() * (100 - 70 + 1) + 70), // Mock score for now until Phase 9
      }
    });

    res.status(201).json({ success: true, data: application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get user's applications
// @route   GET /api/jobs/applications
// @access  Private (Job Seeker)
export const getMyApplications = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ success: false, error: 'Not authorized' });
      return;
    }

    const applications = await prisma.application.findMany({
      where: { applicantId: userId },
      include: {
        job: {
          include: { company: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
