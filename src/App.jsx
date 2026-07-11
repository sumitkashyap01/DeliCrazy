// import { useState } from 'react'
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Home from "./Pages/Home/Home.jsx";
import Footer from "./Components/Footer/Footer.jsx";

function App() {
  return (
    <>
      <div className="w-[80%] m-auto">
        <Navbar></Navbar>
        {/* <Home></Home> */}
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/cart" element={<Cart/>}/>
        <Route path="/order" element={<Order/>}/> */}
        </Routes>
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
