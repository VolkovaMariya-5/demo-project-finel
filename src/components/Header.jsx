import './Header.scss';

function Header({ onAddClick }) {
  return (
    <header className="header">
      <div className="header__container">
        <h1 className="header__logo">MyBoards</h1>

        <nav className="header__nav">
          <button className="header__nav-btn header__nav-btn--add" onClick={onAddClick}>
            + Добавить
          </button>
          <button className="header__nav-btn">
            Доски
          </button>
          <button className="header__nav-btn">
            Профиль
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
