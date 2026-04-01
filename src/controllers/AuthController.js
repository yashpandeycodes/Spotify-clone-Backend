const userModel=require("../models/user.models");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
async function registerUsers(req,res){
    
   try{
    const {username,email,password,role}=req.body;

    if(!email || !email.includes("@")){
        return res.status(400).json({
            message:"incorrect email"
        })
    }

    const isUserRegistered=await userModel.findOne({$or:[
        {email:email},
        {username:username}
    ]});
    
    if(isUserRegistered){
        return res.status(400).json({
            message:"User already registered"
        })
    }

    const hash=await bcrypt.hash(password,10);
 
   const user=await userModel.create({
      username:username,
      email:email,
      password:hash,
      role:role
   })
 
   const token=jwt.sign({
    id:user._id,
    role:user.role
   },process.env.JWT_SECRET);

   res.cookie("token",token);

    return res.status(201).json({
    message:"user registered successfully"
   })

}catch(err){
    console.log(err);
    return res.status(500).json({
        message:"error"
    })
}}

async function loginUser(req,res){
    try{
        const {username,email,password}=req.body;
      
         if(!email || !email.includes("@")){
        return res.status(400).json({
            message:"incorrect email"
        })
    }

    const user=await userModel.findOne({
        $or:[
            {username:username},
            {email:email}
        ]
    })

    if(!user){
          return res.status(401).json({
            message:"user does not exist"
        })
    }
 
    const isPasswordCorrect=await bcrypt.compare(password,user.password);

    if(!isPasswordCorrect){
        return res.status(401).json({
            message:"Password invalid"
        })
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(201).json({
        message:"user login successful"
    })

    }catch(err){
        return res.status(500).json({
            message:"error in login"
        })
    }

}

async function logoutUser(req,res){
    res.clearCookie("token");

    res.status(201).json({
        message:"logout successful"
    })
}

module.exports={registerUsers,loginUser,logoutUser};