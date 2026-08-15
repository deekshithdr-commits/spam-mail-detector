import React, { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleToggle = () => {
    onUpdate(task.id, { completed: !task.completed });
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() && editTitle !== task.title) {
      onUpdate(task.id, { title: editTitle.trim() });
    } else {
      setEditTitle(task.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div className="task-item">
      <div className="task-content">
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            className="checkbox"
            checked={task.completed}
            onChange={handleToggle}
          />
          <Check className="check-icon" size={16} strokeWidth={3} />
        </label>
        
        {isEditing ? (
          <input
            type="text"
            className="task-edit-input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className={`task-text ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <button className="btn-icon" onClick={handleSaveEdit} title="Save">
            <Check size={18} />
          </button>
        ) : (
          <button className="btn-icon" onClick={() => setIsEditing(true)} title="Edit">
            <Pencil size={18} />
          </button>
        )}
        <button className="btn-icon delete" onClick={() => onDelete(task.id)} title="Delete">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
