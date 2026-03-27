import express from "express"
const app = express(); // create an express app
app.use(express.json()); // middleware to parse JSON bodies 

// Importing route handlers
import userRoutes from "./routes/user.route.js";   
import postRoutes from "./routes/post.route.js";

 
// routes declaration
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/posts', postRoutes);


app.use((req, res) => {
    console.log("404 Attempted Path:", req.originalUrl);
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found on this server!`
    });
});

// example route: http://localhost:8000/api/v1/users/register

export default app;