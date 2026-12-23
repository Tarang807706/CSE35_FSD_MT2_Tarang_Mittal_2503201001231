import { useEffect, useRef } from 'react';
import { money } from '../api';

export default function ProductModal({ product: p, onAdd, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);

  return (
    <dialog ref={ref} onClose={onClose}>
      <img src={p.images[0] ?? p.thumbnail} alt={p.title} />
      <h2>{p.title}</h2>
      <p>{p.description}</p>
      <p><strong>{money(p.price)}</strong>, rated {p.rating}, {p.stock} in stock</p>
      <button className="primary" disabled={p.stock < 1} onClick={() => { onAdd(p.id); onClose(); }}>Add to cart</button>{' '}
      <button onClick={onClose}>Close</button>
    </dialog>
  );
}
