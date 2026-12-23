import { money } from '../api';

export default function ProductCard({ product: p, onAdd, onView }) {
  return (
    <article className="card">
      <button className="image" onClick={() => onView(p.id)} aria-label={`View ${p.title}`}>
        <img src={p.thumbnail} alt="" loading="lazy" />
      </button>
      <h2>{p.title}</h2>
      <p><strong>{money(p.price)}</strong> <small>{Math.round(p.discountPercentage)}% off in cart</small></p>
      <button className="primary" disabled={p.stock < 1} onClick={() => onAdd(p.id)}>
        {p.stock < 1 ? 'Out of stock' : 'Add to cart'}
      </button>
    </article>
  );
}
