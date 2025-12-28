const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

let students = [];
let nextId = 1;

// REST endpoints
app.get('/students', (req, res) => {
  res.json(students);
});

app.post('/students', (req, res) => {
  const { name, course } = req.body;
  if (!name || !course) return res.status(400).json({ error: 'name and course required' });
  const student = { id: nextId++, name, course };
  students.push(student);
  res.status(201).json(student);
});

app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, course } = req.body;
  const s = students.find(x => x.id === id);
  if (!s) return res.status(404).json({ error: 'not found' });
  if (name) s.name = name;
  if (course) s.course = course;
  res.json(s);
});

app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = students.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  const deleted = students.splice(idx, 1)[0];
  res.json(deleted);
});

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
