import express from 'express';
import products from './routes/products.js';
import cart from './routes/cart.js';

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use('/products', products);
app.use('/cart', cart);

app.get('/images', async (req, res) => {
  const url = new URL(String(req.query.path ?? ''), 'https://cdn.dummyjson.com');
  if (url.origin !== 'https://cdn.dummyjson.com') return res.sendStatus(400);
  const img = await fetch(url);
  if (!img.ok) return res.sendStatus(404);
  res.type(img.headers.get('content-type') ?? 'image/webp');
  res.set('Cache-Control', 'public, max-age=86400');
  res.send(Buffer.from(await img.arrayBuffer()));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Server error' });
});

app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
