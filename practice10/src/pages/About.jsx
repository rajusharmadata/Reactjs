import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
  const navigate = useNavigate();
  function backHandler(){
    navigate(-1);
  }
  return (
   <div>
      <div>About</div>
      <button className='bg-blue-500 text bg-white] px-2 py-1 rounded' onClick={backHandler}>Go back </button>
   </div>
  )
}

export default About