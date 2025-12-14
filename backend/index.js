import express from "express";
import dotenv from "dotenv";
import dbConnect from './config/db.js';
dotenv.config();

const app=express();
const port=5000;


app.get('/',(req,res)=>{
    res.send("hello tanma is iron man");q
})

app.listen(port,()=>{
    console.log(`server is starting at port: ${port}`);
    dbConnect();

})