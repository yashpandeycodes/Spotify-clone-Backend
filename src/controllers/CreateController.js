const createmodel=require("../models/create.models");
const userModel=require("../models/user.models");
const albumModel=require("../models/album.models");
const jwt=require("jsonwebtoken");
const SongtoUrl=require("../services/Songs");


async function createSong(req,res){

    if(!req.cookies.token){
         return res.status(409).json({
            message:"User not registered"
         })
    }

    
           const decoded=jwt.verify(req.cookies.token,process.env.JWT_SECRET);
   
           const user=await userModel.findOne({
               _id:decoded.id
           })
               if(!user  || (decoded.role)!=="artist"){
                   return res.status(401).json({
                       message:"unauthorised"
                   })
               }
       
            

    const result=await SongtoUrl(req.file.buffer);
    const song=result.url;

    const songs=await createmodel.create({
      song:song,
      title:req.body.title,
      artist:decoded._id
    })

 res.status(201).json({
        message:"song uploaded successfully",
        songs
    })
}

async function listenSongs(req,res){

    const token=req.cookies.token;
     if(!token){
             return res.status(401).json({
                message:"User not registered"
             })
        }
         try{
        const decoded=jwt.verify(req.cookies.token,process.env.JWT_SECRET);

        const user=await userModel.findOne({
            _id:decoded.id
        })
            if(!user){
                return res.status(401).json({
                    message:"unauthorised"
                })
            }
    
         }catch(err){
           return res.status(401).json({
            message:"Invalid token"
           })
         }

     
        const songs=await createmodel.find().populate("artist","username");

       res.status(200).json({
            message:"songs fetched successfully",
            songs
        })

}

async function createAlbum(req,res){
      if(!req.cookies.token){
         return res.status(409).json({
            message:"User not registered"
         })
    }

          try{
           const decoded=jwt.verify(req.cookies.token,process.env.JWT_SECRET);
   
           const user=await userModel.findOne({
               _id:decoded.id
           })
               if(!user  || (decoded.role)!=="artist"){
                   return res.status(401).json({
                       message:"unauthorised"
                   })
               }

               const album=await albumModel.create({
                title:req.body.title,
                musics:req.body.musics,
                artist:decoded.id
               })

               res.status(201).json({
                message:"album created successfully"
               })}catch(err){
                return res.status(500).json({
                    message:"Unauthorised"
                })
               }
       
}

async function getAlbum(req,res){

      if(!req.cookies.token){
         return res.status(409).json({
            message:"User not registered"
         })
    }

          try{
           const decoded=jwt.verify(req.cookies.token,process.env.JWT_SECRET);
   
           const user=await userModel.findOne({
               _id:decoded.id
           })
               if(!user){
                   return res.status(401).json({
                       message:"unauthorised"
                   })
               }

                 const albums=await albumModel.find().populate("artist","username email").populate("musics");

                 return res.status(200).json({
                    message:"Albums fetched successfully",
                    albums
                 })

             }catch(err){
                return res.status(500).json({
                    message:"Unauthorised"
                })
               }
       
}



module.exports={createSong,listenSongs,createAlbum,getAlbum};