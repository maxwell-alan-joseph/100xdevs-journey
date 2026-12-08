const e = require('express');
const express = require('express');
const server = express();

server.use(express.json());

listOfTodos = [];


server.post("/todos", (req, res) => {
    try{
        listOfTodos.push(req.body);
        res.status(201).json({
            success: true, 
            message: "new todo added", 
            data: []
        })
    }catch (error) {
        res.status(400).json({
            success: false, 
            message: "invalid data",
            data: [error]
        })
    }
})

server.put("/todos/:id", (req, res) => {
    try {
        const index = req.params.id;
        const {id, description } = req.body;

        listOfTodos[index] = {
            id,
            description
        }

        res.status(202).json({
            success: true, 
            message: "todo has been updated", 
            data: listOfTodos[index]
        })
    } catch(error) {
        res.status(500).json({
            success: false, 
            message: "issue with the server", 
            data: [error]
        })
    }
})


server.get("/todos", (req, res) => {
   try{
    res.status(200).json ({
        success: true, 
        message: "fetched all todos", 
        data: [listOfTodos] 
    })
   }catch (error){
    res.status(500).json({
        success: false, 
        message: "error with server", 
        data: [error]
    })
   }
   
})


server.listen(3000, ()=> {
    console.log("server up and running")
})