import express from "express";

const app = express();
app.use(express.json());

let requestCounter = 0;

function counter() {
    return (req, res, next) => {
        requestCounter +=1;
        console.log(`Request #${requestCounter}: ${req.method}: ${req.path}`);

        next();
    }
}
app.use(counter());

app.get("/about", (req, res) => {
    res.send("random about")
})

app.get("/", (req, res) => {
    res.send("welcome!")
})
app.listen(3000, ()=> {
    console.log("server up and running")
})