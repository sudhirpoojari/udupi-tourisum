import React from "react";
import { BrowserRouter as Router,Routes,Route,Link } from "react-router-dom";
import About from "../src/components/About.jsx"
import Home from "../src/components/Home.jsx"
import Contact from "../src/components/Contact.jsx"
import Header from "./components/Header.jsx";



function App() {


  return (
    <>
    <Header/>
     <Router>
      <nav className="text-center">
        <Link className="  text-2xl text-fuchsia-600 hover:text-cyan-500" to="/">Home</Link> | {" "}
        <Link className=" text-2xl text-fuchsia-600 hover:text-cyan-500"  to ="/about">About</Link> | {" "}
        <Link className="  text-2xl text-fuchsia-600 hover:text-cyan-500"  to ="/contact"> Contact</Link>
        </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
     </Router>

   
    </>
  );
}

export default App;
