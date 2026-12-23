import Logo from './Logo';
import SearchBar from './SearchBar';

export default function Header({ onSearch, onCart, count }) {
  return (
    <header>
      <Logo />
      <SearchBar onSearch={onSearch} />
      <button className="primary" onClick={onCart}>🛒 Cart ({count})</button>
    </header>
  );
}