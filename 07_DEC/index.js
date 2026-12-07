const express = require ("express");
const server = express();

server.use(express.json());


let listOfTodos = [] 

server.post("/todos", (req, res) => {
    const id = req.body.id;
    const todo = req.body.todo;

    console.log(req.body);
})




server.get("/todos", (req, res) => {
    res.send("listOfTodos");
} )

server.listen(3000, () => {
    console.log("running succesfully")
})