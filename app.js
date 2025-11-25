const express = require('express');

const app= express();
app.use(express.json())

const studentRouter = require('./routes/student');
const homeRouter = require('./routes/home')
const courseRouter = require('./routes/course')

app.use('/students', studentRouter);
app.use('/',homeRouter);
app.use('/courses', courseRouter);

app.use((req,res)=>{
    res.status(404).send('404 - Page Not Found')
})

app.listen(3000,()=>{
    console.log('server is running on port 3000');
})