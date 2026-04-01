require("dotenv").config();

const app=require("./src/App");
const connectdb=require("./src/db/db");




connectdb();

app.listen(3002,()=>{
    console.log("server started at port 3002");
})
