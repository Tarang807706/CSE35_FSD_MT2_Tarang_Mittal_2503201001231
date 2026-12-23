import { money } from '../api';

export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <li>
      <img src={item.thumbnail} alt="" />
      <div>
        <h3>{item.title}</h3>
        <p>{money(item.price)}</p>
        <button aria-label="Decrease quantity" disabled={item.quantity <= 1}
          onClick={() => onUpdate(item.id, item.quantity - 1)}>−</button>
        <span className="qty">{item.quantity}</span>
        <button aria-label="Increase quantity" disabled={item.quantity >= item.stock}
          onClick={() => onUpdate(item.id, item.quantity + 1)}>+</button>{' '}
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </li>
  );
}
