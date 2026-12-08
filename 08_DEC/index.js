const express = require("express");
const zod = require("zod");

const server = express();
const todoSchema = zod.object({
    _id: zod.int().min(1).max(10),
    title: zod.string().min(3).max(13),
    description: zod.string().min(5).max(100),
    completed: zod.boolean()
})

server.use(express.json());
listOfTodos = []

server.get("/todos", (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: "fetched all todos", 
            data: listOfTodos
        })
    } catch (err){
        res.status(500).json({
            success: false,
            message: "issues while fetching the todos",
            data: [err]
        })
    }
}) 

server.post("/todos", (req, res) => {
    try{
        const result = todoSchema.safeParse(req.body);
        if(!result.success){
            return res.status(400).json({
                success: false,
                message: "invalid input",
                errors: result.error.issues 
            })
        }
        const validatedInput = result.data
        listOfTodos.push(validatedInput);

        res.status(201).json({
            success: true, 
            message: "todo added", 
        })
    } catch(err){
        res.send(500).json({
            success: true, 
            message: "issue while adding a todo",
            data:[err]
        })
    }
})

server.put("/todos/:index", (req, res)=> {
    try{
        const index = req.params.index;
        const {_id, title, description } = req.body;
        //extracted the parameters and the index how exactly to edit it ? 

        listOfTodos[index] = {
            _id,
            title, 
            description
        }

        res.status(200).json({
            success: true, 
            message: "edited the todo",
            data: listOfTodos[index]
        })

    }catch (err){
        res.status(500).json({
            success: false, 
            message: "issue while edited the todo",
            data: [err]
        })
    }
})

server.delete("/todos/:index", (req, res)=> {
    try {
        const index = req.params.index;
        const deleteTodo = listOfTodos.splice(index, 1)[0];
        res.status(200).json({
            success: true, 
            message: "deleted a todo",
            data: deleteTodo
        })
    } catch (err) {
        res.status(500).json({
            success: false, 
            message: "issue while deleting the todo",
            data: [err]
        })
    }
})

server.listen(3000, () => {
    console.log('server up and running')
})