const express = require("express")
const app = express()
const port = process.env.PORT || 4000

//4 favicon
var express = require('express');
var favicon = require('serve-favicon');
var path = require('path');
app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));

//start of actual shit.
const timeLog = (req, res, next) => {
    console.log("====");
    console.log("Time: ", Date.now());
    console.log("IP:", req.ip);
    next();
};

app.get("/", (req, res) => {
    res.send("hi");
})


app.get("/RenderHealth", (req, res) => {
    res.json({status: "online"});
})

app.use("/api", (req,res) => {
    if (req.path === "/ask-review") {
        res.json({"it works?":"Yes it does!"});
    } else { 
        res.json({error:"Wrong use of this path you fucking donkey XD"});
    }
}) // app.use(express.json());

app.listen(port, "0.0.0.0", () => {
  console.log(`Example app listening on port ${port}`);
})