import React from 'react';

const TaskList = ({ tasks }) => (
  <div className="task-list">
    {tasks.length === 0 ? (
      <p>No tasks available</p>
    ) : (
      tasks.map((task, index) => (
        <div key={index} className="task">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))
    )}
  </div>
);

export default TaskList;

