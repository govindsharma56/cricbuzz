import React from 'react'
import './Signup.css';
import { useState } from 'react';
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
const Signup = () => {
      let navigate=useNavigate();
        let [name,setName]=useState('');
        let[email,setEmail]=useState('');
        let[password,setPassword]=useState('');
        let[role,setRole]=useState('fan');
         async function signupSubmit(e){
              e.preventDefault();
                 if(name && email && password){
                      try {
                            let res=await axios.post('https://krikbuzz-backend-csw8.onrender.com/api/auth/signup',{
                            name:name,
                            email:email,
                            password:password,
                            role:role
                         })
                             
                        toast.success(res.data.message)
                        navigate('/login')
                      } catch (error) {
                             toast.error(error.message)
                      }

                 }
          }
  return (
    <div className="signup">
      <ToastContainer/>
      <header>
        <h1>Krikbuzz Live</h1>
        <p>Please Register to watch match live</p>
      </header>

      <form onSubmit={signupSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" value={name} placeholder="Enter name" onChange={(e)=>setName(e.target.value)}/>

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={email} placeholder="you@example.com" onChange={(e)=>setEmail(e.target.value)}/>

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={password} placeholder="Minimum 6 characters" onChange={(e)=>setPassword(e.target.value)} />

        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="fan">Fan</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" style={{cursor:"pointer"}}>Sign up</button>
        <p className="switch">Already have account please login <a href="/login">Log in</a></p>
      </form>
    </div>
  );
}
export default Signup