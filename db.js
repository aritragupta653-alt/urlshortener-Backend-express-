const mongoose = require('mongoose');

const connectDB = async ()=>{
    mongoose.connect("mongodb://localhost:27017/shortener",{
        useNewUrlParser:true,
        useUnifiedTopology:true,
    }).then(()=>{
        console.log("Connected to MongoDB")
    }).catch((error)=>{
        console.log("Error connecting to MongoDB:",error.message)
    })
}

module.exports=connectDB;