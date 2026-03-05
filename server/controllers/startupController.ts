import { Request, Response } from 'express';
import prisma from '../config/db';

export const getStartups = async (req: Request, res: Response) => {
  try {
    const startups = await prisma.startup.findMany({
      include: { profile: true, applications: true },
    });
    res.json(startups);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch startups' });
  }
};

export const createStartup = async (req: Request, res: Response) => {
  try {
    const { name, domain, description } = req.body;
    const startup = await prisma.startup.create({
      data: { name, domain, description },
    });
    res.status(201).json(startup);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create startup' });
  }
};

export const getStartupById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const startup = await prisma.startup.findUnique({
      where: { id },
      include: { profile: true, applications: true, teams: true },
    });
    if (!startup) return res.status(404).json({ error: 'Startup not found' });
    res.json(startup);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch startup' });
  }
};

export const updateStartup = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, domain, description } = req.body;
    const startup = await prisma.startup.update({
      where: { id },
      data: { name, domain, description },
    });
    res.json(startup);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update startup' });
  }
};
