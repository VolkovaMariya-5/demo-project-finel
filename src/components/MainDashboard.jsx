import BoardCard from './BoardCard';
import './MainDashboard.scss';

function MainDashboard({ boards, onDeleteBoard }) {
  return (
    <main className="dashboard">
      <h2 className="dashboard__title">Мои доски</h2>

      <div className="dashboard__grid">
        {boards.map((board) => (
          <BoardCard key={board.id} board={board} onDelete={onDeleteBoard} />
        ))}
      </div>
    </main>
  );
}

export default MainDashboard;
