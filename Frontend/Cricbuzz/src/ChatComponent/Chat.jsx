import './Chat.css';
import axios from 'axios'
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Chat=()=>{
    let navigate=useNavigate();
    let[msg,setMsg]=useState('');
    let[message,setMessage]=useState([])
    let token = localStorage.getItem('token');
      async function handleSubmit(e){
          e.preventDefault()
          try {
               let response=await axios.post('https://krikbuzz-backend-csw8.onrender.com/api/matches/demo/chat',{
                 message:msg
               },{
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
           setMsg('')         

          } catch (error) {
                 console.log(error.message)
                  if (error.response?.status === 401) {
        navigate('/signup');
    }
          }
      }
      useEffect(() => {
    const ws = new WebSocket('wss://krikbuzz-backend-csw8.onrender.com/ws?matchId=demo&since=0');
           
          ws.onopen = () => {
        console.log("Chat WebSocket Connected");
    };

    ws.onclose = (event) => {
        console.log("Chat WebSocket Closed:", event.code, event.reason);
    };

    ws.onerror = (error) => {
        console.log("Chat WebSocket Error:", error);
    };
    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.type === 'chat') {
            setMessage(prev => [...prev, data]);
        }
    };

    return () => ws.close();
}, []);
  return (
    <section className="chat">
      <h2>Fan chat</h2>
      <ul>
        {message.map((m) => (
          <li key={m.id}><b>{m.name}</b>{m.text}</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input aria-label="Message" placeholder="Message " maxLength={300} value={msg} onChange={(e)=>setMsg(e.target.value)}/>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
export default Chat;