const mongoose = require("mongoose");

const connectDB = ()=>{
    mongoose.connect("mongodb://localhost:27017/MVC_UI")
    .then(()=>{
        console.log("DB Connected");
    })
    .catch((err)=>{
        console.log("DB Connection Failed");
    })
}

module.exports = {connectDB}