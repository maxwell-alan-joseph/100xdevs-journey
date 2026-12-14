import { listen } from "bun";
import express from "express";
import { success } from "zod";
const app = express();
app.use(express.json());

let listOfTodos = [];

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

app.listen(3000, () => {
    console.log("bun server")
})