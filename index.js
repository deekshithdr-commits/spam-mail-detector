const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(bodyParser.json());

// Get all tasks
app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    // SQLite stores booleans as 0 or 1, convert to proper booleans
    const tasks = rows.map(row => ({
      ...row,
      completed: !!row.completed
    }));
    res.json({ data: tasks });
  });
});

// Create a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  db.run('INSERT INTO tasks (title, completed) VALUES (?, ?)', [title, 0], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    // Fetch the newly created task
    db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err, row) => {
       if (err) {
         res.status(500).json({ error: err.message });
         return;
       }
       res.status(201).json({ data: { ...row, completed: !!row.completed } });
    });
  });
});

// Update a task (edit title or toggle completeness)
app.put('/api/tasks/:id', (req, res) => {
  const { title, completed } = req.body;
  const id = req.params.id;

  if (title === undefined && completed === undefined) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  let query = 'UPDATE tasks SET ';
  const params = [];
  
  if (title !== undefined) {
    query += 'title = ?, ';
    params.push(title);
  }
  if (completed !== undefined) {
    query += 'completed = ?, ';
    params.push(completed ? 1 : 0);
  }
  
  query = query.slice(0, -2); // Remove trailing comma and space
  query += ' WHERE id = ?';
  params.push(id);

  db.run(query, params, function(err) {
    if (err) {
       res.status(500).json({ error: err.message });
       return;
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    // Fetch the updated task
    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ data: { ...row, completed: !!row.completed } });
    });
  });
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully', id });
  });
});

app.listen(PORT, () => {
  console.log(`Server runing on port ${PORT}`);
});
