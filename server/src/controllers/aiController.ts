import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

// Simulated AI NLP logic for MVP (Keyword matching heuristic)
const calculateMatch = (userSkills: string[], jobSkills: string[]) => {
  if (!jobSkills.length) return { score: 100, strengths: userSkills, missing: [] };
  if (!userSkills.length) return { score: 0, strengths: [], missing: jobSkills };

  const normalizedUserSkills = userSkills.map(s => s.toLowerCase());
  const normalizedJobSkills = jobSkills.map(s => s.toLowerCase());

  let matches = 0;
  const strengths: string[] = [];
  const missing: string[] = [];

  normalizedJobSkills.forEach(reqSkill => {
    // Basic partial match algorithm
    const isMatch = normalizedUserSkills.some(userSkill => 
      userSkill.includes(reqSkill) || reqSkill.includes(userSkill)
    );

    if (isMatch) {
      matches++;
      strengths.push(reqSkill);
    } else {
      missing.push(reqSkill);
    }
  });

  const rawScore = (matches / jobSkills.length) * 100;
  // Apply a slight curve to make the MVP look realistic and encouraging
  const score = Math.min(Math.round(rawScore + (Math.random() * 10)), 100); 

  return { score, strengths, missing };
};


// @desc    Get AI Match Insights for a Job
// @route   GET /api/ai/match/:jobId
// @access  Private (Job Seeker)
export const getJobMatchAnalysis = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { jobId } = req.params;

    if (!userId) return res.status(401).json({ success: false, error: 'Not authorized' });

    const job = await prisma.job.findUnique({ where: { id: jobId } });
    if (!job) return res.status(404).json({ success: false, error: 'Job not found' });

    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) return res.status(404).json({ success: false, error: 'Profile not found. Please upload resume.' });

    // Ensure skills are arrays
    const userSkills = profile.skills || [];
    const jobSkills = job.skills || [];

    const analysis = calculateMatch(userSkills, jobSkills);

    // AI generated recommendations based on missing skills
    let recommendation = "Your profile is a strong match!";
    if (analysis.missing.length > 0) {
      recommendation = `To improve your chances, consider brushing up on: ${analysis.missing.slice(0, 3).join(', ')}.`;
    }
    if (analysis.score < 50) {
      recommendation = "This role might be a stretch. Focus on highlighting transferrable skills in your cover letter.";
    }

    res.status(200).json({
      success: true,
      data: {
        jobTitle: job.title,
        company: job.companyId, // Ideally fetch company name
        matchScore: analysis.score,
        strengths: analysis.strengths,
        missingSkills: analysis.missing,
        recommendation
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
