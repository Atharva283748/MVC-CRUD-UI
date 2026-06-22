const { productModel } = require("../models/productModel.js");

const getProducts = async (req,res) => {
    try {
        const products = await productModel.find();
        res.render("home",{products})
    } catch (error) {
        console.log(error)
    }
}

const addProducts = async (req,res) => {
    try {
        const {pname, price, category} = req.body;

        await productModel.create({pname,price,category});
        res.redirect("/")
    } catch (error) {
        console.log(error)
    }
}

const deleteProduct = async (req,res) => {
    try {
        await productModel.findByIdAndDelete(req.params.id);
        res.redirect("/")
    } catch (error) {
        console.log(error)
    }
}

const updateProduct = async (req,res) => {
    try {
        const {pname, price, category} = req.body;
        await productModel.findByIdAndUpdate(req.params.id,{pname, price, category});
        res.redirect("/")
    } catch (error) {
        console.log(error)
    }
}

const addForm = (req,res) => {
    try {
        res.render("addForm")
    } catch (error) {
        console.log(error)
    }
}

const editForm = async (req,res) => {
    try {
        const product = await productModel.findById(req.params.id)
        res.render("editForm",{product})
    } catch (error) {
        console.log(error)
    }
}

module.exports = {getProducts,addProducts,updateProduct,deleteProduct,addForm,editForm}