const express = require('express');

const router = express.Router();

const courses = [
{ id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
{ id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }
];

router.get('/',(req,res)=>{
    console.log(' List all courses.')
    res.json(courses);
})

router.post('/',(req,res)=>{
    const {name, description} = req.body;
    const newCourse = {id:courses.length+1, name, description};
    courses.push(newCourse);
    res.status(201).json(newCourse);
})

module.exports = router;