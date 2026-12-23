import SearchBar from './SearchBar';

export default function Header({ onSearch, onCart, count }) {
  return (
    <header>
      <h1>Basket</h1>
      <SearchBar onSearch={onSearch} />
      <button className="primary" onClick={onCart}>Cart ({count})</button>
    </header>
  );
}
