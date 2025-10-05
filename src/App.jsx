import React from "react";
import { BrowserRouter as Router,Routes,Route,Link } from "react-router-dom";
import About from "../src/components/About.jsx"
import Home from "../src/components/Home.jsx"
import Contact from "../src/components/Contact.jsx"
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";



function App() {


  return (
    <>
    <Header/>    
    <Navbar />   
    </>
  );
}

export default App;
