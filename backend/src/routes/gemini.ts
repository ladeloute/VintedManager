import { Router } from 'express';
import axios from 'axios';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(requireAuth);

router.post('/generate', async (req: AuthRequest, res) => {
  const { prompt, type } = req.body;
  try {
    // Example using a generic Gemini REST endpoint. Replace with actual endpoint and payload format.
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'No Gemini key' });

    const r = await axios.post('https://api.generativelanguage.googleapis.com/v1beta2/models/text-bison:generate',
      { prompt: { text: prompt } },
      { params: { key: apiKey } }
    );
    // adapt to actual Gemini response
    const out = r.data;
    res.json({ result: out });
  } catch (e: any) {
    console.error('Gemini error', e?.response?.data || e.message);
    res.status(500).json({ error: 'AI failed' });
  }
});

export default router;
