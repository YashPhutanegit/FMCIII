import { Request, Response } from 'express';
import prisma from '../config/db';

export const createMentorAssignment = async (req: Request, res: Response) => {
  try {
    const { mentorId, startupId } = req.body;
    const assignment = await prisma.mentorAssignment.create({
      data: { mentorId, startupId },
    });
    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to assign mentor' });
  }
};

export const getMentorAssignments = async (req: Request, res: Response) => {
  try {
    const assignments = await prisma.mentorAssignment.findMany({
      include: { mentor: true, startup: true },
    });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch mentor assignments' });
  }
};
