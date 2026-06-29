import mongoose from 'mongoose'

export const connectToDb = async()=>{
   try {
    await mongoose.connect("mongodb://localhost:27017/FileDb");
    console.log("SuccessFully connected to database..");
   } catch (error) {
    console.log("Error while connecting to database..",error)
   }
}