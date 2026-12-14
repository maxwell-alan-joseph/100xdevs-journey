import { listen } from "bun";
import express from "express";
import { memoizer, success } from "zod";
const app = express();
app.use(express.json());

let listOfTodos = [];

app.get("/todo", (req, res) => {
    try {
        res.status(200).json({
            success: true, 
            message: "fetched all the todos",
            data: listOfTodos
        })
    }
    catch (err) {

        console.error("Error fetching todos:", err);

        res.status(500).json({
            success: false,
            message: "server issues while fetching the todos",
        })
    }
})

app.post("/todo", (req, res) => {
    try {

        const newTodo = req.body;
        listOfTodos.push(newTodo);

        res.status(201).json({
            success: true,
            message: "created todo sucesfully",
            data: newTodo
        })
    } catch (err) {
        console.error("error while creating a todo: "+err);
        res.status(500).json({
            success: false, 
            message: "server issue while creating a todo"
        })
    }
})

app.put("/todo/:index", (req, res) => {
    try {
        const index = req.params.index;
        const {_id, title, description} = req.body;

        listOfTodos[index] = {
            _id, title, description
        }
    
        res.status(200).json({
            success: true, 
            message: "edited the todo",
            data: listOfTodos[index]
        })
    } catch (err) {
        console.error("server error: " + err);
        res.status(500).json({
            success: false, 
            message: "server issue while editing the todo",
            
        })
    }
})

app.delete("/todo/:index", (req, res) => {
    try {
        const index = req.params.index;
        const deleteTodo = listOfTodos.splice(index, 1)[0];
        
        res.status(200).json({
            success: true, 
            message: "delete a todo", 
            data: deleteTodo
        })
    } catch (err) {
        console.error("server error : " + err ) 
        res.status(500).json({
            success: false, 
            message: "server issue while deleting"
        })
    }
})

app.listen(3000, () => {
    console.log("bun server")
})