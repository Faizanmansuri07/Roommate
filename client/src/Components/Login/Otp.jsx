import React, { useState } from 'react';
import useFetch from '../../Hooks/useFetch';
import {useNavigate} from "react-router-dom"

const Otp = ({email}) => {
    const [otp, setOtp] = useState("")
    const {error,loading,fetchData} = useFetch()

    const navigate = useNavigate()

    async function varifyOtp() {
      const data = await fetchData("http://localhost:5000/api/otp/verify", "POST", {email,otp});
      console.log(data);
      
      if(data.user.success) {
        if(data.user.role == "participant") 
          navigate("/participantDashboard")
      } else 
        navigate("/organizer")
    }

   return (
    <div className="space-y-5">
      <div className="text-center">
        <h3 className="text-xl font-bold">Enter OTP</h3>
        <p className="text-sm text-text-muted mt-1">
          Sent to {email}
        </p>
      </div>

      <input
        type="text"
        maxLength={6}
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className="w-full px-4 py-2.5 bg-app-bg border border-surface-dark rounded-lg text-center tracking-widest text-lg"
      />

      <button 
       onClick={varifyOtp}
      className="w-full bg-primary text-white py-3 rounded-lg font-bold">
        Verify OTP
      </button>
    </div>
  );
}

export default Otp;
