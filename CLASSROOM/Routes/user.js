const express = require("express");
const route = express.Router();

// get all
route.get("/user",(req,res)=>{
    res.send("Get All Users (USERS)")
})

// get by Id
route.get("/user/:id",(req,res)=>{
    res.send("Get Users by Id (USERS)")
})

// post 
route.post("/user/:id",(req,res)=>{
    res.send("Post Users ")    
})

// delete
route.delete("/user/:id",(req,res)=>{
    res.send("Delete Users")
})

module.exports = route;