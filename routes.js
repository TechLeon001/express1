
const { Router } = require('react-router-dom');
const task = require('./task');

const express = require('express');
const router = express.Router();


// create a new task

routes.post('/tasks',async(req,res)=>{
    try{
        const task = new Task(req.body);
        await task.save()
        res.status(200).send(task)

    }catch (error){
        res.status.status(400).send(error);
    }

});
module.exports = router;