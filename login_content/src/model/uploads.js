const mongoose = require("mongoose");

const UploadProduct = new mongoose.Schema({
  name: String,
  type: String,
  location: String,
  price: String,
  imageUrl: String,
 
});

const ProductSchema = mongoose.model("UploadProduct", UploadProduct);

module.exports = ProductSchema;
