const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
const filePath = path.join(__dirname, "data", "students.json");

function readStudents() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeStudents(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

app.get("/students", (req, res) => {
  const students = readStudents();
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const students = readStudents();
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

app.post("/students", (req, res) => {
  const students = readStudents();

  const newStudent = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    course: req.body.course
  };

  students.push(newStudent);
  writeStudents(students);

  res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const students = readStudents();
  const index = students.findIndex(s => s.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students[index] = {
    ...students[index],
    name: req.body.name,
    email: req.body.email,
    course: req.body.course
  };

  writeStudents(students);
  res.json(students[index]);
});

app.delete("/students/:id", (req, res) => {
  let students = readStudents();
  const newStudents = students.filter(s => s.id != req.params.id);

  if (students.length === newStudents.length) {
    return res.status(404).json({ message: "Student not found" });
  }

  writeStudents(newStudents);
  res.json({ message: "Student deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
