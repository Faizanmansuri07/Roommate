import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import RoleSection from './RoleSection';
import Events from './Events';
import Footer from './Footer';
import Features from './Features';
import { useUser } from '../../Context/UserContext';
import { useNavigate } from "react-router-dom"

const HomeLayout = () => {
    const {setCurrentState} = useUser();
    const navigate = useNavigate()

    function getCurrentState(state) {
        setCurrentState(state)
        navigate("/Login")
    }

    return (
         <div className="min-h-screen bg-surface font-sans text-slate-900">
            <Navbar getCurrentState={getCurrentState}/>
            <Hero />
            <Features />
            <RoleSection />
            <Events />

            <Footer />
        </div>
    );
}

export default HomeLayout;
