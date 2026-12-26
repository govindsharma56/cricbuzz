import '../SignupComponent/Signup.css';
import { useState } from 'react';
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
const Login= () =>  {
       let navigate=useNavigate()
                let[email,setEmail]=useState('');
                let[password,setPassword]=useState('');
          async function handleLogin(e){
                e.preventDefault();
                  if(email && password){
                              try {
                            let res=await axios.post('https://krikbuzz-backend-csw8.onrender.com/api/auth/login',{
                            email:email,
                            password:password,
                         
                         })
                              
                        toast.success(res.data.message)
                        localStorage.setItem('token', res.data.token);
                        navigate('/') 
                      } catch (error) {
                             toast.error(error.response?.data?.message || error.message)
                      }

                 }
                  }

  return (
    <div className="signup">
      <header>
        <h1>Krikbuzz Live</h1>
        <p>Login karke match join karo</p>
      </header>

      <form onSubmit={handleLogin}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" placeholder="Apna password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

        <button type="submit">Log in</button>
        <p className="switch">Signup if dont have account? <a href="/signup">Sign up</a></p>
      </form>
    </div>
  );
}
export default Login