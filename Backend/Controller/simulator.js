import Ball from '../Model/BallModel.js'
import { broadcast } from '../socket.js';
const BATSMEN = ["Arjun","Kabir","Rohan","Vivaan","Ishan","Dev","Karan","Manav","Neil","Om","Yash"];
const BOWLERS = ["Sameer","Tarun","Harsh","Pranav","Zaid"];
const OUTCOMES = [0,0,0,1,1,1,1,2,2,3,4,4,6,"wide","noball","out"];
function pick(arr) {
  const random = Math.random();                   
  const index = Math.floor(random * arr.length);
  return arr[index];                          
}

export async function bowl() {
  const last = await Ball.findOne({ matchId: "demo" }).sort({ seq: -1 });  // last ball ka data nikala
  const inningsOver = last && (last.wickets >= 10 || last.legalBalls >= 120);
  const prev = !last || inningsOver ? { score: 0, wickets: 0, legalBalls: 0 } : last;
  const result = pick(OUTCOMES);
  const extra = result === "wide" || result === "noball" ? result : null;
  const wicket = result === "out";
  const runs = typeof result === "number" ? result : 0;
  const over = Math.floor(prev.legalBalls / 6) + 1;

  let newBall=await Ball.create({
    matchId: "demo",
    seq: (last?.seq ?? 0) + 1,
    innings: !last ? 1 : last.innings + (inningsOver ? 1 : 0),
    over,
    ball: (prev.legalBalls % 6) + 1,
    batsman: BATSMEN[Math.min(prev.wickets, 10)],
    bowler: BOWLERS[(over - 1) % 5],
    runs,
    extra,
    wicket,
    score: prev.score + runs + (extra ? 1 : 0),
    wickets: prev.wickets + (wicket ? 1 : 0),
    legalBalls: prev.legalBalls + (extra ? 0 : 1),
  });
     broadcast(newBall)
     
}

export async function startSimulator() {
  try {
    await bowl();
  } catch (error) {
    console.error(error.message);
  }
  setTimeout(startSimulator, 2000);
}