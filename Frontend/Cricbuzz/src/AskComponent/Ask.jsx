import React,{useState} from 'react'
import './ask.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Ask = () => {
    let navigate=useNavigate();
      let[question,setQuestion]=useState('')
      let[answer,setAnswer]=useState('');
      let[loading,setloading]=useState(false);
        const suggestions = [
    "Who is the top scorer?",
    "What is the current run rate?",
    "what is the score?",
    "Who is bowling right now?"
]; 
   let token=localStorage.getItem('token');
        async function handleQuestion(e){
             e.preventDefault();
             setloading(true);
             try {
                  let response=await axios.post('https://krikbuzz-backend-csw8.onrender.com/api/matches/demo/ask',{
                      question
                  },{
                    headers: {
            Authorization: `Bearer ${token}`
            }
              }) 
                 setAnswer(response.data.answer);
                 setQuestion('');
                 setloading(false)
                 
             } catch (error) {
                  console.log(error.message)
            if (error.response?.status === 401) {
        navigate('/signup');
    }
             }
              
        }
  return (
    <div className="fanAsk">
            <div className="fanAskHeader">
                <div>
                    <h2>⚡ Fan Ask</h2>
                    <p>Ask anything about this match</p>
                </div>
                <span className="aiBadge">AI POWERED</span>
            </div>

            <div className="askContent">
                <div className="aiMessage">
                    <span className="aiIcon">🤖</span>
                    <div>
                        <b>Match Assistant</b>
                        <p>
                            Hey! I'm your cricket assistant.
                            Ask me anything about the ongoing match.
                        </p>
                    </div>
                </div>

                <p className="suggestionTitle">Try asking</p>

                <div className="suggestions">
                      { suggestions.map((item,i)=>(
                         <button key={i} onClick={()=>setQuestion(item)}>{item}</button>
                      ))
                      }
                </div>
            </div>
            <form className="askInput" onSubmit={handleQuestion}>
                <input
                    type="text"
                    placeholder="Ask about this match..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                />
                <button type="submit" disabled={!question.trim()}>
                    ➤
                </button>
            </form>
               <div className="chatResponse">
    {loading && <p>AI is thinking...</p>}

    {answer && (
        <div className="aiMessage">
            <b>Match Assistant</b>
            <p>{answer}</p>
        </div>
    )}
</div>
        </div>
  )
}

export default Ask