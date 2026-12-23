import { money } from '../api';

export default function CartSummary({ summary: s }) {
  return (
    <dl>
      <dt>Items</dt><dd>{s.totalItems}</dd>
      <dt>Subtotal</dt><dd>{money(s.subtotal)}</dd>
      <dt>Discount</dt><dd>−{money(s.discount)}</dd>
      <dt><strong>Total</strong></dt><dd><strong>{money(s.total)}</strong></dd>
    </dl>
  );
}
