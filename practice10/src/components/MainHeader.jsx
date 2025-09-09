import React from 'react'
import { Outlet } from 'react-router-dom'

function MainHeader() {
  return (
    <div>
       {/* outlet use to when you try to one parents route to another routes as children of the parents route then use the outlet componet for thate 
       
       Example 
       Home is parent 
            ||
        About is children Route   
        Lab is childer Route

        Then use the Outlet  */}

       <Outlet/>  
    </div>
  )
}

export default MainHeader