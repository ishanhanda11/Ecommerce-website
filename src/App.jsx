import { useState } from "react";
import Home from "./components/Home";
import Auth from "./components/Auth";
import Checkout from "./components/Checkout";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth/" element={<Auth />} />
          <Route path="/checkout/" element={<Checkout />} />
          <Route
            path="*"
            element={<h1 className="text-danger">Page Not Found</h1>}
          />
        </Routes>
    
    </>
  );
}

export default App;
