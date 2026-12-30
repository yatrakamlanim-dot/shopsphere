type HeaderProps = {
  query: string;
  onQueryChange: (value: string) => void;
};

export default function Header({ query, onQueryChange }: HeaderProps) {
  return (
    <header>
      <a className="brand" href="/" aria-label="ShopSphere home">
        <span>Shop</span><strong>Sphere</strong>
      </a>
      <input
        className="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search products"
        aria-label="Search products"
      />
      <nav aria-label="Primary navigation">
        <a href="/products">Shop</a>
        <a href="/account">Account</a>
      </nav>
    </header>
  );
}
