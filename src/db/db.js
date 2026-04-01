const { JsonWebTokenError } = require("jsonwebtoken");
const mongoose=require("mongoose");

async function connectdb(){
    try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
    }catch(err){
        console.log("Database not connected",err);
    }
}

module.exports=connectdb;
