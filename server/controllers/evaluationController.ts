import { Request, Response } from 'express';
import prisma from '../config/db';

export const createScorecard = async (req: Request, res: Response) => {
  try {
    const { applicationId, judgeId, remarks, scores } = req.body;
    // scores is an array of { criteriaId, score }
    
    let totalScore = 0;
    for (const s of scores) {
      const criteria = await prisma.evaluationCriteria.findUnique({ where: { id: s.criteriaId } });
      if (criteria) {
        totalScore += s.score * criteria.weight;
      }
    }
    
    const scorecard = await prisma.scorecard.create({
      data: {
        applicationId,
        judgeId,
        remarks,
        totalScore,
        scores: {
          create: scores.map((s: any) => ({
            criteriaId: s.criteriaId,
            score: s.score
          }))
        }
      },
      include: { scores: true }
    });
    
    res.status(201).json(scorecard);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create scorecard' });
  }
};

export const getScorecardById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const scorecard = await prisma.scorecard.findUnique({
      where: { id },
      include: { scores: { include: { criteria: true } } }
    });
    res.json(scorecard);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch scorecard' });
  }
};
