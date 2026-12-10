const express=require('express')
const mongoose=require('mongoose')
require('dotenv').config();




const app=express()

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to mongodbAtlas")
})
.catch((err)=>{
    console.log(err.message)
})

app.listen(process.env.PORT||3000,()=>{
    console.log(`Server is Running in the port ${process.env.PORT||3000}`)
})
