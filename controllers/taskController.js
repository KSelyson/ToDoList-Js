const taskModel = require("../models/Task")

//getAll
const getAllTasks = async(req, res) =>{
    const tasks = taskModel.getTasks()
    res.json(tasks);
};

//getById
const getByIdTask = (req, res) => {
};

//post
const addTask = (req, res) => {
    const { title } = req.body;
    taskModel.addTask(title);
    res.status(201).json({message: "Atividade cadastrada"})

}

module.exports = {getAllTasks, addTask}