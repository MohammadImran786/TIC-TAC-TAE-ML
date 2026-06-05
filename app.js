const express=require("express");
const app=express();
const mongoose=require("mongoose");


app.listen(8080,()=>{
    console.log("server is listening on the port 8080");
})


app.get("/",(req,res)=>{
    res.send("Hi you are on the root");
});