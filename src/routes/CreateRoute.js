const songController=require("../controllers/CreateController");
const express=require("express");
const multer=require("multer");

const router=express.Router();
const uploads=multer({storage:multer.localStorage});




router.post("/create-song",uploads.single("song"),songController.createSong);

router.get("/listen",songController.listenSongs);

router.post("/create-album",songController.createAlbum);

router.get("/get-album",songController.getAlbum);

module.exports=router;

