import { createContext, useContext,useState } from "react";

const AuthContext=createContext()

export function AuthProvider({children}) {
    const [user, setUser]=useState(null)
    const [accessToken, setAccessToken]=useState(null)

    return (
        <AuthContext.Provider value={{user, setUser, accessToken,refreshToken}}>{children} </AuthContext.Provider> 
    )
}
export function useAuthContext(){
 const context=useContext(AuthContext)
 if(!context){
    throw new Error("authcontext must be use within authProvider");
    
 }
 return context
}