const express = require("express")
const server = express();

server.use(express.json());

listOfTodos = []

server.post("/todos", (req, res) => {
    try {
        listOfTodos.push(req.body);

        res.status(201).json({
            success: true, 
            message: "a new todo created", 
            data: []
        })
    }catch (error) {
        res.status(201).json({
            success: false, 
            message: "server issue while creating a new todo", 
            data: [error]
        })
    }
})

server.put("/todos/:index", (req, res) => {
    try {
        const index = req.params.index;
        const {description} = req.body

        listOfTodos[index] = { 
            description
        };

        res.status(202).json({
            success: true, 
            message: "updated a todo", 
            data: listOfTodos[index]
        })
    }catch (err) {
        res.status(500).json({
            success: false, 
            message: "server issue while updating a todo", 
            data: [err]
        })
    }
})

server.get("/todos", (req, res) => {
    try{
        res.status(200).json({
            success: true,
            message: "fetched all todos", 
            data: listOfTodos
        })
    } catch (err) {
        res.status(500).json({
            success: false, 
            message: "issue while fetching all the todos",
            data: [err]
        })
    }
})

server.delete("/todos/:index", (req, res) => {
    try{
        const index = req.params.index;
        const deleteTodo = listOfTodos.splice(index, 1)[0];

        res.status(200).json({
            success: true,
            message: "deleted a todo"
        })
    } catch (err) {
        res.status(500).json({
            success: falsk,
            message: "server crash"
        })
    }
})

server.listen(3000, () => {
    console.log("server up and running")
}) 