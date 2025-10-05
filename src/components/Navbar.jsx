import React from "react";
import { BrowserRouter as Router,Routes,Route,Link } from "react-router-dom";
import About from "/src/components/About.jsx"
import Home from "/src/components/Home.jsx"
import Contact from "/src/components/Contact.jsx"
import Food from "/src/components/Food.jsx"


export default function Navbar() {
  return (
     <Router>
      <nav className="text-center">

        <div className="grid grid-cols-6 gap-4">

  <div class="col-start-1 col-end-3 ...">
    <Link className="  text-2xl text-fuchsia-600 hover:text-cyan-500" to="/">Home</Link> | {" "}
    <Link className=" text-2xl text-fuchsia-600 hover:text-cyan-500"  to ="/about">About</Link> | {" "}
    <Link className="  text-2xl text-fuchsia-600 hover:text-cyan-500"  to ="/contact"> Contact</Link>| {" "}

    <Link className="  text-2xl text-fuchsia-600 hover:text-cyan-500"  to ="/food">Food</Link>
  </div>
  <div className="col-span-2 col-end-7 ...">03</div>
 
</div>


        
        </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/food" element={<Food />} />
      </Routes>
     </Router>
  )
}
