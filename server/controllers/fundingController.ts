import { Request, Response } from 'express';
import prisma from '../config/db';

export const createFunding = async (req: Request, res: Response) => {
  try {
    const { startupId, investorId, amount, fundingType } = req.body;
    const funding = await prisma.funding.create({
      data: { startupId, investorId, amount, fundingType },
    });
    res.status(201).json(funding);
  } catch (error) {
    res.status(500).json({ error: 'Failed to record funding' });
  }
};

export const getFunding = async (req: Request, res: Response) => {
  try {
    const funding = await prisma.funding.findMany({
      include: { startup: true, investor: true },
    });
    res.json(funding);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch funding records' });
  }
};
