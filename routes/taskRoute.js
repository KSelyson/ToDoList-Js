const express = require("express")
const router = express.Router();
const taskController = require("../controllers/taskController")

router.get("/tasks", taskController.getAllTasks);
router.post("/tasks", taskController.addTask);

module.exports = router