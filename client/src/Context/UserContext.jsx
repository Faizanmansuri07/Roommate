import { createContext, useContext, useMemo, useState, useEffect } from "react";
import useFetch from "../Hooks/useFetch";
const createUserContext = createContext();


export function UserContextProvider({children}) {
    const [currentState, setCurrentState] = useState("Register");
    const {loading,error,fetchData} = useFetch();
    const [user, setUser] = useState()

      useEffect(() => {
        getUser();
      }, [])
    
      async function getUser() {
            const data = await fetchData("http://localhost:5000/api/user/getUser","POST",null, true);
            if(data.success) {
            setUser(data.user)

            } 
      }
    return(
        <createUserContext.Provider value={{setCurrentState, currentState, user, setUser,getUser}}>
            {children}
        </createUserContext.Provider>
    )
} 

export const useUser = () => useContext(createUserContext);