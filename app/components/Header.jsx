export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        📚 <span>BookNest</span>
      </div>

      <nav>
        <a href="#">Home</a>
        <a href="#">Books</a>
        <a href="#">Categories</a>
        <a href="#">About</a>
      </nav>
    </header>
  );
}