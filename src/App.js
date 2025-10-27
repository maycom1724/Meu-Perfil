import React from "react";
import NavBar from "./components/Navbar";
import Home from "./components/Home";
import MeuPerfil from "./components/MeuPerfil";
import Footer from ".components/Footer";
import "./index.css";

export default function App() {
return(
   <div clasname="font-sans">
    <Navbar />
    <Home />
    <MeuPerfil />
    <Footer/>
  </div>
  );
}