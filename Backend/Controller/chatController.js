import Chat from '../Model/ChatModel.js';
import User from '../Model/UserModel.js';
import { broadcastChat } from '../socket.js';
import ai from '../config/gemini.js';
import Ball from '../Model/BallModel.js';
  const hits = new Map();
export const getchat = async(req, res) => {

    let { message } = req.body;
    let id=req.params.id;
    let prompt = `You are a content moderation system. Analyze the following message and detect whether it contains any abusive, offensive, vulgar, hateful, or insulting language.
Rules:
1. If the message contains any abusive, vulgar, hateful, or insulting language, return exactly: BLOCK
2. Otherwise, return exactly: PASS
3. Do not provide any explanation or additional text.
4. Return only one word: BLOCK or PASS.

Message: "${message}"`
            const now = Date.now();
    const recent = (hits.get(req.user.id) || []).filter(t => now - t < 10000);
    if (recent.length >= 5) return res.status(429).json({ message: '10 second mein sirf 5 messages' });
    hits.set(req.user.id, [...recent, now]);
          try {
               const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt
             });
               console.log("Gemini response:", response.text);
            if(response.text=='BLOCK'){
                  return res.status(422).json({message:'Message blocked'})
            }
                  const user = await User.findById(req.user.id);
                  const msg = await Chat.create({ matchId: id, name: user.name, text:message  });
                  broadcastChat(msg);
                  return res.status(201).json(msg);
             
          } catch (error) {
               console.log("CHAT ERROR:", error);
                return res.status(500).json({
        message: error.message
          });
          }
}         

export const getAsk=async(req,res)=>{
          let{question}=req.body;
          let id=req.params.id
            let prompt=`Classify the cricket question (English/Hindi/Hinglish). Reply with only one label:
SCORE, OVERS, RUN_RATE, TOP_SCORER, TOP_BOWLER, or NONE for anything else.
Question: "${question}"` 
      try {
             const last = await Ball.findOne({ matchId: 'demo' }).sort({ seq: -1 });
    if (!last) return res.json({ answer: 'Match abhi shuru nahi hua.' });
    const balls = await Ball.find({ matchId: 'demo', innings: last.innings });
              const runs = {}, wickets = {};
    for (const b of balls) {
      runs[b.batsman] = (runs[b.batsman] || 0) + b.runs;
      wickets[b.bowler] = (wickets[b.bowler] || 0) + (b.wicket ? 1 : 0);
    }
    const top = obj => Object.entries(obj).sort((a, b) => b[1] - a[1])[0];
    const [bat, batRuns] = top(runs);
    const [bowl, bowlWkts] = top(wickets);

       const stats = {
      SCORE: `Score ${last.score}/${last.wickets} hai`,
      OVERS: `${Math.floor(last.legalBalls / 6)}.${last.legalBalls % 6} overs ho gaye`,
      RUN_RATE: `Run rate ${last.legalBalls ? (last.score * 6 / last.legalBalls).toFixed(2) : 0} hai`,
      TOP_SCORER: `${bat} top scorer hai, ${batRuns} runs`,
      TOP_BOWLER: bowlWkts ? `${bowl} ke ${bowlWkts} wickets hain` : 'Abhi koi wicket nahi gira',
    };
           const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash',
            contents: prompt
             });
              const answer = stats[response.text?.trim()] || "I can't answer that from the match data";
    res.json({ answer });
            
      } catch (error) {
            res.status(500).json({ message: "can't answer right now" });
      }

}