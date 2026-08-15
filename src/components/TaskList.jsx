import React from 'react';
import TaskItem from './TaskItem';
import { CalendarCheck } from 'lucide-react';

const TaskList = ({ tasks, filter, onUpdate, onDelete }) => {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <CalendarCheck size={48} className="empty-icon" />
        <p>No tasks yet. Add one above!</p>
      </div>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No {filter} tasks found.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
