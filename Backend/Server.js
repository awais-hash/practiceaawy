require('dotenv').config();

const express = require("express");

const app = express();

app.get("/api/data",(req,res)=>{
    const data={
        message:"Hello, this is data from the server!"
    
    }
res.send(data);
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})
