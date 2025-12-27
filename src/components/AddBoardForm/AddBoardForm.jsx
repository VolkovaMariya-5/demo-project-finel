import { useState } from 'react';
import './AddBoardForm.scss';

function AddBoardForm({ onAdd, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle('');
    setDescription('');
  };

  return (
    <div className="add-board-form-overlay" onClick={onCancel}>
      <form
        className="add-board-form"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="add-board-form__title">Новая доска</h3>

        <div className="add-board-form__field">
          <label htmlFor="board-title">Название</label>
          <input
            id="board-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введите название доски"
            autoFocus
          />
        </div>

        <div className="add-board-form__field">
          <label htmlFor="board-description">Описание</label>
          <textarea
            id="board-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Краткое описание доски"
            rows={3}
          />
        </div>

        <div className="add-board-form__actions">
          <button type="button" className="add-board-form__btn add-board-form__btn--cancel" onClick={onCancel}>
            Отмена
          </button>
          <button type="submit" className="add-board-form__btn add-board-form__btn--submit" disabled={!title.trim()}>
            Создать
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddBoardForm;
