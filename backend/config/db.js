import mongoose from 'mongoose';

const dbConnect=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    }catch(error){
        console.log("ERROR: ", error);
    }
}

export default dbConnect;