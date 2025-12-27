import './BoardCard.scss';

function BoardCard({ board, onDelete }) {
  const { id, title, description, status, createdAt } = board;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(id);
  };

  const statusText = status === 'active' ? 'Активная' : 'Архивная';

  return (
    <article className={`board-card board-card--${status}`}>
      <div className="board-card__header">
        <h3 className="board-card__title">{title}</h3>
        <div className="board-card__actions">
          <span className={`board-card__status board-card__status--${status}`}>
            {statusText}
          </span>
          <button
            className="board-card__delete"
            onClick={handleDelete}
            aria-label="Удалить доску"
          >
            ×
          </button>
        </div>
      </div>

      <p className="board-card__description">{description}</p>

      <div className="board-card__footer">
        <time className="board-card__date" dateTime={createdAt}>
          {formatDate(createdAt)}
        </time>
      </div>
    </article>
  );
}

export default BoardCard;
