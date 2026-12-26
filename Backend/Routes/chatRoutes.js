import express from 'express'
import { getchat,getAsk } from '../Controller/chatController.js';
import { wsAuth } from '../Middleware/auth.js';
let router=express.Router();
router.post('/:id/chat',wsAuth,getchat);
router.post('/:id/ask',wsAuth,getAsk);
export default router;
