import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRote({isLogin,children}) {
   if(!isLogin){
    return <Navigate to = "/" />
   }
   return children;
  
}

export default ProtectedRote