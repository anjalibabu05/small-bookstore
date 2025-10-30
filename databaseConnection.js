const mongoose=require('mongoose');
// used to load environment variable from a filname called .env to our Node.js Application

require('dotenv').config();
connectString=process.env.connectionstring

// mongodbConnection
const ConnectDB= async ()=>
    {
        try{
        await mongoose.connect(connectString)
        console.log("Mongodb Connected Sucessfully")
    }
    catch(error){
               console.error("❌ MongoDB connection failed:", error.message);
               process.exit(1);
            //    stop the server when mongodb fails
    }}
    
module.exports=ConnectDB



    
    

