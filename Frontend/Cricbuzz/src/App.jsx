import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Signup from './SignupComponent/Signup.jsx'
import Login from './LoginComponent/Login.jsx'
import Scoreboard from './ScoreLive/Scoreboard.jsx'
import Predict from './PredictComponent/Predict.jsx'
import Leader from './LeaderBoardComponent/Leader.jsx'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const App = () => {
  return (
    <div>
           <Routes>
            <ToastContainer position="top-right" autoClose={3000} />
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