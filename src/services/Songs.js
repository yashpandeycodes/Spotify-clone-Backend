const ImageKit=require("@imagekit/nodejs");


const imageKit =new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})
async function SongtoUrl(buffer){
    const result= await imageKit.files.upload({
        file:buffer.toString("base64"),
         fileName:"audio.mp3"
    })

    return result;
}

module.exports=SongtoUrl;

