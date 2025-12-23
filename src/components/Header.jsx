import './Header.scss';

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <h1 className="header__logo">MyBoards</h1>

        <nav className="header__nav">
          <button className="header__nav-btn">
            Доски
          </button>
          <button className="header__nav-btn">
            Профиль
          </button>
          <button className="header__nav-btn">
            Выход
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
