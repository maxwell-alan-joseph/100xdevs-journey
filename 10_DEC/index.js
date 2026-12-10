const express = require("express");
const zod = require("zod");
const app = express();

app.use(express.json());
const todoSchema = zod.object({
    id: zod.int().min(1).max(10),
    title: zod.string().min(3).max(50),
    description: zod.string().min(5).max(100)
})

listOfTodos = [];

app.get("/todo", (req, res) => {
    try {
        res.status(200).json({
            success: true, 
            message: "fetched all todos",
            data: listOfTodos
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "issue while fetching all the todos",
            data: err
        })
    }
})

app.post("/todo", (req, res) => {
    try {
        const result = todoSchema.safeParse(req.body)

        if(!result.success) {
            res.json({
                success: false, 
                message: "Invalid input", 
                errors: result.error.issues
            });
        }
        const validatedInput = result.data;
        listOfTodos.push(validatedInput)

        res.status(200).json({
            success: true, 
            message: "new todo added",
            data: validatedInput
        })
    } catch (err) {
        res.status(500).json ({
            success: false, 
            message: "server issue while adding a todo",
            data: err
        })
    }
})

app.put("/todos/:index", (req, res) => {
    try {
        const index = req.params.index;
        const result = todoSchema.safeParse(req.body);
        const validatedInput = result.data
        if(!result.success) {
            res.status(400).json({
                success: false, 
                message: "invalid data to update",
                data: validatedInput,
            })
        }

        listOfTodos[index] = { validatedInput }
        res.status(200).json({
            success: true, 
            message: "edited the todo",
            data: validatedInput 
        })
    } catch (err) {
        res.status(500).json({
            success: false, 
            message: "server issue while editing the todo",
            data: err
        })
    }
})

app.delete("/todos/:index", (req, res) => {
    try {
        const index = req.params.index;
        const deleteNote = listOfTodos.splice(index, 1)[0];

        res.status(200).json({
            success: true, 
            message: "deleted a todo",
            data: deleteNote
        })
    } catch (err) {
        res.status(500).json({
            success: true, 
            message: "server issue while deleting a todo",
            data: err
        })
    }
})
app.listen(3000);
