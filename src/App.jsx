import { useState, useEffect } from 'react'

import './App.css'
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Project from './components/Projects/Project';
import Contact from './components/Contact';
import Switcher from './components/Switcher';


function App() {
  useEffect(() => {
      AOS.init({
        duration: 800,    
        once: false,       
        easing: "ease-out"
      });
    }, []);
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Project />
      <Contact />
      <Switcher />
    </>
  )
}

export default App
