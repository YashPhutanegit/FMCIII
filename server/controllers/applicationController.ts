import { Request, Response } from 'express';
import prisma from '../config/db';

export const getApplications = async (req: Request, res: Response) => {
  try {
    const applications = await prisma.application.findMany({
      include: { startup: true },
    });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
};

export const createApplication = async (req: Request, res: Response) => {
  try {
    const { startupId, pitchDeckUrl, financialsUrl } = req.body;
    const application = await prisma.application.create({
      data: { startupId, pitchDeckUrl, financialsUrl },
    });
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create application' });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const application = await prisma.application.update({
      where: { id },
      data: { status },
      include: { startup: true }
    });
    
    // Google Ecosystem Onboarding Automation
    if (status === 'SELECTED') {
      // Trigger automation (Google Docs, Gmail, Drive, Chat)
      // This would call services/googleService.ts
      console.log(`Triggering onboarding for ${application.startup.name}`);
    }
    
    res.json(application);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update application' });
  }
};
