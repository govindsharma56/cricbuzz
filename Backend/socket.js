import { WebSocketServer } from "ws";
import Ball from './Model/BallModel.js'

let wss; 
function toMsg(ball) {
  const data = ball.toObject();
  data.type = 'ball';            
  return JSON.stringify(data);   
}
export function initSocket(server){
     wss=new WebSocketServer({ server, path: '/ws' });
       wss.on('connection', async (ws, req) => {
          console.log("WebSocket connection established");
        // URL READ 
              ws.on('close', (code, reason) => {
        console.log("Socket closed:", code, reason.toString());
    });

    ws.on('error', (err) => {
        console.log("Socket error:", err.message);
    });
    const params = new URL(req.url, 'http://localhost').searchParams;
    ws.matchId = params.get('matchId');      
    let last = Number(params.get('since')) || 0;    
    ws.queue = [];                          
    try {
      const missed = await Ball.find({ matchId: ws.matchId, seq: { $gt: last } }).sort({ seq: 1 });
      for (const b of [...missed, ...ws.queue]) {
        if (b.seq > last) {   
          ws.send(toMsg(b));  
          last = b.seq;     
        }
      }
      ws.queue = null;       
    } catch (error) {
          console.log("Socket DB Error:", error);
      ws.close();       
    }
  });
}

export function broadcast(ball) {
  wss?.clients.forEach(ws => {
    if (ws.matchId !== ball.matchId) return;        
    if (ws.queue) ws.queue.push(ball);                    
    else if (ws.readyState === 1) ws.send(toMsg(ball));   
  });
}

export function broadcastChat(msg) {
  wss?.clients.forEach(ws => {
    if (ws.matchId === msg.matchId && ws.readyState === 1) {
      ws.send(JSON.stringify({ type: 'chat', id: msg._id, name: msg.name, text: msg.text }));
    }
  });
}