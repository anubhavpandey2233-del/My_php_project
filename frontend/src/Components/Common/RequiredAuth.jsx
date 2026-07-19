import React, { useContext } from 'react'
import { AuthContext } from '../Context/Auth'
import { Navigate } from 'react-router-dom'


const RequiredAuth = ({children}) => {
    const {user}=useContext(AuthContext)

    if(!user){
        return <Navigate to={`/login`}/>
    }

  return children;
}

export default RequiredAuth
