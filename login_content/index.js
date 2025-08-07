const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./db"); 

dotenv.config();
const bodyParser = require("body-parser");
const createUser = require("./src/user/register");
const loginUser = require("./src/user/login");
const UploadProduct = require("./src/uploads/uploads");
const GetProduct=require("./src/uploads/getProduct")

const app = express();

// ⬅️ Connect to MongoDB----
connectDB(); 


// CORS configuration
app.use(
  cors({
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(UploadProduct);

app.use(createUser);
app.use(loginUser);
app.use(GetProduct)
// Upload APIs

const port = process.env.PORT || 3001;

app.listen(port, () => console.log(`Server is running on port ${port}`));
