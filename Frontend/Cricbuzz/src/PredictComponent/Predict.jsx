import React, { useEffect, useState } from 'react'
import './Predict.css'
import { useLocation } from 'react-router-dom';
import axios from 'axios';
const Predict = () => {
    let [budget, setBucket] = useState('');
    let [Over, Setover] = useState('')
    const location = useLocation();
      const [message, setMessage] = useState('');
    const { innings, over } = location.state || {};
    let token = localStorage.getItem('token')
    async function handlePredict() {
        try {
            let response = await axios.post(
                'https://krikbuzz-backend-csw8.onrender.com/api/matches/demo/predictions',
                {
                    innings,
                    over: Math.floor(over) + 1,
                    bucket: budget
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setMessage('Prediction saved successfully! 🎯');

        } catch (error) {
              console.log(error.message)
        }
    }
    useEffect(()=>{
       handlePredict();
    },[innings])


    return (
        <div>
            <div className="predictionContainer">

                <div className="predictionHeader">
                    <div>
                        <h2>🎯 Over Prediction</h2>
                        <p>Predict the next over's score!</p>
                    </div>
                    <span className="predictionBadge">FAN GAME</span>
                </div>

                <div className="predictionInfo">
                    <div>
                        <span className="infoLabel">CURRENT OVER</span>
                        <h3>{(Math.floor(over) + 1).toFixed(0)}</h3>
                    </div>
                </div>

                <div className="predictionQuestion">
                    <h3>How many runs will be scored in the next over?</h3>
                    <p>Choose your prediction</p>
                </div>

                <div className="predictionOptions">

                    <button className="predictionOption" onClick={() => setBucket('0-5')}>
                        <span className="optionIcon">🛡️</span>
                        <strong>0–5 Runs</strong>
                        <small>Low Scoring</small>
                    </button>

                    <button className="predictionOption" onClick={() => setBucket('6-10')}>
                        <span className="optionIcon">🏏</span>
                        <strong>6–10 Runs</strong>
                        <small>Medium Scoring</small>
                    </button>

                    <button className="predictionOption" onClick={() => setBucket('11+')}>
                        <span className="optionIcon">🔥</span>
                        <strong>11+ Runs</strong>
                        <small>High Scoring</small>
                    </button>

                </div>

                <button className="submitPrediction" onClick={handlePredict}>
                    Submit Prediction →
                </button>

                <div className="predictionFooter">
                    <span>🏆</span>
                    <p>Make the right prediction and climb the leaderboard!</p>
                </div>
                    {message && <p className="successMessage">{message}</p>}
            </div>
        </div>
    )
}

export default Predict