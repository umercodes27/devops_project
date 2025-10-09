import React, { useState } from 'react';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

const Home = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  return (
    <div className="home">
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} />
    </div>
  );
};

export default Home;
