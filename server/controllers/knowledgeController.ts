import { Request, Response } from 'express';
import prisma from '../config/db';

export const createArticle = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    const userId = (req as any).user.id;
    const article = await prisma.knowledgeBase.create({
      data: { title, content, createdBy: userId },
    });
    res.status(201).json(article);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create article' });
  }
};

export const getArticles = async (req: Request, res: Response) => {
  try {
    const articles = await prisma.knowledgeBase.findMany({
      include: { author: true },
    });
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
};
