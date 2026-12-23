import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => onSearch(text.trim()), 350); // debounce
    return () => clearTimeout(timer);
  }, [text, onSearch]);

  return (
    <input type="search" aria-label="Search products" placeholder="Search products"
      value={text} onChange={(e) => setText(e.target.value)} />
  );
}
