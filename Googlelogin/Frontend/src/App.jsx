import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GoogleLogin from './components/GoogleLogin';
import Home from './components/Home';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<GoogleLogin />} />
      </Routes>
    </BrowserRouter>
  );
}
