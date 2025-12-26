import './Header.css';

function Header() {
  return (
    <header className="header">
      <h1>Кто</h1>
      <nav>
        <ul>
          <li><a href="#about">О нас</a></li>
          <li><a href="#portfolio">МахЧер</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;