import express from "express";
const app = express();

app.use(express.json());
let requestCount = 0;

app.get("/", (req, res) => {
    res.json({
        
    })
})

app.listen(3000, () => {
    console.log("bun server started")
})