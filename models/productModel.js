const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    pname:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    category:{
        type:String,
        enum:["ELECTRONICS","FOOD","TOYS"],
        required:true
    }
})

const productModel = mongoose.model("product",productSchema);

module.exports = {productModel}