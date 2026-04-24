import React from 'react';
import {useUser} from "../../Context/UserContext"
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Navbar = ({getCurrentState}) => {

  const {user,getUser,setUser} = useUser()
  const navigate = useNavigate()

    useEffect(() => {
      setUser(null)
        getUser();
      }, [])
  function handleNavigate() {
    if(user) {
    if(user.role == "participant") 
      navigate("/participantDashboard")
    else
      navigate("/organizer")
  } else {
    navigate("/")
  }
}


  return (
    <nav className="flex items-center justify-between px-[8%] py-5 bg-app-bg border-b border-surface-dark sticky top-0 z-50">
      <div className="text-2xl font-black text-primary tracking-tighter">
        Rommate<span className="text-secondary">.</span>
      </div>
      
      <ul className="hidden md:flex space-x-8 text-text-main font-medium">
        <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
        <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
        <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
      </ul>

      <div className="flex items-center space-x-4">
        {user ? 
        <>
           <button 
        value="Dashboard"
        onClick={handleNavigate}
        className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
          Dashboard
        </button>
        </> : 
        <>
         <button 
        value="Login"
        onClick={(e) => getCurrentState(e.target.value)}
        className="text-text-main font-semibold hover:text-primary transition-colors px-4 py-2">
          Login
        </button>
        <button 
        value="Register"
        onClick={(e) => getCurrentState(e.target.value)}
        className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
          Register
        </button>
        </>}
       
      </div>
    </nav>
  );
};

export default Navbar;