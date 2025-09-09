import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Singup from "./pages/Singup";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import { useState } from "react";
import Dasboard from "./pages/Dasboard";
import ProtectedRote from "./components/ProtectedRote";

function App() {
  const[isLogin,setisLogin] = useState(false)
  return (
    <>
      <Navbar isLogin = {isLogin} setisLogin = {setisLogin} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login setisLogin= {setisLogin} isLogin = {isLogin} />} />
        <Route path="/singup" element={<Singup />} />
        <Route path="/dashbord" element = {
          <ProtectedRote isLogin={isLogin}>
            <Dasboard/>
          </ProtectedRote>
          }
          />
      </Routes>
    </>
  );
}

export default App;
