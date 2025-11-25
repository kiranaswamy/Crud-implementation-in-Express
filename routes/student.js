const express = require('express');

const router = express.Router();

const students = [
{ id: 1, name: "Alice" },
{ id: 2, name: "Bob" },
{ id: 3, name: "Charlie" }
];

router.get('/',(req,res)=>{
    console.log(' List all students.');
    res.json(students);
})

router.post('/',(req,res)=>{
    const {name} = req.body;
    const newStudent = {id:students.length+1,name};
    students.push(newStudent);
    res.status(201).json(newStudent)
})

module.exports = router;