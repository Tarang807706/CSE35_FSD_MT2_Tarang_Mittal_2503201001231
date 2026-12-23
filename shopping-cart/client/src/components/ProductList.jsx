import ProductCard from './ProductCard';

export default function ProductList({ products, loading, ...actions }) {
  if (loading) return <p className="note">Loading products…</p>;
  if (!products.length) return <p className="note">No products found. Try another search.</p>;
  return (
    <section className="grid">
      {products.map((p) => <ProductCard key={p.id} product={p} {...actions} />)}
    </section>
  );
}
