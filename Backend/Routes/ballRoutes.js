import express from 'express'
import { getMatches, getBalls,adminSimulator } from '../Controller/ballController.js';
import {wsAuth} from '../Middleware/auth.js'
import {adminOnly} from '../Middleware/adminOnly.js'
let router=express.Router();

router.get('/',getMatches);
router.get('/:id/balls',getBalls);
router.post('/:id/simulate',wsAuth,adminOnly,adminSimulator);

export default router;
