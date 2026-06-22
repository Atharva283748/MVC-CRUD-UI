const express = require("express");
const methodOverride = require("method-override");
const { connectDB } = require("./db");
const { router } = require("./routes/productRoutes.js");

const app = express()

app.set("view engine","ejs")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))
app.use("/",router)

connectDB()

app.listen(3000,()=>{
    console.log("Server Running");
})