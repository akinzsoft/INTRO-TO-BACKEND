import mongoose from "mongoose";
const connectDB = async () => {

    try {
    // 1. Use backticks for the URL
    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}`);
    
    // 2. Use backticks for the multi-line console log
    console.log(`\n MongoDB connected!!! DB HOST: ${connectionInstance.connection.host}`);
} catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1); 
}
}
export default connectDB;