import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HomeLayout from './Components/Home/HomeLayout'
import { LogIn } from 'lucide-react'
import Login from './Components/Login/Login'
import {Routes, Route,Navigate} from "react-router-dom"
import ParticipantLayout from './Dashboard/Participant/components/ParticipantLayout'
import Overview from './Dashboard/Participant/Pages/Overview'
import MyTasks from './Dashboard/Participant/Pages/MyTasks'
import Profile from './Dashboard/Participant/Pages/Profile'
import ExploreEvents from './Dashboard/Participant/Pages/ExploreEvents'
import Chat from './Dashboard/Participant/Pages/Chat'
import JoinedEvents from './Dashboard/Participant/Pages/JoinedEvents'


import OrganizerLayout from './Dashboard/Organizer/Components/OrganizerLayout';
import O_Overview from './Dashboard/Organizer/Pages/Overview';
import O_Requests from './Dashboard/Organizer/Pages/JoinRequests';
import O_Tasks from './Dashboard/Organizer/Pages/ManageTasks';
import O_Chat from "./Dashboard/Organizer/Pages/Chat"
import O_Participants from "./Dashboard/Organizer/Pages/Participants"
import O_MyEvents from "./Dashboard/Organizer/Pages/MyEvents"

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<HomeLayout />} index/>
      <Route path="Login" element={<Login />}/> 
       <Route path="/participantDashboard" element={<ParticipantLayout />}>
          // <Route index element={<Navigate to="overview" replace />} />
          <Route index path="overview" element={<Overview />} />
          <Route path="joined" element={<JoinedEvents />} />
          <Route path="tasks" element={<MyTasks />} />
          <Route path="explore" element={<ExploreEvents />} />
          <Route path="chat" element={<Chat />} />
          <Route path="profile" element={<Profile />} />
        </Route>

           <Route path="/organizer" element={<OrganizerLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<O_Overview />} />
          <Route path="requests" element={<O_Requests />} />
          <Route path="tasks" element={<O_Tasks />} />
          <Route path='chat' element={<O_Chat />}/>
          <Route path='events' element={<O_MyEvents />} />
          <Route path='Participants' element={<O_Participants />} />
          {/* <Route path="analytics" element={<O_Analytics />} /> */}
          {/* <Route path="roles" element={<O_Roles />} /> */}
        </Route>
    </Routes>
    </>
  )
}

export default App
