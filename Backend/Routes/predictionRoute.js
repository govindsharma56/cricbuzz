import express from 'express'
import { prediction,getPrediction } from '../Controller/predictionController.js';
import { wsAuth } from '../Middleware/auth.js';
let router=express.Router();
router.post('/:id/predictions',wsAuth,prediction)
router.get('/:id/leaderboard',getPrediction)

export default router;