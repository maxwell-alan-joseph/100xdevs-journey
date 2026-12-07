const express = require ("express");

const server = express();

let ListOfTodos = [] 

server.post("/todos", )
server.get("/todos", (req, res) => {
    res.send(ListOfTodos);
} )

server.listen(3000, () => {
    console.log("running succesfully")
})