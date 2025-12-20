function Header() {
  return (
    <header className="bg-slate-800 text-white px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">MyBoards</h1>

        <nav className="flex gap-4">
          <button className="text-gray-300 hover:text-white transition">
            Доски
          </button>
          <button className="text-gray-300 hover:text-white transition">
            Профиль
          </button>
          <button className="text-gray-300 hover:text-white transition">
            Выход
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
