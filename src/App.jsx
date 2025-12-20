import { useState } from 'react';
import Header from './components/Header';
import MainDashboard from './components/MainDashboard';

function App() {
  const [boards] = useState([
    { id: 1, title: 'Мой проект', description: 'Описание проекта' },
    { id: 2, title: 'Учеба', description: 'Домашние задания' },
    { id: 3, title: 'Новый проект', description: 'Список задач' },
    { id: 4, title: 'Мой проект', description: 'Описание проекта' },
    { id: 5, title: 'Учеба', description: 'Домашние задания' },
    { id: 6, title: 'Новый проект', description: 'Список задач' },
  ]);

  return (
    <>
      <Header />
      <MainDashboard boards={boards} />
    </>
  );
}

export default App;
