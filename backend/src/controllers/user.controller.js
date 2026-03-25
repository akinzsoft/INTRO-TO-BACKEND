import { User } from '../models/user.model.js';

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body; 
        
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }   

        const newUser = new User({
            username,
            email: email.toLowerCase(),
            password 
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            user: { id: newUser._id, email: newUser.email, username: newUser.username }
        });

    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const loginUser = async (req, res) => {     
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        // Fixed findone -> findOne
        const user = await User.findOne({
            email: email.toLowerCase(),
        });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        } 
        
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        res.status(200).json({
            message: "Login successful",
            user: { id: user._id, email: user.email, username: user.username }
        });
    } catch (error) {
        console.error("Error logging in:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}    

const logoutUser = async (req, res) => {
        try {
            // Implement logout logic (e.g., invalidate token, clear session)
             const {email} = req.body;
             const user = await User.findOne({
                email: email
             });
             if (!user) {
                return res.status(400).json({ message: "User not found" });
             }
             // Add logout logic here (e.g., invalidate token, clear session)
             res.status(200).json({ message: "Logout successful" });
        } catch (error) {
            console.error("Error logging out:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };

export { registerUser, loginUser, logoutUser };