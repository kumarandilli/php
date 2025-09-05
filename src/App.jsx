
import React from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import ContactForm from "./components/ContactForm";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  return (
    <div>
     
      <Navbar/>
      <center>
       <h1>My Portfolio</h1>
       </center>
      <About />
      <Projects/>
      <Skills/>
      <ContactForm />
    </div>
  );
}

export default App;
