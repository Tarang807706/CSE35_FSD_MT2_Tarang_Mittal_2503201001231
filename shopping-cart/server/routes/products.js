import { Router } from 'express';
import { getJson, clean } from '../dummyjson.js';

const router = Router();

router.get('/', async (req, res) => {
  const data = await getJson('/products?limit=0'); // 0 = all products
  res.json(data.products.map(clean));
});

// Must come before /:id, or "search" is treated as an id.
router.get('/search', async (req, res) => {
  const q = encodeURIComponent(String(req.query.q ?? ''));
  const data = await getJson(`/products/search?q=${q}&limit=0`);
  res.json(data.products.map(clean));
});

router.get('/:id', async (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: 'Invalid product id' });
  res.json(clean(await getJson(`/products/${req.params.id}`)));
});

export default router;
