import mongoose from "mongoose";
const connectDB = async () => {
  console.log("MONGO_URI exists:", !!process.env.MONGO_URI);
  console.log(process.env.MONGO_URI);
  

  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected:", connection.connection.host);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};  

export default connectDB;
