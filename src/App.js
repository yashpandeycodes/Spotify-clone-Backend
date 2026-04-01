const express=require("express");
const cors=require("cors");
const cookieParser=require("cookie-parser");
const authRoutes=require("./routes/AuthRoutes");
const createRoutes=require("./routes/CreateRoute");

const app=express();

app.use(cors());
app.use(express.json());
 app.use(cookieParser());

 app.use("/api/auth",authRoutes);

 app.use("/api/songs",createRoutes);

module.exports=app;