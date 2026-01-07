import React from "react";
import Signup from "./Signup.jsx";
import {BrowserRouter,Routes, Route} from "react-router-dom";
import Login from "./Login.jsx";
import Home from "./components/Home.jsx";
function App() {
  return (
  
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />}/>

        </Routes>
  </BrowserRouter>
  );
}

export default App;
