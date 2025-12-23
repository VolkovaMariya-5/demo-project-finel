import './MainDashboard.scss';

function MainDashboard({ boards }) {
  return (
    <main className="dashboard">
      <h2 className="dashboard__title">Мои доски</h2>

      <div className="dashboard__grid">
        {boards.map((board) => (
          <div key={board.id} className="board-card">
            <h3 className="board-card__title">{board.title}</h3>
            <p className="board-card__description">{board.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default MainDashboard;
