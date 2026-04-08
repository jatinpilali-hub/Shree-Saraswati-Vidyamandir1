const mongoose =require("mongoose");



const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL,{})
        console.log("mongodb connected Successfully")
    }catch(error){
        console.log("mongodb connection failed", error.message)
        process.exit(1)
    }
}


module.exports = connectDB;