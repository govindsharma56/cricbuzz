import React,{useEffect,useState} from 'react'
import './leader.css'
import { useLocation } from 'react-router-dom';
import axios from 'axios';
const Leader = () => {
       let location=useLocation();
         let {inning,over,score}=location.state|| {};
         let[players,setPlayer]=useState([]);
             async function getdata(){
                   try {
                    let response=await axios.get('https://krikbuzz-backend-csw8.onrender.com/api/matches/demo/leaderboard')
                  setPlayer(response.data.message);
                   } catch (error) {
                          console.log(error.message);
                   }

             }
               useEffect(()=>{
                     getdata();
               },[inning])
  
  return (
<div className="leaderboardPage">

        <div className="leaderboardHeader">
            <div>
                <h1>🏆 Leaderboard</h1>
                <p>Compete with other cricket fans!</p>
            </div>
            <span className="liveBadge">● LIVE RANKINGS</span>
        </div>

        <div className="overSummary">
            <h3>🏏 Latest Over Summary</h3>

            <div className="overDetails">
                <div>
                    <span>INNINGS</span>
                    <h2>{inning}</h2>
                </div>

                <div>
                    <span>CURRENT OVER</span>
                    <h2>{over}</h2>
                </div>
                <div>
                    <span>OVER SCORE</span>
                    <h2>{score} Runs</h2>
                </div>
            </div>
        </div>

        <div className="leaderboardCard">
            <div className="leaderboardTitle">
                <h2>Fan Rankings</h2>
                <span>⭐ Points</span>
            </div>

            <div className="topPlayers">
                {players.slice(0, 3).map((player) => (
                    <div className={`topPlayer rank${player.rank}`} key={player.id}>
                        <div className="playerRank">
                            {player.rank === 1 ? '🥇' :
                             player.rank === 2 ? '🥈' : '🥉'}
                        </div>

                        <div className="playerAvatar">
                            {player.name.charAt(0)}
                        </div>

                        <h3>{player.name}</h3>
                        <strong>{player.points} ⭐</strong>
                    </div>
                ))}
            </div>

            <div className="rankingList">
                {players.slice(3).map((player) => (
                    <div className="rankingRow" key={player.id}>
                        <span className="rankNumber">#{player.rank}</span>

                        <div className="playerAvatar smallAvatar">
                            {player.name.charAt(0)}
                        </div>

                        <strong>{player.name}</strong>

                        <span className="playerPoints">
                            {player.points} ⭐
                        </span>
                    </div>
                ))}
            </div>
        </div>

    </div>
  )
}

export default Leader