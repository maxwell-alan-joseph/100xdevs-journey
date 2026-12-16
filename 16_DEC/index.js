import express from "express";
import zod from "zod";

const server = express();
server.use(express.json());;

server.get("/todo", (req, res) => {
    try {
        
    } catch(err) {
        
    }
})

server.listen(3000, () => {
    console.log("bun server started and running");
})