import express from 'express'
import { signupController,loginController } from '../Controller/authController.js';
let router=express.Router();
router.post('/auth/signup',signupController);
router.post('/auth/login',loginController);

export default router;
