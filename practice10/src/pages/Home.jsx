import React from 'react'
import { Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


function Home() {
  const navigate = useNavigate();
  function clickHandler()
{
    navigate("/about")
}
  return (
   <div>
      <div>
     
      <h1>This is Home page</h1>
    </div> 
    <button onClick={clickHandler} className='bg-blue-500 px-3 py-1 rounded '>Go to About apge </button>
   </div>
  )
}

export default Home