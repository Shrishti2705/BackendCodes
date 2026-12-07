import React from 'react'
import useAuthContext from '../contextAPI/useAuthContext'
const useAPI = () => {
    const authcontext=useAuthContext
    
    const api=axios.create({
        baseURL: "http://localhost:5173/api",
        withCredentials :true
    })

    api.interceptors.request.use(config=>{
        config.headers.Authorization=`Bearer ${authcontext.accessToken}`
        return config
    })
  return api
    
  
}

export default useAPI