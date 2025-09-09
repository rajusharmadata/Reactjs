
// import { useState } from 'react'
import { Route,Routes } from 'react-router-dom'
import './App.css'
import Form from './components/Form'
import Homework from './components/Homework'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Lab from './pages/Lab'
import Notfound from './pages/Notfound'
import MainHeader from './components/MainHeader'



function App() {


  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' element = {<MainHeader/>}>
        {/* This is defulat route  */}
        <Route index element = {<Home/>}/>
        <Route path='/about' element = {<About/>}/>
        <Route path='/lab' element = {<Lab/>}/>
        <Route path='*' element= {<Notfound/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
