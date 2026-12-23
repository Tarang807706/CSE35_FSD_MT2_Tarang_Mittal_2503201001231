import CartItem from './CartItem';
import CartSummary from './CartSummary';

export default function Cart({ items, summary, onClose, onClear, ...actions }) {
  return (
    <aside className="cart">
      <div className="row"><h2>Your cart</h2><button onClick={onClose}>Close</button></div>
      {!items.length ? <p>Your cart is empty. Add a product to start.</p> : (
        <>
          <ul>{items.map((i) => <CartItem key={i.id} item={i} {...actions} />)}</ul>
          {summary && <CartSummary summary={summary} />}
          <button onClick={onClear}>Empty cart</button>
        </>
      )}
    </aside>
  );
}
