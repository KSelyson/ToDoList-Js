const express = require("express");
const taskRoutes = require("./routes/taskRoute")
const bodyParser = require("body-parser")
const app = express();

app.use(bodyParser.json())
app.use("/", taskRoutes);

app.listen(3000, () =>{
    console.log("Servidor rodando)")
})