import React, { useState } from "react";
import "./index.css";
import Signin from "./pages/signin";
import Signup from "./pages/signup";
import Account from "./pages/account";

import { useNavigate, Routes, Route } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="title">
        <div className="description">
          <h1>PopX</h1>
          <p>Welcome to popX</p>

          <button className="signup" onClick={() => navigate("/signup")}>
            Signup
          </button>

          <button className="signin" onClick={() => navigate("/signin")}>
            Login
          </button>



        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/account" element={<Account/>} />

    </Routes>
  );
};

export default App;