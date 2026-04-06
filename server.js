const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

let students = [];

app.get('/students', async (req, res) => {
    res.json(students);
});

app.post('/students', async (req, res) => {
    const student = req.body;

    students.push(student);

    res.json({ message: "Student added" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});