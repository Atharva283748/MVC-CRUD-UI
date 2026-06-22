const express = require("express");
const { getProducts, addProducts, updateProduct, deleteProduct, addForm, editForm } = require("../controllers/productController.js");

const router = express.Router();

router.get("/",getProducts);
router.post("/addProduct",addProducts);
router.put("/updateProduct/:id",updateProduct);
router.delete("deleteProduct/:id",deleteProduct);
router.get("/editForm/:id",editForm);
router.get("/addForm",addForm);

module.exports = {router}