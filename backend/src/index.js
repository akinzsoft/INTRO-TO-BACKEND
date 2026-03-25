import dotenv from "dotenv";
//import express from "express"; // Fix 1: You must import express
import connectDB from "./config/database.js";
import app from "./app.js"; // Import the app from app.js
import path from "path";

dotenv.config({
    path: path.resolve(process.cwd(), ".env")
});

console.log("DEBUG: Your URL is:", process.env.MONGODB_URL);
// const app = express(); // Fix 2: You must initialize the app object

const startServer = async () => {
    try {
        await connectDB();
        
        // Fix 3: Standard app.on error listener
        app.on('error', (error) => {
            console.error('Server error:', error);
        });

        const port = process.env.PORT || 8000;
        app.listen(port, () => {
            console.log(`\n⚙️  Server is running on port: ${port}`);
        });

    } catch (error) {
        console.error("MONGODB connection failed !!! ", error);
        process.exit(1);
    }
};

// Fix 4: Call the function OUTSIDE of its own definition
startServer();
