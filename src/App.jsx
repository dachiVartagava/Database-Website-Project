import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Courses from './components/Courses';
import About from './components/About';
import Maincontent from './components/Maincontent';
import Registrationform from './components/Registrationform';
import Coursepage from './components/Coursepage';
import Sylabus from './components/Sylabus';
import {CartProvider} from './components/CartContext';
import Cart from './components/Cart';
export default function App(){
  return(
    <CartProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Maincontent/>}/>
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/userform" element={<Registrationform/>}/>
        <Route path="/coursescatalog/:id" element={<Coursepage/>}/>
        <Route path="/Sylabus" element={<Sylabus/>}/>
        <Route path="/Cart" element={<Cart/>}/>
      </Routes>
    </Router>
    </CartProvider>

  );
}