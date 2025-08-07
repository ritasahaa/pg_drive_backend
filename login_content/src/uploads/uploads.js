const express = require("express");
require("../config/login");
const pastrySchema = require("../model/uploads");
const cloudinary = require("../cloudinary/cloudinary");

const UploadProduct = express();
UploadProduct.post("/api/upload/product", async (req, res) => {

  try {
    const fileStr = req.body.data;
    console.log("data",fileStr)
    const result = await cloudinary.uploader.upload(fileStr);
    console.log(result)
    const imageUrl = result.secure_url;

    // Create a new post document with the image URL
    const newCake = new pastrySchema({
      name: req.body.name,
      type:req.body.type,
      price: req.body.price,
      imageUrl: imageUrl,
      location: req.body.location,
 
    });
    await newCake.save();
    // console.log(newCake);
    res.status(200).json({ mess: "done" });
    // console.log(fileStr);
  } catch (error) {
    // console.log(error);
    res.status(500).json({ mess: "failed" });
  }
});

module.exports = UploadProduct;
