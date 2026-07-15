import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

// @desc    Setup Company for HR
// @route   POST /api/hr/company
// @access  Private (HR)
export const setupCompany = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ success: false, error: 'Not authorized' });

    const company = await prisma.company.create({
      data: { name, description }
    });

    // Link user to company
    await prisma.user.update({
      where: { id: userId },
      data: { companyId: company.id }
    });

    res.status(201).json({ success: true, data: company });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Post a new Job
// @route   POST /api/hr/jobs
// @access  Private (HR)
export const postJob = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, skills, location } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ success: false, error: 'Not authorized' });

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user?.companyId) {
      return res.status(400).json({ success: false, error: 'Please setup a company first' });
    }

    const job = await prisma.job.create({
      data: {
        title,
        description,
        skills,
        location,
        companyId: user.companyId
      }
    });

    res.status(201).json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get HR Dashboard Data (Jobs & Candidates)
// @route   GET /api/hr/dashboard
// @access  Private (HR)
export const getDashboardData = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, error: 'Not authorized' });

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user?.companyId) {
      return res.status(200).json({ success: true, data: { openRoles: 0, topMatches: 0, jobs: [] } });
    }

    const jobs = await prisma.job.findMany({
      where: { companyId: user.companyId },
      include: {
        applications: {
          include: { applicant: true }
        }
      }
    });

    let topMatches = 0;
    jobs.forEach(job => {
      job.applications.forEach(app => {
        if (app.matchScore && app.matchScore > 85) topMatches++;
      });
    });

    res.status(200).json({
      success: true,
      data: {
        openRoles: jobs.length,
        topMatches,
        jobs
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
