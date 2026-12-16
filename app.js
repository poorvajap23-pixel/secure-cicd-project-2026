const express = require("express");

const app = express();
app.use(express.json());

let students = [
    { id: 1, name: "Poorvaj", branch: "CSE" },
    { id: 2, name: "Rahul", branch: "ISE" }
];

// Home route
app.get("/", (req, res) => {
    res.send("Secure CI/CD Pipeline - Application Running!");
});

// Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// Add student
app.post("/students", (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name,
        branch: req.body.branch
    };

    students.push(student);
    res.status(201).json(student);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});