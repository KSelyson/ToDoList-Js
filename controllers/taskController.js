const taskModel = require("../models/Task")

//getAll
const getAllTasks = async(req, res) =>{
    try {
        const tasks = taskModel.getTasks()
        //envio de todas as tasks encontradas
        res.status(200).json(tasks);
    } catch (e) {
        res.status(500).json({message: "Erro ao buscar as atividades"})
    }
};

//getById
const getByIdTask = async(req, res) => {
    try {
        const { id } = req.params;
        const task = await taskModel.getTaskById(id);
        //tratamento para caso a task não seja encontrada
        if(!task) {
            return res.status(404).json({message: "Atividade não encontrada"})
        }
        //envio da task encontrada
        res.status(200).json(task);
    //captura de erros
    } catch (e) {
        res.status(500).json({message: "Erro ao buscar a atividade"})
    }
};

//post
const addTask = async(req, res) => {
    try {
        const { title } = req.body;
        taskModel.addTask(title);
        //envio de mensagem de sucesso
        res.status(201).json({message: "Atividade cadastrada"})
    //captura de erros
    } catch (e) {
        res.status(500).json({message: "Erro ao cadastrar a atividade"})
    }
}

//delete
const deleteTask = async(req, res) => {
    try {
        const { id } = req.params;
        taskModel.deleteTask(id);
        //envio de mensagem de delete bem sucedida
        res.status(204).json({message: "Atividade deletada"})
    //captura de exceção
    } catch (e) {
        res.status(500).json({message: "Erro ao deletar a atividade"})
    }
}

module.exports = {getAllTasks, addTask, deleteTask, getByIdTask}