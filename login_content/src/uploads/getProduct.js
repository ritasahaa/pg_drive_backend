const express = require("express");
require("../config/login");
const pastrySchema = require("../model/uploads");
const cloudinary = require("../cloudinary/cloudinary");

const GetProduct = express();
GetProduct.get("/api/get/product", async (req, res) => {

  try {
    const getFile = await pastrySchema.find();
    console.log("data",getFile);
    res.status(200).json(getFile);  
    // console.log(fileStr);
  } catch (error) {
    // console.log(error);
    res.status(500).json({ mess: "failed" });
  }
});

module.exports = GetProduct;
