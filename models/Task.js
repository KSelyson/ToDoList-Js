const { type } = require("express/lib/response");
const mongoose = require("mongoose");

const Task = new mongoose.Schema({
    id: {type},
    titulo: {type: String, required: true, unique: true},
    descricao:{type: String, required: true},
    status:{type: Boolean}
})

module.exports = mongoose.model("Task", task);

let tasks = [];

const getTasks = () => tasks;

//const getById = to do

let index = 0;
const addTask = (title) => {
    const task = {
        id: index,
        title: title,
        finished: false
    }
    tasks.push(task)
    index ++;

}

module.exports = {getTasks, addTask}
