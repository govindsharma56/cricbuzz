import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
const AdminButton=()=> {
     let[loading,setLoading]=useState(false);

  let token=localStorage.getItem('token') 

  const bowl = async () => {
    try {
      let response=await axios.post('https://krikbuzz-backend-csw8.onrender.com/api/matches/demo/simulate',{}, {
        headers: { Authorization: `Bearer ${token}` },
      });
        setLoading(true)
        toast(response.data.message)
        setLoading(false)
    } catch (error) {
        console.log('nhi chal rhi api',error)
    }
  };

  return (
    <button style={{cursor:"pointer"}} onClick={bowl}>
      {loading ? 'Bowling...' : 'Bowl one ball'}
    </button>
  );
}
export default AdminButton;