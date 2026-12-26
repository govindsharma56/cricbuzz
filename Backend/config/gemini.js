import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
 console.log("Gemini client initialized");
 dotenv.config();
 console.log("API KEY:", process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({
      
    apiKey: process.env.GEMINI_API_KEY
});

export default ai;