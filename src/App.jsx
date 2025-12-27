import { useState } from 'react';
import Header from './components/Header';
import MainDashboard from './components/MainDashboard';
import AddBoardForm from './components/AddBoardForm';

function App() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: 'Рабочий проект',
      description: 'Основные задачи по разработке веб-приложения',
      status: 'active',
      createdAt: '2025-01-15',
    },
    {
      id: 2,
      title: 'Учеба',
      description: 'Домашние задания и курсовые работы',
      status: 'active',
      createdAt: '2025-01-20',
    },
    {
      id: 3,
      title: 'Личные дела',
      description: 'Список личных задач и напоминаний',
      status: 'active',
      createdAt: '2025-02-01',
    },
    {
      id: 4,
      title: 'Архив 2024',
      description: 'Завершенные проекты прошлого года',
      status: 'archived',
      createdAt: '2024-12-01',
    },
    {
      id: 5,
      title: 'Хобби',
      description: 'Идеи для творческих проектов',
      status: 'active',
      createdAt: '2025-02-10',
    },
    {
      id: 6,
      title: 'Старые заметки',
      description: 'Архивные заметки и черновики',
      status: 'archived',
      createdAt: '2024-06-15',
    },
  ]);

  const [isFormOpen, setIsFormOpen] = useState(false);

  // Добавление новой доски
  const handleAddBoard = (boardData) => {
    const newBoard = {
      id: Date.now(),
      title: boardData.title,
      description: boardData.description,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setBoards((prevBoards) => [...prevBoards, newBoard]);
    setIsFormOpen(false);
  };

  // Удаление доски по id
  const handleDeleteBoard = (id) => {
    setBoards((prevBoards) => prevBoards.filter((board) => board.id !== id));
  };

  return (
    <>
      <Header onAddClick={() => setIsFormOpen(true)} />
      <MainDashboard boards={boards} onDeleteBoard={handleDeleteBoard} />
      {isFormOpen && (
        <AddBoardForm
          onAdd={handleAddBoard}
          onCancel={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}

export default App;
