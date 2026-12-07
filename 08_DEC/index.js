const express = require("express")
const server = express();

server.use(express.json());

listOfTodos = [];

server.post("/todos", (req, res) => {
    listOfTodos.push(req.body);
    res.send("added a new TODO")
})
server.get("/todos", (req, res) => {
    res.send(listOfTodos)
})

server.listen(3000, ()=>{
    console.log("up and running")
})