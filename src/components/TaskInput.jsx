import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TaskInput = ({ onAdd }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle('');
    }
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="btn-add">
        <Plus size={20} style={{ marginRight: '6px' }} /> Add
      </button>
    </form>
  );
};

export default TaskInput;
