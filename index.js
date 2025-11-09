const express = require('express');
const mongoose = require('mongoose');   
const router = require('./routes/url.js');
const connectDB = require('./db.js');

connectDB();
const Port =8000;
const app = express();
app.use(express.json())


app.use('/url',router);


app.listen(Port,()=>{
    console.log(`Server is runnning on port: ${Port}`)
})