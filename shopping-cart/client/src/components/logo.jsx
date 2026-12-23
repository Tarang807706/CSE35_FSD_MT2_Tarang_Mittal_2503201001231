export default function Logo() {
  return (
    <h1 className="logo">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="12" fill="#ffb320" />
        <path d="M11 15h18l-2 16H13z" fill="#2b1650" />
        <path d="M15 17v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#2b1650" strokeWidth="2.5" />
        <path d="M16 23q4 4 8 0" fill="none" stroke="#ffb320" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>Basket</span>
    </h1>
  );
}