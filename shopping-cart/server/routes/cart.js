import { Router } from 'express';
import { getJson, clean } from '../dummyjson.js';

const router = Router();
let cart = []; // in memory: resets when the server restarts

const isQty = (n) => Number.isInteger(n) && n > 0;
const fail = (res, status, error) => res.status(status).json({ error });

router.get('/', (req, res) => res.json(cart));

router.get('/summary', (req, res) => {
  let subtotal = 0, total = 0, totalItems = 0; // money in cents
  for (const i of cart) {
    const line = Math.round(i.price * 100) * i.quantity;
    subtotal += line;
    total += Math.round(line * (1 - i.discountPercentage / 100));
    totalItems += i.quantity;
  }
  res.json({
    uniqueItems: cart.length,
    totalItems,
    subtotal: subtotal / 100,
    discount: (subtotal - total) / 100,
    total: total / 100,
  });
});

router.post('/', async (req, res) => {
  const { productId, quantity = 1 } = req.body ?? {};
  if (!isQty(productId) || !isQty(quantity)) {
    return fail(res, 400, 'productId and quantity must be positive integers');
  }
  // Price and stock come from the source, never from the browser.
  const p = clean(await getJson(`/products/${productId}`));
  let item = cart.find((i) => i.id === p.id);
  const next = (item?.quantity ?? 0) + quantity;
  if (next > p.stock) return fail(res, 400, `Only ${p.stock} in stock`);

  if (item) item.quantity = next;
  else {
    const { id, title, price, discountPercentage, stock, thumbnail } = p;
    item = { id, title, price, discountPercentage, stock, thumbnail, quantity };
    cart.push(item);
  }
  res.status(201).json(item);
});

router.put('/:id', (req, res) => {
  const item = cart.find((i) => i.id === Number(req.params.id));
  const { quantity } = req.body ?? {};
  if (!item) return fail(res, 404, 'Item is not in the cart');
  if (!isQty(quantity)) return fail(res, 400, 'quantity must be a positive integer');
  if (quantity > item.stock) return fail(res, 400, `Only ${item.stock} in stock`);
  item.quantity = quantity;
  res.json(item);
});

router.delete('/:id', (req, res) => {
  const before = cart.length;
  cart = cart.filter((i) => i.id !== Number(req.params.id));
  if (cart.length === before) return fail(res, 404, 'Item is not in the cart');
  res.json(cart);
});

router.delete('/', (req, res) => {
  cart = [];
  res.json(cart);
});

export default router;
