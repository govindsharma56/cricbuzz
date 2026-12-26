import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Signup from './SignupComponent/Signup.jsx'
import Login from './LoginComponent/Login.jsx'
import Scoreboard from './ScoreLive/Scoreboard.jsx'
import Predict from './PredictComponent/Predict.jsx'
import Leader from './LeaderBoardComponent/Leader.jsx'
const App = () => {
  return (
    <div>
           <Routes>
            <Route path='/signup' element={<Signup></Signup>}/>
            <Route path='/login' element={<Login></Login>}/>
            <Route path='/' element={<Scoreboard></Scoreboard>}/>
            <Route path='/predict' element={<Predict></Predict>}/>
            <Route path='/leaderboard' element={<Leader></Leader>}/>
           </Routes>
    </div>
  )
}

export default App