import React, { useEffect, useReducer, useState } from 'react';
import { ShieldCheck, User } from 'lucide-react';
import { useUser } from '../../Context/UserContext';
import Otp from './Otp';
import useFetch from '../../Hooks/useFetch';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [role, setRole] = useState('participant'); // Default role
  const {currentState,setCurrentState,user} = useUser();
  const [email, setEmail] = useState("")
  const {loading,error,fetchData} = useFetch();
  const navigate = useNavigate()

  useEffect(() => {
      if(user) {
        if(user.role == "participant")
          navigate("/participantDashboard")
        else if(user.role == "organizer")
          navigate("/organizer")
      }  
  },[user])

    useEffect(() => {
        console.log(currentState);
        
    },[currentState])
    
    async function HandleSubmit() {
        const data = await fetchData("http://localhost:5000/api/otp/send", "POST",{email : email.trim(),role,currentState});
        console.log(data);
        if(data.success) {
            setCurrentState("otp")
        } else {
          alert(data.message)
        }
        
    }

  return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="text-3xl font-black text-primary tracking-tighter mb-2">
            Rommate<span className="text-text-main">.</span>
          </div>
          <h2 className="text-2xl font-bold text-text-main">{currentState == "Login" ? "Login" : "Create your account"}</h2>
          <p className="text-text-muted mt-2">Join us to start managing or attending events</p>
        </div>

        {/* Form Card */}
        <div className="bg-surface border border-surface-dark rounded-xl p-8 shadow-sm">
          {currentState == "otp" ? 
            <>
              <Otp email={email}/>
            </>: 
            <>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            
            
            {/* Name Input */}
            {/* <div>
              <label className="block text-sm font-semibold text-text-main mb-1.5">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full px-4 py-2.5 bg-app-bg border border-surface-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-muted/50"
              />
            </div> */}

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-text-main mb-1.5">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-4 py-2.5 bg-app-bg border border-surface-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-muted/50"
              />
            </div>

            {/* Password Grid */}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-main mb-1.5">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 bg-app-bg border border-surface-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-main mb-1.5">Confirm</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 bg-app-bg border border-surface-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div> */}

            {/* Role Selection */}

                {currentState !== "Login" && 
                <>
                
               
            <div>
              <label className="block text-sm font-semibold text-text-main mb-3">I want to join as:</label>
              <div className="grid grid-cols-2 gap-3">

                <button
                  type="button"
                  onClick={() => setRole('organizer')}
                  className={`py-3 px-4 rounded-lg border font-medium transition-all flex flex-col items-center gap-1 ${
                    role === 'organizer' 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-surface-dark bg-white text-text-muted hover:border-text-muted'
                  }`}
                >
                  <span className="text-lg"><ShieldCheck /></span>
                  <span className="text-sm">Organizer</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setRole('participant')}
                  className={`py-3 px-4 rounded-lg border font-medium transition-all flex flex-col items-center gap-1 ${
                    role === 'participant' 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-surface-dark bg-white text-text-muted hover:border-text-muted'
                  }`}
                >
                  <span className="text-lg"><User /></span>
                  <span className="text-sm">Participant</span>
                </button>
              </div>
            </div>
                   </>}
            {/* Register Button */}
            <button 
            disabled={loading}
            onClick={HandleSubmit}
            className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 mt-2">
              {loading ? "Loading ": currentState == "Login" ? "Login" : "Create Account"}
            </button>
            
          </form>

          {/* Footer Link */}
          {currentState !== "Login" ? 
          <>
            <p className="text-center text-sm text-text-muted mt-6">
            Already have an account?{' '}
            <span 
            onClick={() => setCurrentState("Login")}  
            className="text-primary font-bold hover:underline">Log in</span>
          </p>
          </> : 
          <>
            <p className="text-center text-sm text-text-muted mt-6">
            Donn't have an account ?{' '}
            <span
            onClick={() => setCurrentState("Register")}  
            className="text-primary font-bold hover:underline">Register</span>
            </p>
          </>}
        </>}

        </div>

        {/* Trust Badge */}
        <p className="text-center text-xs text-text-muted mt-8 uppercase tracking-widest font-semibold">
          Secure 256-bit SSL Encryption
        </p>
      </div>
    </div>
  );
};

export default Login;