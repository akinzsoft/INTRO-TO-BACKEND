import {Router} from 'express';
import { registerUser} from '../controllers/user.controller.js';   
import { loginUser } from '../controllers/user.controller.js'; 
import { logoutUser } from '../controllers/user.controller.js';
const router = Router();
router.route('/register').post(registerUser); // Route for user registration
router.route('/login').post(loginUser); // Route for user login 
router.route('/logout').post(logoutUser); // Route for user logout
export default router;