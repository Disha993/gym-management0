require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");


const app = express();

connectDB();

app.use(express.json());

app.use("/api/auth",
require("./routes/authRoutes"));

app.use("/api/member", 
require("./routes/memberRoutes"));

app.listen(
process.env.PORT,
()=>{
console.log("Server Running");
});