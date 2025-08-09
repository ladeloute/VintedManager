import { Router } from 'express';
import { prisma } from '../prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(requireAuth);

router.get('/', async (req: AuthRequest, res) => {
  const items = await prisma.item.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' } });
  res.json(items);
});

router.post('/', async (req: AuthRequest, res) => {
  const payload = req.body;
  const it = await prisma.item.create({ data: { ...payload, userId: req.user.id } });
  res.json(it);
});

router.put('/:id', async (req: AuthRequest, res) => {
  const id = req.params.id;
  const data = req.body;
  const it = await prisma.item.update({ where: { id }, data });
  res.json(it);
});

router.delete('/:id', async (req: AuthRequest, res) => {
  const id = req.params.id;
  await prisma.item.delete({ where: { id } });
  res.json({ ok: true });
});

export default router;
