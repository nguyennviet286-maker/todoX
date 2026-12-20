import mongoose from 'mongoose';

export const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
        console.log("Connect Successfully");
    } catch (error){
        console.log("Connect Unsuccessfully");
        process.exit(1);
    }
}