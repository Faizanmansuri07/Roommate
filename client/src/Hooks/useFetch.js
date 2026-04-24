import React, { useState } from "react";

function useFetch() {
    const [loading, setLoading] = useState(null)
    const [error, setError] = useState(null)

    async function fetchData(url, method = "GET", body = null, formData = false) {
        let options = {method,
             credentials: "include" 
        }
        if(body && method !== "GET") {
            if(formData) {
                options.body = body
            }   else {
                options.body = JSON.stringify(body)
                options.headers = {"Content-Type" : "application/json"}
            }
        }

        try {
            setLoading(true)
            const result = await fetch(url, options)
            setLoading(null)
            const data = await result.json();
            return data;   
        } catch (error) {
            setError(true)
        }
        finally {
            setLoading(null)
        }
    }


    return {loading,error, fetchData}
}

export default useFetch