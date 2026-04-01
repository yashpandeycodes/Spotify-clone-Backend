const mongoose=require("mongoose");

const createschema=new mongoose.Schema({
    song:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel",
        required:true
    }
})

const createmodel=mongoose.model("create",createschema);

module.exports=createmodel;