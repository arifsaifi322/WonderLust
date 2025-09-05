const express = require("express");
const router =  express.Router();

// post all
router.get("/",(req,res)=>{
    res.send("Get All Posts (POSTS)")
})

// get by Id
router.get("/:id",(req,res)=>{
    res.send("Get Posts by Id (POST)")
})

// post 
router.post("/:id",(req,res)=>{
    res.send("Post Users ")    
})

// delete
router.delete("/:id",(req,res)=>{
    res.send("Delete Users")
})

module.exports = router;