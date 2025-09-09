import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div  className='flex justify-between bg-black text-white px-20 py-4
    '>
      <div>
        <h1>NavLogo</h1>
      </div>
      <div>
        <ul className='flex gap-4 list-none'>
          <NavLink to="/">Home</NavLink>
          <NavLink  to="/about">About</NavLink>
          <NavLink  to="/lab">Lab</NavLink>

        </ul>
      </div>
    </div>
  )
}

export default Navbar