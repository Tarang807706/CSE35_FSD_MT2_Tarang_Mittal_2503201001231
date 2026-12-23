import { useEffect, useState } from 'react';
import { api } from './api';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';

export default function App() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  const refreshCart = async () => {
    const [list, totals] = await Promise.all([api.cart(), api.summary()]);
    setItems(list);
    setSummary(totals);
  };

  // Run a cart action, then reload the cart from the server.
  const act = async (action) => {
    setError('');
    try { await action(); } catch (e) { setError(e.message); }
    try { await refreshCart(); } catch (e) { setError(e.message); }
  };

  useEffect(() => { refreshCart().catch((e) => setError(e.message)); }, []);

  useEffect(() => {
    let stale = false; // ignore replies to old searches
    setLoading(true);
    (query ? api.search(query) : api.products())
      .then((data) => !stale && setProducts(data))
      .catch((e) => !stale && setError(e.message))
      .finally(() => !stale && setLoading(false));
    return () => { stale = true; };
  }, [query]);

  const add = (id) => act(() => api.add(id));
  const view = (id) => api.product(id).then(setSelected).catch((e) => setError(e.message));

  return (
    <>
      <Header onSearch={setQuery} count={summary?.totalItems ?? 0} onCart={() => setOpen(!open)} />
      {error && <p className="error" role="alert">{error} <button onClick={() => setError('')}>Dismiss</button></p>}
      <main className={open ? 'layout cart-open' : 'layout'}>
        <ProductList products={products} loading={loading} onAdd={add} onView={view} />
        {open && (
          <Cart
            items={items}
            summary={summary}
            onClose={() => setOpen(false)}
            onUpdate={(id, qty) => act(() => api.update(id, qty))}
            onRemove={(id) => act(() => api.remove(id))}
            onClear={() => act(api.clear)}
          />
        )}
      </main>
      {selected && <ProductModal product={selected} onAdd={add} onClose={() => setSelected(null)} />}
    </>
  );
}
