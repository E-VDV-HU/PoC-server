const express = require("express")
const app = express()
const port = process.env.PORT || 4000

app.get("/", (req, res) => {
    
})

const timeLog = (req, res, next) => {
    console.log("====")
    console.log("Time: ", Date.now());
    console.log("IP:", req.ip)
    next();
};

app.get("/RenderHealth", (req, res) => {
    res.json({status: "online"})
})

app.use("/api", (req,res) => {
    if (req.path === "/ask-review") {
        res.json({"it works?":"Yes it does!"})
    } else { 
        res.json({error:"Wrong use of this path you fucking donkey XD"})
    }
}) // app.use(express.json());

app.listen(port, "0.0.0.0", () => {
  console.log(`Example app listening on port ${port}`)
})

express.Router