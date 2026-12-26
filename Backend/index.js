import dotenv from 'dotenv';
import express from 'express'
import { startSimulator } from "./Controller/simulator.js";
dotenv.config();
import { connectDB } from './db.js';
import { initSocket } from './socket.js';
import authRoutes from './Routes/routes.js';
import ballRoutes from './Routes/ballRoutes.js';
import ChatRoute from './Routes/chatRoutes.js'
import PredictionRoute from './Routes/predictionRoute.js'

import http from 'http'
import cors from 'cors';
let app=express();
const server=http.createServer(app)
initSocket(server);
connectDB();
startSimulator();
app.use(cors({
    origin: 'https://lambent-moxie-bd1cf3.netlify.app',
    credentials: true
}));
app.use(express.json())
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api',authRoutes)
app.use('/api/matches',ballRoutes)
app.use('/api/matches',ChatRoute )
app.use('/api/matches', PredictionRoute)
server.listen(3000,()=>{
       console.log('server is running');
})