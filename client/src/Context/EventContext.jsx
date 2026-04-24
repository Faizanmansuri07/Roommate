import { createContext, useContext, useState,useEffect } from "react";
import useFetch from "../Hooks/useFetch";

const createEventContext = createContext()

export function EventProvider({children}) {
    const [events,setEvents] = useState([])
      const {loading,error,fetchData} = useFetch()
      useEffect(() => {
        getEvents();
      }, []);
    
      async function getEvents() {
        const data = await fetchData("http://localhost:5000/event/getAll", "get");
        if (data.success) {
          setEvents(data.events);
        } else {
          console.error("Error fetching events");
        }
      }
    
    return (
        <createEventContext.Provider value={{events,setEvents}}>
            {children}
        </createEventContext.Provider>
    )
}

export const useEvents = () => useContext(createEventContext)