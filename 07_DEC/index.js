const express = require ("express");
const server = express();

server.use(express.json());

const myLogger = function (req, res, next) {
    console.log("logged");
    console.log(req.method);
    
};

server.use(myLogger);


/* let ListOfTodos = [] */ 

/* server.post("/todos", (req, res) => {
    const id = req.body.id;
    const todo = req.body.todo;

    console.log(req.body);
}) */




server.get("/todos", (req, res) => {
    res.send("ListOfTodos");
} )

server.listen(3000, () => {
    console.log("running succesfully")
})