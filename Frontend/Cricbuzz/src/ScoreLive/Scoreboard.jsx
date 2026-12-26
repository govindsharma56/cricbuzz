import React from 'react'
import './Scoreboard.css'
import axios from 'axios'
import { useEffect,useState } from 'react';
import Chat from '../ChatComponent/Chat';
import Ask from '../AskComponent/Ask';
import AdminButton from '../AdminButton';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
const Scoreboard = () => {
    let[match,setMatch]=useState();
    const [balls, setBalls] = useState([]);
    const navigate = useNavigate();
      async function getdata(){
           try {
                 let res=await axios.get('https://krikbuzz-backend-csw8.onrender.com/api/matches');
                      setMatch(res.data.matches);
           } catch (error) {
                toast.error(error.response?.data?.message || error.message);
           }
      }
    useEffect(()=>{
      getdata();
    },[])
     useEffect(()=>{
        const ws = new WebSocket('wss://krikbuzz-backend-csw8.onrender.com/ws?matchId=demo&since=0');
        ws.onmessage=(e)=>{
            const ball=JSON.parse(e.data);
            if (ball.type !== 'ball') return;
            setBalls((prev)=>[ball,...prev])
        }
         return () => ws.close();
     },[])
        
     const last = balls[0];
       function leaderBoard(){
            navigate('/leaderboard',{
                state:{
                    inning:last?.innings,
                     over: Math.floor(last?.legalBalls / 6),
                     score:last?.score
                }
            })
        }
  return (
       <div className="parentContainer">
          <div className="adminAction">
        <AdminButton />
        <Link to='/predict' state={{ innings: last?.innings, over: Math.floor(last?.legalBalls / 6) + 1 }}><button style={{cursor:"pointer"}}>
            Predict next over
        </button></Link>
         <button onClick={leaderBoard}>LeaderBoard</button>
    </div>
    <div className="board">
        <header>
            {match && match.map((m) => (
                <p key={m._id}>● {m.status} · {m.title}</p>
            ))}

            <h1>{last?.score}/{last?.wickets}</h1>

            <p>
                Innings {last?.innings} · Overs {
                    Math.floor(last?.legalBalls / 6)
                }.{last?.legalBalls % 6}
            </p>
        </header>
        <ul className="feed" aria-live="polite">
            {balls.map((b) => (
                <li key={b.seq} className={b.wicket ? 'wicket' : ''}>
                    <b>{b.over}.{b.ball}</b>
                    <span>{b.bowler} to {b.batsman}</span>
                    <b>{b.wicket ? 'OUT!' : b.extra || `${b.runs} run`}</b>
                </li>
            ))}
        </ul>
              <div className="chatContainer">
        <Chat />
    </div>
    </div>
        <Ask/>
</div>
  )
}

export default Scoreboard