
// fsd-task1-backend.js
// Backend containing ONLY Task 1 (Student Record Manager)

// Run:
// 1) npm init -y
// 2) npm install express cors
// 3) node fsd-task1-backend.js

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// -----------------------------
// TASK 1 — Student Record Manager
// -----------------------------
let students = [
  { id: 1, name: 'Amit', marks: 85 }
];
let nextStudentId = 2;

// GET /students → Return all students
app.get('/students', (req, res) => {
  res.json(students);
});

// POST /students → Add a new student
// Body: { name: "Rahul", marks: 92 }
app.post('/students', (req, res) => {
  const { name, marks } = req.body;
  if (!name || typeof marks !== 'number') {
    return res.status(400).json({ error: 'Invalid payload. Provide name (string) and marks (number).' });
  }
  const student = { id: nextStudentId++, name, marks };
  students.push(student);
  res.status(201).json(student);
});

// GET /students/:id → Return student by ID
app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

// Server Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Task 1 Server running on port ${PORT}`);
});
