const mongoose=require('mongoose');

async function connectDB(){
   try{ 
    await mongoose.connect(process.env.MONGO_URI);
    console.log("server is connect to DB")
   }
   catch(err){
    console.log("Error connecting to DB");
   }

}

module.exports=connectDB;