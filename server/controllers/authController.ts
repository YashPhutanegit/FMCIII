import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../config/db';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export const googleAuth = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;
    // In a real app, verify the Google token using google-auth-library
    // const ticket = await client.verifyIdToken({ idToken: token, audience: CLIENT_ID });
    // const payload = ticket.getPayload();
    
    // Mocking Google Auth for preview
    const email = 'admin@fmciii.com';
    const name = 'Admin User';
    
    let user = await prisma.user.findUnique({ where: { email }, include: { role: true } });
    
    if (!user) {
      // Auto-create user
      let role = await prisma.role.findUnique({ where: { name: 'Admin' } });
      if (!role) {
        role = await prisma.role.create({ data: { name: 'Admin', description: 'Administrator' } });
      }
      user = await prisma.user.create({
        data: { email, roleId: role.id },
        include: { role: true }
      });
    }
    
    const jwtToken = jwt.sign({ id: user.id, email: user.email, role: user.role.name }, JWT_SECRET, { expiresIn: '1d' });
    
    res.json({ token: jwtToken, user: { id: user.id, email: user.email, role: user.role.name } });
  } catch (error) {
    res.status(500).json({ error: 'Authentication failed' });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const user = await prisma.user.findUnique({ where: { id: userId }, include: { role: true } });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};
